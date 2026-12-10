// Core cozy typing game engine supporting both:
// - Chill Mode (original 15-word rounds + coins + shop skills)
// - Challenge Mode (endless run, 5 hearts / 5 mistakes, score & WPM speed graph)

import {
  ROUND_WORD_COUNT,
  SIMPLE_WORDS,
  CURRENCY_WORDS,
  RAINBOW_WORDS,
  TASK_ITEM_TYPES,
  CURRENCY_ITEM_TYPES
} from './data.js?v=5';
import { renderItemIcon } from './artwork.js?v=5';
import { audio } from './audio.js?v=5';

export class TypingGameEngine {
  constructor({ playfieldEl, floatingLayerEl, state, particles, callbacks }) {
    this.playfieldEl = playfieldEl;
    this.floatingLayerEl = floatingLayerEl;
    this.state = state;
    this.particles = particles;
    this.callbacks = callbacks;

    this.mode = 'chill'; // 'chill' | 'challenge'
    this.running = false;
    this.paused = false;
    this.rafId = null;
    this.lastTime = 0;

    // Active play state
    this.roundDeck = [];
    this.activeItems = [];
    this.lockedItemId = null;
    this.nextItemId = 1;
    this.spawnTimer = 0;

    // Metrics
    this.hearts = 5;
    this.maxHearts = 5;
    this.mistakes = 0;
    this.wordsCleared = 0;
    this.wordsMissed = 0;
    this.rainbowCleared = 0;
    this.currencyCleared = 0;
    this.roundCoins = 0;
    this.challengeScore = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.correctKeys = 0;
    this.totalKeys = 0;
    this.activeElapsedSec = 0;

    // WPM graph tracking (Challenge mode)
    this.keyTimestamps = [];
    this.wpmSamples = [];
    this.sampleTimer = 0;

    // Active skill timers (Chill mode)
    this.slowActiveRemaining = 0;
    this.slowCooldownRemaining = 0;
    this.autoSipCooldownRemaining = 0;

    // Start background particle animation even on menu screen
    this.lastTime = performance.now();
    this.loop = this.loop.bind(this);
    this.rafId = requestAnimationFrame(this.loop);
  }

  buildWordBatch(tierNum, batchSize = ROUND_WORD_COUNT, useSkills = true) {
    const deck = [];
    const tipJarLvl = useSkills ? this.state.getSkillLevel('tipJar') : 1;

    const rainbowCount = Math.min(5, 2 + Math.floor((tierNum - 1) / 2));
    const currencyCount = Math.min(5, 2 + Math.floor(tipJarLvl / 2) + (Math.random() < 0.4 ? 1 : 0));
    const taskCount = Math.max(1, batchSize - rainbowCount - currencyCount);

    const pickUnique = (pool, count, usedSet) => {
      const shuffled = [...pool].sort(() => Math.random() - 0.5);
      const chosen = [];
      for (const w of shuffled) {
        if (chosen.length >= count) break;
        if (!usedSet.has(w)) {
          usedSet.add(w);
          chosen.push(w);
        }
      }
      return chosen;
    };

    // Avoid duplicating words currently falling on screen
    const used = new Set(this.activeItems.map((it) => it.word));

    const simplePool = tierNum === 1
      ? SIMPLE_WORDS.filter((w) => w.length <= 5)
      : SIMPLE_WORDS;
    const taskWords = pickUnique(simplePool, taskCount, used);
    taskWords.forEach((word) => {
      const taskType = TASK_ITEM_TYPES[Math.floor(Math.random() * TASK_ITEM_TYPES.length)];
      deck.push({
        word,
        kind: 'task',
        subtype: taskType.id,
        label: taskType.label,
        color: taskType.color,
        accent: taskType.accent,
        isRainbow: false,
        baseCoins: 5 + Math.floor(word.length * 0.8)
      });
    });

    const curWords = pickUnique(CURRENCY_WORDS, currencyCount, used);
    curWords.forEach((word) => {
      const curType = CURRENCY_ITEM_TYPES[Math.floor(Math.random() * CURRENCY_ITEM_TYPES.length)];
      deck.push({
        word,
        kind: 'currency',
        subtype: curType.id,
        label: curType.label,
        color: curType.color,
        accent: curType.accent,
        isRainbow: false,
        baseCoins: Math.round((8 + word.length) * curType.multiplier)
      });
    });

    const rainWords = pickUnique(RAINBOW_WORDS, rainbowCount, used);
    rainWords.forEach((word) => {
      const isCurrencyRainbow = Math.random() < 0.3;
      const meta = isCurrencyRainbow
        ? CURRENCY_ITEM_TYPES[2]
        : TASK_ITEM_TYPES[Math.floor(Math.random() * TASK_ITEM_TYPES.length)];
      deck.push({
        word,
        kind: isCurrencyRainbow ? 'currency' : 'task',
        subtype: meta.id,
        label: 'Prism Word',
        color: '#FFFFFF',
        accent: '#A855F7',
        isRainbow: true,
        baseCoins: 22 + word.length * 2
      });
    });

    const nonRainbow = deck.filter((d) => !d.isRainbow).sort(() => Math.random() - 0.5);
    const rainbows = deck.filter((d) => d.isRainbow).sort(() => Math.random() - 0.5);
    const intro = nonRainbow.splice(0, 2);
    const rest = [...nonRainbow, ...rainbows].sort(() => Math.random() - 0.5);
    return [...intro, ...rest];
  }

  // Chill Mode: 15-word round
  startRound() {
    this.clearPlayfield();
    this.mode = 'chill';
    const roundNum = this.state.data.round;

    this.roundDeck = this.buildWordBatch(roundNum, ROUND_WORD_COUNT, true);
    this.activeItems = [];
    this.lockedItemId = null;

    this.maxHearts = this.state.getMaxHearts();
    this.hearts = this.maxHearts;
    this.mistakes = 0;
    this.wordsCleared = 0;
    this.wordsMissed = 0;
    this.rainbowCleared = 0;
    this.currencyCleared = 0;
    this.roundCoins = 0;
    this.challengeScore = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.correctKeys = 0;
    this.totalKeys = 0;
    this.activeElapsedSec = 0;

    this.slowActiveRemaining = 0;
    this.slowCooldownRemaining = 0;
    this.autoSipCooldownRemaining = 0;

    this.running = true;
    this.paused = false;
    this.spawnTimer = 0.2;

    this.callbacks.onModeChange?.('chill');
    this.callbacks.onCharacterMood('idle');
    this.emitHudUpdate();
  }

  // Challenge Mode: Endless typing until user stops or makes 5 mistakes
  startChallenge() {
    this.clearPlayfield();
    this.mode = 'challenge';

    this.roundDeck = this.buildWordBatch(1, 15, false);
    this.activeItems = [];
    this.lockedItemId = null;

    this.maxHearts = 5;
    this.hearts = 5;
    this.mistakes = 0;
    this.wordsCleared = 0;
    this.wordsMissed = 0;
    this.rainbowCleared = 0;
    this.currencyCleared = 0;
    this.roundCoins = 0;
    this.challengeScore = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.correctKeys = 0;
    this.totalKeys = 0;
    this.activeElapsedSec = 0;

    this.keyTimestamps = [];
    this.wpmSamples = [{ timeSec: 0, wpm: 0 }];
    this.sampleTimer = 2.0;

    this.slowActiveRemaining = 0;
    this.slowCooldownRemaining = 0;
    this.autoSipCooldownRemaining = 0;
    this.callbacks.onSlowEffect(false);

    this.running = true;
    this.paused = false;
    this.spawnTimer = 0.2;

    this.callbacks.onModeChange?.('challenge');
    this.callbacks.onCharacterMood('idle');
    this.emitHudUpdate();
  }

  stopRound() {
    this.running = false;
    this.paused = false;
    this.slowActiveRemaining = 0;
    this.callbacks.onSlowEffect(false);
    this.clearPlayfield();
  }

  stopChallengeVoluntarily() {
    if (!this.running || this.mode !== 'challenge') return;
    this.paused = false;
    this.finishChallenge('stopped');
  }

  togglePause() {
    if (!this.running) return;
    this.paused = !this.paused;
    this.callbacks.onPauseChange(this.paused);
  }

  clearPlayfield() {
    this.activeItems.forEach((item) => item.el.remove());
    this.activeItems = [];
    this.playfieldEl.innerHTML = '';
    this.floatingLayerEl.innerHTML = '';
  }

  getCurrentDifficultyTier() {
    if (this.mode === 'challenge') {
      // Ramps smoothly every 10 words cleared
      return 1 + Math.floor(this.wordsCleared / 10);
    }
    return this.state.data.round;
  }

  getSpawnInterval() {
    const tier = this.getCurrentDifficultyTier();
    if (this.mode === 'challenge') {
      return Math.max(1.05, 2.35 - (tier - 1) * 0.15);
    }
    return Math.max(1.45, 2.55 - (tier - 1) * 0.14);
  }

  getMaxSimultaneous() {
    const tier = this.getCurrentDifficultyTier();
    return Math.min(6, 3 + Math.floor((tier - 1) / 2));
  }

  spawnNextItem() {
    if (this.mode === 'challenge' && this.roundDeck.length < 5) {
      const nextBatch = this.buildWordBatch(this.getCurrentDifficultyTier(), 15, false);
      this.roundDeck.push(...nextBatch);
    }

    if (this.roundDeck.length === 0) return;

    const activeStarts = new Set(this.activeItems.map((it) => it.word[0]));
    let pickIdx = this.roundDeck.findIndex((entry) => !activeStarts.has(entry.word[0]));
    if (pickIdx === -1) pickIdx = 0;

    const spec = this.roundDeck.splice(pickIdx, 1)[0];
    const tier = this.getCurrentDifficultyTier();

    const rect = this.playfieldEl.getBoundingClientRect();
    const minX = Math.max(rect.width * 0.40, 290);
    const maxX = Math.max(minX + 80, rect.width - 210);

    let chosenX = minX + Math.random() * (maxX - minX);
    for (let attempt = 0; attempt < 6; attempt++) {
      const candidate = minX + Math.random() * (maxX - minX);
      const tooClose = this.activeItems.some(
        (other) => other.y < 160 && Math.abs(other.x - candidate) < 155
      );
      if (!tooClose) {
        chosenX = candidate;
        break;
      }
    }

    let baseSpeed = 42 + (tier - 1) * 6 + Math.random() * 11;
    if (spec.isRainbow) {
      const prismLvl = this.mode === 'chill' ? this.state.getSkillLevel('rainbowMagnet') : 0;
      baseSpeed *= 0.78 * Math.max(0.5, 1 - prismLvl * 0.12);
    } else if (spec.kind === 'currency') {
      baseSpeed *= 1.04;
    }

    const el = document.createElement('div');
    el.className = `falling-item kind-${spec.kind}${spec.isRainbow ? ' is-rainbow' : ''}`;
    el.dataset.word = spec.word;
    el.style.setProperty('--item-bg', spec.color);
    el.style.setProperty('--item-accent', spec.accent);

    const item = {
      id: this.nextItemId++,
      ...spec,
      typedIndex: 0,
      x: chosenX,
      baseX: chosenX,
      y: -64,
      speed: baseSpeed,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 10 + Math.random() * 12,
      el
    };

    this.renderItemDom(item);
    this.playfieldEl.appendChild(el);
    this.activeItems.push(item);
  }

  renderItemDom(item) {
    const typed = item.word.slice(0, item.typedIndex);
    const nextChar = item.word[item.typedIndex] || '';
    const rest = item.word.slice(item.typedIndex + 1);
    const isLocked = this.lockedItemId === item.id;

    const pillHtml = item.kind === 'currency'
      ? `<span class="coin-pill">${this.mode === 'challenge' ? '★1.5x' : '+🪙'}</span>`
      : '';

    item.el.classList.toggle('is-locked', isLocked);
    item.el.innerHTML = `
      ${item.isRainbow ? '<div class="rainbow-aura-ring" aria-hidden="true"></div>' : ''}
      <div class="falling-card">
        <div class="falling-icon">${renderItemIcon(item.kind, item.subtype)}</div>
        <div class="falling-body">
          <div class="falling-meta">
            <span class="falling-tag">${item.isRainbow ? '✦ Prism' : item.label}</span>
            ${pillHtml}
          </div>
          <div class="falling-word">
            <span class="char-typed">${typed}</span><span class="char-next">${nextChar}</span><span class="char-rest">${rest}</span>
          </div>
        </div>
      </div>
    `;
  }

  handleKeyDown(e) {
    if (!this.running || this.paused) return false;
    if (e.ctrlKey || e.metaKey || e.altKey) return false;

    if (e.key === 'Escape' || e.key === 'Tab') {
      e.preventDefault();
      if (this.lockedItemId !== null) {
        const prev = this.activeItems.find((it) => it.id === this.lockedItemId);
        this.lockedItemId = null;
        if (prev) this.renderItemDom(prev);
      }
      return true;
    }

    // Active skill hotkeys (Chill mode only)
    if (this.mode === 'chill') {
      if (e.key === ' ' || e.key === '1') {
        if (this.state.getSkillLevel('slowBrew') > 0) {
          e.preventDefault();
          this.activateSlowBrew();
          return true;
        }
      }
      if (e.key === '2') {
        if (this.state.getSkillLevel('autoSip') > 0) {
          e.preventDefault();
          this.activateAutoSip();
          return true;
        }
      }
    }

    if (e.key.length !== 1 || !/^[a-zA-Z]$/.test(e.key)) return false;

    const ch = e.key.toLowerCase();
    this.totalKeys++;

    let target = this.activeItems.find((it) => it.id === this.lockedItemId);

    if (!target) {
      const candidates = this.activeItems
        .filter((it) => it.word[it.typedIndex] === ch)
        .sort((a, b) => b.y - a.y);

      if (candidates.length > 0) {
        target = candidates[0];
        this.lockedItemId = target.id;
      }
    }

    if (target && target.word[target.typedIndex] === ch) {
      target.typedIndex++;
      this.correctKeys++;
      if (this.mode === 'challenge') {
        this.challengeScore += 10;
        this.keyTimestamps.push(this.activeElapsedSec);
      }
      audio.playKeyClick(target.typedIndex);
      this.callbacks.onCharacterMood('typing');

      if (target.typedIndex >= target.word.length) {
        this.completeItem(target, false);
      } else {
        this.renderItemDom(target);
      }
      this.emitHudUpdate();
      return true;
    } else {
      // Mistake / Typo handling
      this.combo = 0;
      if (target) {
        target.el.classList.remove('typo-shake');
        void target.el.offsetWidth;
        target.el.classList.add('typo-shake');
      }
      this.callbacks.onCharacterMood('oops');

      if (this.mode === 'challenge') {
        // In Challenge Mode, every mistake costs 1 of your 5 hearts!
        this.mistakes++;
        this.hearts = Math.max(0, this.hearts - 1);
        audio.playMiss();

        const popupX = target
          ? target.el.getBoundingClientRect().left + target.el.getBoundingClientRect().width / 2
          : window.innerWidth * 0.62;
        const popupY = target
          ? target.el.getBoundingClientRect().top
          : window.innerHeight * 0.35;
        this.spawnFloatingPopup(popupX, Math.max(90, popupY), '💔 -1 Heart', 'popup-miss');
        this.callbacks.onHeartLost?.();

        this.emitHudUpdate();
        if (this.hearts <= 0) {
          this.finishChallenge('gameover');
        }
      } else {
        audio.playTypo();
        this.emitHudUpdate();
      }
      return true;
    }
  }

  completeItem(item, bySkill = false) {
    const idx = this.activeItems.findIndex((it) => it.id === item.id);
    if (idx === -1) return;
    this.activeItems.splice(idx, 1);

    if (this.lockedItemId === item.id) {
      this.lockedItemId = null;
    }

    this.wordsCleared++;
    this.combo++;
    this.bestCombo = Math.max(this.bestCombo, this.combo);
    if (item.isRainbow) this.rainbowCleared++;
    if (item.kind === 'currency') this.currencyCleared++;

    const box = item.el.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    const cy = box.top + box.height / 2;
    const fxKind = item.isRainbow ? 'rainbow' : item.kind;

    if (this.mode === 'challenge') {
      const basePts = item.word.length * 25;
      const kindMult = item.isRainbow ? 2.5 : item.kind === 'currency' ? 1.5 : 1;
      const comboMult = 1 + Math.min(1.5, (this.combo - 1) * 0.1);
      const pts = Math.round(basePts * kindMult * comboMult);
      this.challengeScore += pts;

      this.particles.spawnWordBurst(cx, cy, fxKind);
      this.spawnFloatingPopup(
        cx,
        cy,
        item.isRainbow ? `🌈 +${pts} pts` : `+${pts} pts`,
        item.isRainbow ? 'popup-rainbow' : item.kind === 'currency' ? 'popup-currency' : 'popup-task'
      );
    } else {
      // Chill Mode coin economy
      const tipJarMult = 1 + this.state.getSkillLevel('tipJar') * 0.25;
      const prismMult = item.isRainbow ? 1 + this.state.getSkillLevel('rainbowMagnet') * 0.35 : 1;
      const comboBonus = Math.min(10, Math.floor(this.combo / 3) * 2);
      const skillBonus = bySkill ? this.state.getSkillLevel('autoSip') * 5 : 0;
      const earned = Math.round(item.baseCoins * tipJarMult * prismMult) + comboBonus + skillBonus;

      this.roundCoins += earned;
      this.state.data.totalWordsTyped++;
      this.state.addCoins(earned);

      this.particles.spawnWordBurst(cx, cy, fxKind);
      this.spawnFloatingPopup(
        cx,
        cy,
        item.isRainbow ? `🌈 +${earned} 🪙` : `+${earned} 🪙`,
        item.isRainbow ? 'popup-rainbow' : item.kind === 'currency' ? 'popup-currency' : 'popup-task'
      );
    }

    audio.playWordComplete(fxKind);
    this.callbacks.onCharacterMood('happy');

    item.el.classList.add('is-completed');
    setTimeout(() => item.el.remove(), 220);

    if (this.activeItems.length === 0 && (this.roundDeck.length > 0 || this.mode === 'challenge')) {
      this.spawnTimer = Math.min(this.spawnTimer, 0.32);
    }

    this.emitHudUpdate();
    if (this.mode === 'chill') {
      this.checkChillRoundEnd();
    }
  }

  missItem(item) {
    const idx = this.activeItems.findIndex((it) => it.id === item.id);
    if (idx === -1) return;
    this.activeItems.splice(idx, 1);

    if (this.lockedItemId === item.id) {
      this.lockedItemId = null;
    }

    this.wordsMissed++;
    this.mistakes++;
    this.hearts = Math.max(0, this.hearts - 1);
    this.combo = 0;

    const box = item.el.getBoundingClientRect();
    this.spawnFloatingPopup(
      box.left + box.width / 2,
      box.top - 10,
      this.mode === 'challenge' ? '💔 Missed (-1 ♥)' : 'Missed',
      'popup-miss'
    );

    audio.playMiss();
    this.callbacks.onCharacterMood('oops');
    this.callbacks.onHeartLost?.();
    item.el.remove();

    this.emitHudUpdate();
    if (this.mode === 'challenge') {
      if (this.hearts <= 0) {
        this.finishChallenge('gameover');
      }
    } else {
      this.checkChillRoundEnd();
    }
  }

  spawnFloatingPopup(x, y, text, cls) {
    const el = document.createElement('div');
    el.className = `floating-popup ${cls}`;
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    this.floatingLayerEl.appendChild(el);
    setTimeout(() => el.remove(), 950);
  }

  activateSlowBrew() {
    if (this.mode !== 'chill') return false;
    const lvl = this.state.getSkillLevel('slowBrew');
    if (!this.running || this.paused || lvl <= 0 || this.slowCooldownRemaining > 0) return false;

    const duration = 5 + lvl * 1.5;
    const cooldown = Math.max(10, 20 - lvl * 2);
    this.slowActiveRemaining = duration;
    this.slowCooldownRemaining = cooldown;

    audio.playSkill('slowBrew');
    this.callbacks.onSlowEffect(true);
    this.emitHudUpdate();
    return true;
  }

  activateAutoSip() {
    if (this.mode !== 'chill') return false;
    const lvl = this.state.getSkillLevel('autoSip');
    if (!this.running || this.paused || lvl <= 0 || this.autoSipCooldownRemaining > 0) return false;
    if (this.activeItems.length === 0) return false;

    const target = [...this.activeItems].sort((a, b) => b.y - a.y)[0];
    this.autoSipCooldownRemaining = Math.max(12, 26 - lvl * 4);

    audio.playSkill('autoSip');
    this.completeItem(target, true);
    return true;
  }

  computeRollingWpm(atTimeSec) {
    if (atTimeSec <= 0.4 || this.correctKeys === 0) return 0;
    const cumulativeWpm = (this.correctKeys / 5) / (Math.max(1.8, atTimeSec) / 60);
    if (atTimeSec < 5) {
      return Math.round(cumulativeWpm);
    }
    const windowSec = 8;
    const cutoff = atTimeSec - windowSec;
    let recentKeys = 0;
    for (let i = this.keyTimestamps.length - 1; i >= 0; i--) {
      if (this.keyTimestamps[i] >= cutoff) recentKeys++;
      else break;
    }
    const windowWpm = (recentKeys / 5) / (windowSec / 60);
    return Math.round(windowWpm * 0.72 + cumulativeWpm * 0.28);
  }

  recordWpmSample() {
    const t = Number(this.activeElapsedSec.toFixed(1));
    const wpm = this.computeRollingWpm(this.activeElapsedSec);
    const last = this.wpmSamples[this.wpmSamples.length - 1];
    if (last && Math.abs(t - last.timeSec) < 0.4) {
      last.wpm = wpm;
    } else {
      this.wpmSamples.push({ timeSec: t, wpm });
    }
  }

  finishChallenge(reason = 'stopped') {
    this.running = false;
    this.paused = false;
    this.recordWpmSample();

    const durationSec = Math.max(1, Math.round(this.activeElapsedSec));
    const elapsedMin = Math.max(0.05, this.activeElapsedSec / 60);
    const avgWpm = this.correctKeys > 0 ? Math.round((this.correctKeys / 5) / elapsedMin) : 0;
    const accuracy = this.totalKeys > 0 ? Math.round((this.correctKeys / this.totalKeys) * 100) : 100;

    // Ensure at least 2 samples exist for a clean chart even on instant finish
    if (this.wpmSamples.length < 2) {
      this.wpmSamples.push({ timeSec: durationSec, wpm: avgWpm });
    }

    const peakWpm = Math.max(avgWpm, ...this.wpmSamples.map((s) => s.wpm));
    const isNewBest = this.state.recordChallengeResult(this.challengeScore, peakWpm);

    this.clearPlayfield();
    this.callbacks.onChallengeComplete?.({
      reason, // 'stopped' | 'gameover'
      score: this.challengeScore,
      bestScore: this.state.data.challengeBestScore,
      isNewBest,
      avgWpm,
      peakWpm,
      accuracy,
      wordsCleared: this.wordsCleared,
      rainbowCleared: this.rainbowCleared,
      mistakes: this.mistakes,
      heartsLeft: this.hearts,
      bestCombo: this.bestCombo,
      durationSec,
      wpmSamples: [...this.wpmSamples]
    });
  }

  checkChillRoundEnd() {
    const totalResolved = this.wordsCleared + this.wordsMissed;
    const outOfHearts = this.hearts <= 0;
    const allFinished = totalResolved >= ROUND_WORD_COUNT && this.activeItems.length === 0 && this.roundDeck.length === 0;

    if (outOfHearts || allFinished) {
      this.running = false;
      this.slowActiveRemaining = 0;
      this.callbacks.onSlowEffect(false);

      const elapsedMin = Math.max(0.1, this.activeElapsedSec / 60);
      const wpm = Math.round((this.correctKeys / 5) / elapsedMin);
      const accuracy = this.totalKeys > 0 ? Math.round((this.correctKeys / this.totalKeys) * 100) : 100;

      if (wpm > this.state.data.bestWpm) {
        this.state.data.bestWpm = wpm;
      }

      const clearedRound = !outOfHearts;
      let completionBonus = 0;
      if (clearedRound) {
        completionBonus = 15 + this.state.data.round * 5;
        this.roundCoins += completionBonus;
        this.state.addCoins(completionBonus);
        this.state.data.round += 1;
        this.state.save();
      } else {
        this.state.save();
      }

      this.clearPlayfield();
      this.callbacks.onRoundComplete({
        clearedRound,
        roundCompleted: clearedRound ? this.state.data.round - 1 : this.state.data.round,
        wordsCleared: this.wordsCleared,
        wordsMissed: this.wordsMissed,
        rainbowCleared: this.rainbowCleared,
        currencyCleared: this.currencyCleared,
        roundCoins: this.roundCoins,
        completionBonus,
        wpm,
        accuracy,
        bestCombo: this.bestCombo
      });
    }
  }

  emitHudUpdate() {
    const elapsedMin = Math.max(0.04, this.activeElapsedSec / 60);
    const wpm = this.running && this.correctKeys > 0
      ? Math.round((this.correctKeys / 5) / elapsedMin)
      : 0;
    const accuracy = this.totalKeys > 0 ? Math.round((this.correctKeys / this.totalKeys) * 100) : 100;

    this.callbacks.onHudUpdate({
      mode: this.mode,
      round: this.state.data.round,
      coins: this.state.data.coins,
      challengeScore: this.challengeScore,
      wordsCleared: this.wordsCleared,
      wordsResolved: this.wordsCleared + this.wordsMissed,
      totalWords: ROUND_WORD_COUNT,
      hearts: this.hearts,
      maxHearts: this.maxHearts,
      mistakes: this.mistakes,
      combo: this.combo,
      wpm,
      accuracy,
      slowActiveRemaining: this.slowActiveRemaining,
      slowCooldownRemaining: this.slowCooldownRemaining,
      autoSipCooldownRemaining: this.autoSipCooldownRemaining
    });
  }

  loop(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    const timeScale = this.slowActiveRemaining > 0 ? 0.48 : 1;
    this.particles.updateAndDraw(dt, this.running && !this.paused ? timeScale : 0.7);

    if (this.running && !this.paused) {
      this.activeElapsedSec += dt;

      if (this.mode === 'challenge') {
        this.sampleTimer -= dt;
        if (this.sampleTimer <= 0) {
          this.recordWpmSample();
          this.sampleTimer = 2.0;
        }
      }

      if (this.slowActiveRemaining > 0) {
        this.slowActiveRemaining = Math.max(0, this.slowActiveRemaining - dt);
        if (this.slowActiveRemaining === 0) {
          this.callbacks.onSlowEffect(false);
        }
      }
      if (this.slowCooldownRemaining > 0) {
        this.slowCooldownRemaining = Math.max(0, this.slowCooldownRemaining - dt);
      }
      if (this.autoSipCooldownRemaining > 0) {
        this.autoSipCooldownRemaining = Math.max(0, this.autoSipCooldownRemaining - dt);
      }

      this.spawnTimer -= dt;
      if (
        this.spawnTimer <= 0 &&
        (this.roundDeck.length > 0 || this.mode === 'challenge') &&
        this.activeItems.length < this.getMaxSimultaneous()
      ) {
        this.spawnNextItem();
        this.spawnTimer = this.getSpawnInterval();
      }

      const floorY = this.playfieldEl.clientHeight - 44;
      const toMiss = [];

      for (const item of this.activeItems) {
        item.y += item.speed * dt * timeScale;
        item.swayPhase += dt * 1.6 * timeScale;
        const dx = Math.sin(item.swayPhase) * item.swayAmp;
        item.x = item.baseX + dx;

        item.el.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0)`;
        item.el.classList.toggle('is-urgent', item.y > floorY - 125);

        if (item.y >= floorY) {
          toMiss.push(item);
        }
      }

      for (const missed of toMiss) {
        this.missItem(missed);
        if (!this.running) break;
      }

      if (this.running) {
        this.emitHudUpdate();
      }
    }

    this.rafId = requestAnimationFrame(this.loop);
  }
}
