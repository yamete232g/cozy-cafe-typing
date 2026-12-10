// Persistent game state, coins, skills, character customization & café décor

import {
  SKILLS_CATALOG,
  OUTFITS_CATALOG,
  HEADWEAR_CATALOG,
  COMPANIONS_CATALOG,
  CAFE_THEMES_CATALOG,
  CAFE_DECOR_CATALOG
} from './data.js?v=5';

const STORAGE_KEY = 'brew_and_type_save_v1';

export function createDefaultState() {
  return {
    atmospherePriceFixV4: true,
    coins: 35,
    round: 1,
    totalWordsTyped: 0,
    bestWpm: 0,
    challengeBestScore: 0,
    challengeBestWpm: 0,
    challengeAtmosphere: 'morning',
    skills: {
      slowBrew: 0,
      autoSip: 0,
      tipJar: 0,
      extraFocus: 0,
      rainbowMagnet: 0
    },
    character: {
      outfit: 'cream-knit',
      headwear: 'bun',
      companion: 'latte',
      skinTone: 'warm-ivory',
      hairColor: 'espresso'
    },
    ownedOutfits: ['cream-knit'],
    ownedHeadwear: ['bun'],
    ownedCompanions: ['latte'],
    cafe: {
      theme: 'morning',
      activeDecor: []
    },
    ownedThemes: ['morning'],
    ownedDecor: []
  };
}

export class GameState {
  constructor() {
    this.listeners = new Set();
    this.data = this.load();
    this.save();
  }

  load() {
    const def = createDefaultState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);

      // Migrate existing saves so previously unlocked paid atmospheres & décor
      // properly re-lock with their coin price tags until purchased.
      const migrated = Boolean(parsed.atmospherePriceFixV4);

      const ownedThemes = migrated && Array.isArray(parsed.ownedThemes) && parsed.ownedThemes.length > 0
        ? parsed.ownedThemes.filter((id) => CAFE_THEMES_CATALOG.some((t) => t.id === id))
        : ['morning'];
      if (!ownedThemes.includes('morning')) ownedThemes.unshift('morning');

      const ownedDecor = migrated && Array.isArray(parsed.ownedDecor)
        ? parsed.ownedDecor.filter((id) => CAFE_DECOR_CATALOG.some((d) => d.id === id))
        : [];

      const mergedCafe = { ...def.cafe, ...(parsed.cafe || {}) };
      if (!ownedThemes.includes(mergedCafe.theme)) {
        mergedCafe.theme = 'morning';
      }
      mergedCafe.activeDecor = Array.isArray(mergedCafe.activeDecor)
        ? mergedCafe.activeDecor.filter((id) => ownedDecor.includes(id))
        : [];

      const challengeAtm = ownedThemes.includes(parsed.challengeAtmosphere)
        ? parsed.challengeAtmosphere
        : 'morning';

      return {
        ...def,
        ...parsed,
        atmospherePriceFixV4: true,
        ownedThemes,
        ownedDecor,
        challengeAtmosphere: challengeAtm,
        skills: { ...def.skills, ...(parsed.skills || {}) },
        character: { ...def.character, ...(parsed.character || {}) },
        cafe: mergedCafe
      };
    } catch {
      return def;
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch {
      // ignore storage quota errors
    }
    this.listeners.forEach((fn) => fn(this.data));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  reset() {
    this.data = createDefaultState();
    this.save();
  }

  addCoins(amount) {
    this.data.coins = Math.max(0, Math.round(this.data.coins + amount));
    this.save();
  }

  spendCoins(amount) {
    if (this.data.coins < amount) return false;
    this.data.coins -= amount;
    this.save();
    return true;
  }

  getSkillLevel(skillId) {
    return this.data.skills[skillId] || 0;
  }

  getSkillNextCost(skillId) {
    const skill = SKILLS_CATALOG.find((s) => s.id === skillId);
    if (!skill) return Infinity;
    const lvl = this.getSkillLevel(skillId);
    if (lvl >= skill.maxLevel) return null;
    return skill.baseCost + lvl * skill.costStep;
  }

  buySkill(skillId) {
    const cost = this.getSkillNextCost(skillId);
    if (cost === null || !this.spendCoins(cost)) return false;
    this.data.skills[skillId] = (this.data.skills[skillId] || 0) + 1;
    this.save();
    return true;
  }

  getMaxHearts() {
    return 5 + this.getSkillLevel('extraFocus');
  }

  buyOrEquipOutfit(id) {
    const item = OUTFITS_CATALOG.find((o) => o.id === id);
    if (!item) return false;
    if (!this.data.ownedOutfits.includes(id)) {
      if (!this.spendCoins(item.cost)) return false;
      this.data.ownedOutfits.push(id);
    }
    this.data.character.outfit = id;
    this.save();
    return true;
  }

  buyOrEquipHeadwear(id) {
    const item = HEADWEAR_CATALOG.find((h) => h.id === id);
    if (!item) return false;
    if (!this.data.ownedHeadwear.includes(id)) {
      if (!this.spendCoins(item.cost)) return false;
      this.data.ownedHeadwear.push(id);
    }
    this.data.character.headwear = id;
    this.save();
    return true;
  }

  buyOrEquipCompanion(id) {
    const item = COMPANIONS_CATALOG.find((c) => c.id === id);
    if (!item) return false;
    if (!this.data.ownedCompanions.includes(id)) {
      if (!this.spendCoins(item.cost)) return false;
      this.data.ownedCompanions.push(id);
    }
    this.data.character.companion = id;
    this.save();
    return true;
  }

  setSkinTone(id) {
    this.data.character.skinTone = id;
    this.save();
  }

  setHairColor(id) {
    this.data.character.hairColor = id;
    this.save();
  }

  isThemeOwned(id) {
    return id === 'morning' || this.data.ownedThemes.includes(id);
  }

  setChallengeAtmosphere(id) {
    const item = CAFE_THEMES_CATALOG.find((t) => t.id === id);
    if (!item || !this.isThemeOwned(id)) return false;
    this.data.challengeAtmosphere = id;
    this.save();
    return true;
  }

  recordChallengeResult(score, peakWpm) {
    let isNewBest = false;
    if (score > (this.data.challengeBestScore || 0)) {
      this.data.challengeBestScore = score;
      isNewBest = true;
    }
    if (peakWpm > (this.data.challengeBestWpm || 0)) {
      this.data.challengeBestWpm = peakWpm;
    }
    this.save();
    return isNewBest;
  }

  buyOrSelectTheme(id) {
    const item = CAFE_THEMES_CATALOG.find((t) => t.id === id);
    if (!item) return false;
    if (!this.data.ownedThemes.includes(id)) {
      if (!this.spendCoins(item.cost)) return false;
      this.data.ownedThemes.push(id);
    }
    this.data.cafe.theme = id;
    this.save();
    return true;
  }

  buyOrToggleDecor(id) {
    const item = CAFE_DECOR_CATALOG.find((d) => d.id === id);
    if (!item) return false;
    if (!this.data.ownedDecor.includes(id)) {
      if (!this.spendCoins(item.cost)) return false;
      this.data.ownedDecor.push(id);
      if (!this.data.cafe.activeDecor.includes(id)) {
        this.data.cafe.activeDecor.push(id);
      }
      this.save();
      return true;
    }
    const idx = this.data.cafe.activeDecor.indexOf(id);
    if (idx >= 0) {
      this.data.cafe.activeDecor.splice(idx, 1);
    } else {
      this.data.cafe.activeDecor.push(id);
    }
    this.save();
    return true;
  }
}

export const gameState = new GameState();
