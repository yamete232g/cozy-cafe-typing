// UI controller for Mode Menu, Challenge Setup & WPM Graph, Chill HUD, Round Summary, and 3-Tab Café Shop

import {
  SKILLS_CATALOG,
  OUTFITS_CATALOG,
  HEADWEAR_CATALOG,
  COMPANIONS_CATALOG,
  CAFE_THEMES_CATALOG,
  CAFE_DECOR_CATALOG,
  SKIN_TONES,
  HAIR_COLORS
} from './data.js?v=5';
import { renderCafeScene, renderCharacterSvg } from './artwork.js?v=5';
import { audio } from './audio.js?v=5';

export class CafeUI {
  constructor({
    state,
    particles,
    onStartRound,
    onStartChallenge,
    onStopChallenge,
    onAbortToMenu,
    onActivateSlow,
    onActivateAutoSip,
    onTogglePause
  }) {
    this.state = state;
    this.particles = particles;
    this.onStartRound = onStartRound;
    this.onStartChallenge = onStartChallenge;
    this.onStopChallenge = onStopChallenge;
    this.onAbortToMenu = onAbortToMenu;
    this.onActivateSlow = onActivateSlow;
    this.onActivateAutoSip = onActivateAutoSip;
    this.onTogglePause = onTogglePause;

    this.currentMode = 'chill'; // 'chill' | 'challenge'
    this.activeShopTab = 'skills';
    this.currentMood = 'idle';
    this.moodResetTimer = null;

    this.els = {
      appRoot: document.getElementById('app'),
      cafeBackdrop: document.getElementById('cafe-backdrop'),
      characterStage: document.getElementById('character-stage'),
      slowTint: document.getElementById('slow-brew-tint'),
      skillsDock: document.getElementById('skills-dock'),
      typingHint: document.getElementById('typing-hint'),

      // HUD
      btnMainMenu: document.getElementById('btn-main-menu'),
      modeIcon: document.getElementById('hud-mode-icon'),
      roundLabel: document.getElementById('hud-round'),
      chillProgressPill: document.getElementById('hud-chill-progress'),
      wordProgressText: document.getElementById('hud-words-text'),
      wordProgressBar: document.getElementById('hud-words-bar'),
      challengeScorePill: document.getElementById('hud-challenge-score-pill'),
      challengeScoreText: document.getElementById('hud-challenge-score'),
      challengeWordsText: document.getElementById('hud-challenge-words'),
      heartsPill: document.getElementById('hud-hearts-pill'),
      heartsDisplay: document.getElementById('hud-hearts'),
      btnStopChallenge: document.getElementById('btn-stop-challenge'),
      wpmDisplay: document.getElementById('hud-wpm'),
      comboDisplay: document.getElementById('hud-combo'),
      coinsPill: document.getElementById('hud-coins-pill'),
      coinsDisplay: document.getElementById('hud-coins'),
      btnSfx: document.getElementById('btn-sfx'),
      btnAmbient: document.getElementById('btn-ambient'),
      btnPause: document.getElementById('btn-pause'),
      btnQuickCafe: document.getElementById('btn-quick-cafe'),

      // Active Skills HUD
      skillSlowBtn: document.getElementById('skill-slow-btn'),
      skillSlowMeta: document.getElementById('skill-slow-meta'),
      skillSipBtn: document.getElementById('skill-sip-btn'),
      skillSipMeta: document.getElementById('skill-sip-meta'),

      // Centered Beginning Mode Menu
      titleOverlay: document.getElementById('title-overlay'),
      btnChooseChallenge: document.getElementById('btn-choose-challenge'),
      btnPlayNow: document.getElementById('btn-play-now'),
      btnTitleCustomize: document.getElementById('btn-title-customize'),
      titleRoundBadge: document.getElementById('title-round-badge'),
      menuChallengeBest: document.getElementById('menu-challenge-best'),

      // Challenge Atmosphere Setup
      challengeSetupOverlay: document.getElementById('challenge-setup-overlay'),
      challengeThemePicker: document.getElementById('challenge-theme-picker'),
      btnChallengeBack: document.getElementById('btn-challenge-back'),
      btnStartChallenge: document.getElementById('btn-start-challenge'),

      // Challenge Results & WPM Graph
      challengeResultsOverlay: document.getElementById('challenge-results-overlay'),
      challengeEndBadge: document.getElementById('challenge-end-badge'),
      challengeEndTitle: document.getElementById('challenge-end-title'),
      challengeEndSubtitle: document.getElementById('challenge-end-subtitle'),
      challengeFinalScore: document.getElementById('challenge-final-score'),
      challengeBestTag: document.getElementById('challenge-best-tag'),
      challengeStatsGrid: document.getElementById('challenge-stats-grid'),
      wpmGraphPeakLabel: document.getElementById('wpm-graph-peak-label'),
      wpmGraphContainer: document.getElementById('wpm-graph-container'),
      btnChallengeRestart: document.getElementById('btn-challenge-restart'),
      btnChallengeChangeRoom: document.getElementById('btn-challenge-change-room'),
      btnChallengeMenu: document.getElementById('btn-challenge-menu'),

      // Pause
      pauseOverlay: document.getElementById('pause-overlay'),
      btnResume: document.getElementById('btn-resume'),
      btnPauseEndChallenge: document.getElementById('btn-pause-end-challenge'),
      btnPauseShop: document.getElementById('btn-pause-shop'),
      btnPauseMenu: document.getElementById('btn-pause-menu'),

      // Chill Round Summary
      summaryOverlay: document.getElementById('summary-overlay'),
      summaryTitle: document.getElementById('summary-title'),
      summarySubtitle: document.getElementById('summary-subtitle'),
      summaryStats: document.getElementById('summary-stats'),
      btnOpenShop: document.getElementById('btn-open-shop'),
      btnNextRoundDirect: document.getElementById('btn-next-round-direct'),
      btnSummaryMenu: document.getElementById('btn-summary-menu'),

      // Chill Café Shop
      shopOverlay: document.getElementById('shop-overlay'),
      shopCoins: document.getElementById('shop-coins'),
      shopTabs: document.querySelectorAll('[data-shop-tab]'),
      shopContent: document.getElementById('shop-content'),
      btnShopStartNext: document.getElementById('btn-shop-start-next'),
      btnShopClose: document.getElementById('btn-shop-close'),
      btnResetSave: document.getElementById('btn-reset-save')
    };

    this.bindEvents();
    this.renderCafe();
    this.renderCharacter('idle');
    this.refreshStaticHud();
  }

  bindEvents() {
    // Mode Menu actions
    this.els.btnPlayNow.addEventListener('click', () => {
      audio.ensureContext();
      this.setMode('chill');
      this.hideAllOverlays();
      this.onStartRound();
    });

    this.els.btnChooseChallenge.addEventListener('click', () => {
      audio.ensureContext();
      this.openChallengeSetup();
    });

    this.els.btnTitleCustomize.addEventListener('click', () => {
      audio.ensureContext();
      this.setMode('chill');
      this.openShop('cafe');
    });

    // Challenge Setup actions
    this.els.btnChallengeBack.addEventListener('click', () => {
      this.openMainMenu();
    });

    this.els.btnStartChallenge.addEventListener('click', () => {
      audio.ensureContext();
      this.setMode('challenge');
      this.hideAllOverlays();
      this.onStartChallenge();
    });

    // Active Challenge Stop / Finish button
    this.els.btnStopChallenge.addEventListener('click', () => {
      this.onStopChallenge();
    });

    // Challenge Results actions
    this.els.btnChallengeRestart.addEventListener('click', () => {
      this.setMode('challenge');
      this.hideAllOverlays();
      this.onStartChallenge();
    });

    this.els.btnChallengeChangeRoom.addEventListener('click', () => {
      this.openChallengeSetup();
    });

    this.els.btnChallengeMenu.addEventListener('click', () => {
      this.openMainMenu();
    });

    // HUD & Navigation
    this.els.btnMainMenu.addEventListener('click', () => {
      this.onAbortToMenu();
      this.openMainMenu();
    });

    this.els.btnQuickCafe.addEventListener('click', () => {
      audio.ensureContext();
      if (this.currentMode === 'challenge') {
        this.onAbortToMenu();
        this.openChallengeSetup();
      } else {
        this.onAbortToMenu();
        this.openShop('cafe');
      }
    });

    // Chill Summary & Shop
    this.els.btnOpenShop.addEventListener('click', () => {
      this.openShop('skills');
    });

    this.els.btnNextRoundDirect.addEventListener('click', () => {
      this.hideAllOverlays();
      this.onStartRound();
    });

    this.els.btnSummaryMenu.addEventListener('click', () => {
      this.openMainMenu();
    });

    this.els.btnShopStartNext.addEventListener('click', () => {
      this.setMode('chill');
      this.hideAllOverlays();
      this.onStartRound();
    });

    this.els.btnShopClose.addEventListener('click', () => {
      this.els.shopOverlay.classList.add('hidden');
      if (!this.isPlaying()) {
        this.openMainMenu();
      }
    });

    // Pause actions
    this.els.btnPause.addEventListener('click', () => this.onTogglePause());
    this.els.btnResume.addEventListener('click', () => this.onTogglePause());
    this.els.btnPauseEndChallenge.addEventListener('click', () => {
      this.els.pauseOverlay.classList.add('hidden');
      this.onStopChallenge();
    });
    this.els.btnPauseShop.addEventListener('click', () => {
      this.onAbortToMenu();
      this.openShop('cafe');
    });
    this.els.btnPauseMenu.addEventListener('click', () => {
      this.onAbortToMenu();
      this.openMainMenu();
    });

    // Skills & Audio
    this.els.skillSlowBtn.addEventListener('click', () => this.onActivateSlow());
    this.els.skillSipBtn.addEventListener('click', () => this.onActivateAutoSip());

    this.els.btnSfx.addEventListener('click', () => {
      audio.sfxEnabled = !audio.sfxEnabled;
      this.els.btnSfx.classList.toggle('is-muted', !audio.sfxEnabled);
      this.els.btnSfx.title = audio.sfxEnabled ? 'Sound Effects: On' : 'Sound Effects: Off';
      this.els.btnSfx.textContent = audio.sfxEnabled ? '🔊' : '🔇';
    });

    this.els.btnAmbient.addEventListener('click', () => {
      audio.ensureContext();
      audio.toggleThemeAmbientOrMusic();
      this.syncAmbientButton();
    });

    this.els.shopTabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeShopTab = btn.dataset.shopTab;
        this.renderShop();
      });
    });

    this.els.btnResetSave.addEventListener('click', () => {
      if (window.confirm('Reset your coins, skills, outfits, high scores, and café décor?')) {
        this.state.reset();
        this.renderCafe();
        this.renderCharacter('idle');
        this.renderShop();
        this.refreshStaticHud();
      }
    });

    this.state.subscribe(() => {
      this.refreshStaticHud();
    });
  }

  setMode(mode) {
    this.currentMode = mode;
    this.els.appRoot.dataset.mode = mode;

    const isChallenge = mode === 'challenge';
    this.els.chillProgressPill.classList.toggle('hidden', isChallenge);
    this.els.coinsPill.classList.toggle('hidden', isChallenge);
    this.els.btnQuickCafe.classList.toggle('hidden', isChallenge);
    this.els.skillsDock.classList.toggle('hidden', isChallenge);

    this.els.challengeScorePill.classList.toggle('hidden', !isChallenge);
    this.els.btnStopChallenge.classList.toggle('hidden', !isChallenge);

    this.els.btnPauseEndChallenge.classList.toggle('hidden', !isChallenge);
    this.els.btnPauseShop.classList.toggle('hidden', isChallenge);

    this.els.modeIcon.textContent = isChallenge ? '🔥' : '☕';
    this.els.typingHint.innerHTML = isChallenge
      ? 'Challenge Mode: <strong>5 Hearts</strong> (wrong key or missed word = -1 ♥) • Click <strong>Finish &amp; Stats</strong> anytime to stop'
      : 'Just start typing to catch falling items • <span class="hint-rainbow">Rainbow Aura</span> = Bonus Difficult Words • <strong>Esc</strong> switches target';

    this.renderCafe();
  }

  openMainMenu() {
    this.setMode('chill');
    this.hideAllOverlays();
    this.refreshStaticHud();
    this.els.titleOverlay.classList.remove('hidden');
  }

  openChallengeSetup() {
    this.hideAllOverlays();
    const rawChosen = this.state.data.challengeAtmosphere || 'morning';
    const chosenTheme = this.state.isThemeOwned(rawChosen) ? rawChosen : 'morning';
    this.renderCafe(chosenTheme);
    this.renderChallengeThemePicker();
    this.els.challengeSetupOverlay.classList.remove('hidden');
  }

  renderChallengeThemePicker() {
    const rawSelected = this.state.data.challengeAtmosphere || 'morning';
    const selected = this.state.isThemeOwned(rawSelected) ? rawSelected : 'morning';

    this.els.challengeThemePicker.innerHTML = CAFE_THEMES_CATALOG.map((theme) => {
      const owned = this.state.isThemeOwned(theme.id);
      const isSelected = owned && theme.id === selected;
      return `
        <button
          type="button"
          class="theme-card challenge-theme-option ${isSelected ? 'is-equipped' : ''} ${!owned ? 'is-locked-theme is-unaffordable' : ''} ${theme.isSeasonal ? 'is-seasonal-theme' : ''}"
          data-challenge-theme="${theme.id}"
          ${!owned ? 'disabled' : ''}
        >
          <div class="theme-swatch" style="background:${theme.swatch}">
            ${!owned ? '<span class="theme-lock-pill">🔒 Locked</span>' : ''}
            ${theme.trackLabel ? `<span class="theme-music-pill">🎵 ${theme.trackLabel}</span>` : ''}
          </div>
          <div class="theme-meta">
            <strong>${theme.isSeasonal ? '🎄 ' : ''}${theme.name}</strong>
            <span class="cosmetic-desc">${theme.desc}</span>
            <span class="cosmetic-price ${isSelected ? 'price-equipped' : owned ? 'price-owned' : 'price-locked'}">
              ${isSelected ? 'Selected ✓' : owned ? 'Select Room' : `🔒 Unlock in Chill Shop (${theme.cost} 🪙)`}
            </span>
          </div>
        </button>
      `;
    }).join('');

    this.els.challengeThemePicker.querySelectorAll('[data-challenge-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const themeId = btn.dataset.challengeTheme;
        if (this.state.setChallengeAtmosphere(themeId)) {
          audio.ensureContext();
          this.renderCafe(themeId);
          this.renderChallengeThemePicker();
        }
      });
    });
  }

  isPlaying() {
    return (
      this.els.titleOverlay.classList.contains('hidden') &&
      this.els.challengeSetupOverlay.classList.contains('hidden') &&
      this.els.challengeResultsOverlay.classList.contains('hidden') &&
      this.els.summaryOverlay.classList.contains('hidden') &&
      this.els.shopOverlay.classList.contains('hidden')
    );
  }

  hideAllOverlays() {
    this.els.titleOverlay.classList.add('hidden');
    this.els.challengeSetupOverlay.classList.add('hidden');
    this.els.challengeResultsOverlay.classList.add('hidden');
    this.els.pauseOverlay.classList.add('hidden');
    this.els.summaryOverlay.classList.add('hidden');
    this.els.shopOverlay.classList.add('hidden');
  }

  renderCafe(overrideTheme = null) {
    const candidate = overrideTheme
      || (this.currentMode === 'challenge'
        ? (this.state.data.challengeAtmosphere || 'morning')
        : this.state.data.cafe.theme);
    // Strictly enforce theme ownership so locked weathers never leak into active play
    const theme = this.state.isThemeOwned(candidate) ? candidate : 'morning';
    const activeDecor = this.state.data.cafe.activeDecor;

    this.els.appRoot.dataset.theme = theme;
    this.els.cafeBackdrop.innerHTML = renderCafeScene(theme, activeDecor);
    this.particles.setTheme(theme);
    audio.syncThemeAudio(theme);
    this.syncAmbientButton();
  }

  syncAmbientButton() {
    const theme = this.els.appRoot.dataset.theme || 'morning';
    const meta = audio.getTrackMeta(theme);
    const active = audio.isThemeAmbientOrMusicActive();
    this.els.btnAmbient.textContent = active ? '🎵' : '🔕';
    this.els.btnAmbient.classList.toggle('is-active', active);
    this.els.btnAmbient.classList.toggle('is-muted', !active);
    this.els.btnAmbient.title = `${meta.icon} Chill BGM (${meta.title}): ${active ? 'On' : 'Off'}`;
  }

  renderCharacter(mood = 'idle') {
    this.currentMood = mood;
    this.els.characterStage.innerHTML = renderCharacterSvg(this.state.data.character, mood);

    if (this.moodResetTimer) clearTimeout(this.moodResetTimer);
    if (mood !== 'idle') {
      this.moodResetTimer = setTimeout(() => {
        this.currentMood = 'idle';
        this.els.characterStage.innerHTML = renderCharacterSvg(this.state.data.character, 'idle');
      }, mood === 'typing' ? 280 : 620);
    }
  }

  flashHeartLoss() {
    this.els.heartsPill.classList.remove('heart-shake');
    void this.els.heartsPill.offsetWidth;
    this.els.heartsPill.classList.add('heart-shake');
  }

  setSlowEffect(active) {
    this.els.slowTint.classList.toggle('is-active', active);
  }

  setPaused(paused) {
    this.els.pauseOverlay.classList.toggle('hidden', !paused);
  }

  refreshStaticHud() {
    const d = this.state.data;
    this.els.coinsDisplay.textContent = d.coins;
    this.els.shopCoins.textContent = d.coins;
    if (this.currentMode === 'chill') {
      this.els.roundLabel.textContent = `Round ${d.round}`;
    }
    this.els.titleRoundBadge.textContent = `Round ${d.round} • 15 Words • ${d.coins} Coins`;
    const bestScore = (d.challengeBestScore || 0).toLocaleString();
    const bestWpm = d.challengeBestWpm || 0;
    this.els.menuChallengeBest.textContent = bestWpm > 0
      ? `Best Score: ${bestScore} • Peak ${bestWpm} WPM`
      : `Best Score: ${bestScore}`;
    this.els.btnShopStartNext.textContent = `Start Round ${d.round} →`;
    this.els.btnNextRoundDirect.textContent = `Next Round (Round ${d.round}) →`;
  }

  updateHud(stats) {
    if (stats.mode === 'challenge') {
      this.els.roundLabel.textContent = 'Challenge';
      this.els.challengeScoreText.textContent = stats.challengeScore.toLocaleString();
      this.els.challengeWordsText.textContent = `${stats.wordsCleared} ${stats.wordsCleared === 1 ? 'word' : 'words'}`;
    } else {
      this.els.roundLabel.textContent = `Round ${stats.round}`;
      this.els.coinsDisplay.textContent = stats.coins;
      this.els.wordProgressText.textContent = `${stats.wordsResolved} / ${stats.totalWords}`;
      const pct = Math.min(100, (stats.wordsResolved / stats.totalWords) * 100);
      this.els.wordProgressBar.style.width = `${pct}%`;
    }

    // Hearts
    let heartsHtml = '';
    for (let i = 0; i < stats.maxHearts; i++) {
      heartsHtml += `<span class="heart-icon ${i < stats.hearts ? 'is-full' : 'is-empty'}">♥</span>`;
    }
    this.els.heartsDisplay.innerHTML = heartsHtml;

    this.els.wpmDisplay.textContent = `${stats.wpm} WPM`;
    this.els.comboDisplay.textContent = stats.combo > 1 ? `${stats.combo}x Combo` : `${stats.accuracy}% Acc`;

    if (stats.mode === 'chill') {
      const slowLvl = this.state.getSkillLevel('slowBrew');
      if (slowLvl === 0) {
        this.els.skillSlowBtn.disabled = true;
        this.els.skillSlowBtn.classList.add('is-locked-skill');
        this.els.skillSlowMeta.textContent = 'Shop';
      } else {
        this.els.skillSlowBtn.classList.remove('is-locked-skill');
        if (stats.slowActiveRemaining > 0) {
          this.els.skillSlowBtn.disabled = true;
          this.els.skillSlowBtn.classList.add('is-running');
          this.els.skillSlowMeta.textContent = `${stats.slowActiveRemaining.toFixed(1)}s`;
        } else if (stats.slowCooldownRemaining > 0) {
          this.els.skillSlowBtn.disabled = true;
          this.els.skillSlowBtn.classList.remove('is-running');
          this.els.skillSlowMeta.textContent = `${Math.ceil(stats.slowCooldownRemaining)}s`;
        } else {
          this.els.skillSlowBtn.disabled = false;
          this.els.skillSlowBtn.classList.remove('is-running');
          this.els.skillSlowMeta.textContent = 'Space';
        }
      }

      const sipLvl = this.state.getSkillLevel('autoSip');
      if (sipLvl === 0) {
        this.els.skillSipBtn.disabled = true;
        this.els.skillSipBtn.classList.add('is-locked-skill');
        this.els.skillSipMeta.textContent = 'Shop';
      } else {
        this.els.skillSipBtn.classList.remove('is-locked-skill');
        if (stats.autoSipCooldownRemaining > 0) {
          this.els.skillSipBtn.disabled = true;
          this.els.skillSipMeta.textContent = `${Math.ceil(stats.autoSipCooldownRemaining)}s`;
        } else {
          this.els.skillSipBtn.disabled = false;
          this.els.skillSipMeta.textContent = 'Key 2';
        }
      }
    }
  }

  formatDuration(sec) {
    const mins = Math.floor(sec / 60);
    const rem = Math.round(sec % 60);
    return mins > 0 ? `${mins}m ${rem}s` : `${rem}s`;
  }

  showChallengeResults(res) {
    this.hideAllOverlays();
    this.refreshStaticHud();

    const endedByMistakes = res.reason === 'gameover';
    this.els.challengeEndBadge.textContent = endedByMistakes
      ? '💔 5 Mistakes Reached'
      : '🏁 Challenge Finished';
    this.els.challengeEndTitle.textContent = endedByMistakes
      ? 'Out of Hearts — Run Complete!'
      : 'Challenge Run Complete!';
    this.els.challengeEndSubtitle.textContent = endedByMistakes
      ? 'You pushed your typing pace until your final heart. Check your speed curve below or start over right away!'
      : 'Nice focus! Here is your final score and typing speed breakdown.';

    this.els.challengeFinalScore.textContent = res.score.toLocaleString();
    this.els.challengeBestTag.classList.toggle('hidden', !(res.isNewBest && res.score > 0));

    this.els.challengeStatsGrid.innerHTML = `
      <div class="stat-tile">
        <span class="stat-label">Avg Speed</span>
        <strong class="stat-val">${res.avgWpm} WPM</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Peak Speed</span>
        <strong class="stat-val stat-gold">${res.peakWpm} WPM</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Words Typed</span>
        <strong class="stat-val">${res.wordsCleared}</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Accuracy</span>
        <strong class="stat-val">${res.accuracy}%</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Hearts Left</span>
        <strong class="stat-val">${res.heartsLeft} / 5 ♥</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Duration</span>
        <strong class="stat-val">${this.formatDuration(res.durationSec)}</strong>
      </div>
    `;

    this.els.wpmGraphPeakLabel.textContent = `Peak: ${res.peakWpm} WPM • Avg: ${res.avgWpm} WPM`;
    this.els.wpmGraphContainer.innerHTML = this.buildWpmGraphSvg(res.wpmSamples, res.avgWpm, res.peakWpm);

    this.els.challengeResultsOverlay.classList.remove('hidden');
  }

  buildWpmGraphSvg(samples, avgWpm, peakWpm) {
    const W = 540;
    const H = 186;
    const padL = 44;
    const padR = 20;
    const padT = 22;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const cleanSamples = samples && samples.length >= 2
      ? samples
      : [{ timeSec: 0, wpm: 0 }, { timeSec: 1, wpm: avgWpm || 0 }];

    const maxTime = Math.max(1, cleanSamples[cleanSamples.length - 1].timeSec);
    const rawMaxWpm = Math.max(20, peakWpm, avgWpm, ...cleanSamples.map((s) => s.wpm));
    const yMax = Math.ceil((rawMaxWpm * 1.15) / 10) * 10;

    const toX = (t) => padL + (t / maxTime) * plotW;
    const toY = (w) => padT + plotH - Math.min(1, Math.max(0, w / yMax)) * plotH;

    const points = cleanSamples.map((s) => ({
      x: toX(s.timeSec),
      y: toY(s.wpm),
      wpm: s.wpm,
      timeSec: s.timeSec
    }));

    // Build smooth cubic path across points
    let linePath = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midX = ((p0.x + p1.x) / 2).toFixed(1);
      linePath += ` C ${midX} ${p0.y.toFixed(1)}, ${midX} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
    }

    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

    // Find peak point for marker
    let peakPt = points[0];
    for (const pt of points) {
      if (pt.wpm >= peakPt.wpm) peakPt = pt;
    }

    const yTicks = [0, Math.round(yMax / 2), yMax];
    const avgY = toY(avgWpm);

    // Thin out visible circle markers if the run was very long so the line stays crisp
    const step = Math.max(1, Math.ceil(points.length / 18));

    return `
      <svg class="wpm-chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Typing speed WPM over time chart">
        <defs>
          <linearGradient id="wpmAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#D97843" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#D97843" stop-opacity="0.03"/>
          </linearGradient>
        </defs>

        <!-- Horizontal Y-axis gridlines & labels -->
        ${yTicks.map((val) => {
          const y = toY(val).toFixed(1);
          return `
            <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(124, 84, 56, 0.18)" stroke-width="1"/>
            <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="#6E4E3A" font-size="11" font-weight="700">${val}</text>
          `;
        }).join('')}

        <!-- Dashed Average WPM reference line -->
        ${avgWpm > 0 ? `
          <line x1="${padL}" y1="${avgY.toFixed(1)}" x2="${W - padR}" y2="${avgY.toFixed(1)}" stroke="#6C9A76" stroke-width="1.5" stroke-dasharray="4 4"/>
        ` : ''}

        <!-- Area fill & speed curve -->
        <path d="${areaPath}" fill="url(#wpmAreaGrad)"/>
        <path d="${linePath}" fill="none" stroke="#C85E32" stroke-width="3" stroke-linecap="round"/>

        <!-- Sample dots -->
        ${points.filter((_, idx) => idx % step === 0 || idx === points.length - 1).map((pt) => `
          <circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.4" fill="#FFF8EE" stroke="#C85E32" stroke-width="2">
            <title>${this.formatDuration(pt.timeSec)}: ${pt.wpm} WPM</title>
          </circle>
        `).join('')}

        <!-- Highlighted Peak WPM marker -->
        ${peakPt.wpm > 0 ? `
          <circle cx="${peakPt.x.toFixed(1)}" cy="${peakPt.y.toFixed(1)}" r="5.5" fill="#FBBF24" stroke="#92400E" stroke-width="2">
            <title>Peak: ${peakPt.wpm} WPM at ${this.formatDuration(peakPt.timeSec)}</title>
          </circle>
        ` : ''}

        <!-- X-axis time labels -->
        <text x="${padL}" y="${H - 8}" text-anchor="start" fill="#6E4E3A" font-size="11" font-weight="700">0s</text>
        <text x="${(padL + plotW / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#6E4E3A" font-size="11" font-weight="700">${this.formatDuration(maxTime / 2)}</text>
        <text x="${W - padR}" y="${H - 8}" text-anchor="end" fill="#6E4E3A" font-size="11" font-weight="700">${this.formatDuration(maxTime)}</text>
      </svg>
    `;
  }

  showRoundSummary(summary) {
    this.hideAllOverlays();
    this.refreshStaticHud();

    if (summary.clearedRound) {
      this.els.summaryTitle.textContent = `Round ${summary.roundCompleted} Complete!`;
      this.els.summarySubtitle.textContent = 'Wonderful flow! Take a sip and browse the Café Shop for outfits, décor, or skills.';
    } else {
      this.els.summaryTitle.textContent = 'Time for a Quick Coffee Break';
      this.els.summarySubtitle.textContent = 'You kept all coins earned this round! Grab a Slow Brew skill or retry whenever you’re ready.';
    }

    this.els.summaryStats.innerHTML = `
      <div class="stat-tile">
        <span class="stat-label">Words Typed</span>
        <strong class="stat-val">${summary.wordsCleared} / 15</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Coins Earned</span>
        <strong class="stat-val stat-gold">+${summary.roundCoins} 🪙</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Typing Pace</span>
        <strong class="stat-val">${summary.wpm} WPM</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Accuracy</span>
        <strong class="stat-val">${summary.accuracy}%</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Rainbow Words</span>
        <strong class="stat-val stat-rainbow">🌈 ${summary.rainbowCleared}</strong>
      </div>
      <div class="stat-tile">
        <span class="stat-label">Best Combo</span>
        <strong class="stat-val">${summary.bestCombo}x</strong>
      </div>
    `;

    this.els.summaryOverlay.classList.remove('hidden');
  }

  openShop(tab = 'skills') {
    this.activeShopTab = tab;
    this.hideAllOverlays();
    this.els.shopOverlay.classList.remove('hidden');
    this.refreshStaticHud();
    this.renderShop();
  }

  renderShop() {
    this.els.shopTabs.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.shopTab === this.activeShopTab);
    });

    if (this.activeShopTab === 'skills') {
      this.renderSkillsTab();
    } else if (this.activeShopTab === 'character') {
      this.renderCharacterTab();
    } else {
      this.renderCafeTab();
    }
  }

  renderSkillsTab() {
    const coins = this.state.data.coins;
    const html = `
      <div class="shop-grid skills-grid">
        ${SKILLS_CATALOG.map((skill) => {
          const lvl = this.state.getSkillLevel(skill.id);
          const nextCost = this.state.getSkillNextCost(skill.id);
          const maxed = nextCost === null;
          const canAfford = !maxed && coins >= nextCost;
          const pips = Array.from({ length: skill.maxLevel }, (_, i) =>
            `<span class="lvl-pip ${i < lvl ? 'is-filled' : ''}"></span>`
          ).join('');

          return `
            <div class="shop-card skill-card">
              <div class="shop-card-top">
                <div class="shop-icon-badge">${skill.icon}</div>
                <div class="shop-card-heading">
                  <h4>${skill.name}</h4>
                  <span class="skill-kind-pill kind-${skill.kind}">${skill.kind === 'active' ? `Active (${skill.hotkey})` : 'Passive'}</span>
                </div>
              </div>
              <p class="shop-desc">${skill.description}</p>
              <div class="skill-effect">${skill.effectText(lvl)}</div>
              <div class="shop-card-footer">
                <div class="lvl-pips" aria-label="Level ${lvl} of ${skill.maxLevel}">${pips}</div>
                <button
                  class="btn-shop-action ${maxed ? 'is-owned' : canAfford ? 'is-buyable' : 'is-disabled'}"
                  data-buy-skill="${skill.id}"
                  ${maxed || !canAfford ? 'disabled' : ''}
                >
                  ${maxed ? 'Maxed ★' : `${lvl === 0 ? 'Unlock' : 'Upgrade'} • ${nextCost} 🪙`}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    this.els.shopContent.innerHTML = html;
    this.els.shopContent.querySelectorAll('[data-buy-skill]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.buySkill;
        if (this.state.buySkill(id)) {
          audio.playShopPurchase();
          this.renderShop();
        }
      });
    });
  }

  renderCharacterTab() {
    const d = this.state.data;
    const coins = d.coins;

    const renderCatalogRow = (title, items, ownedList, equippedId, attrName) => `
      <div class="shop-section">
        <h4 class="shop-section-title">${title}</h4>
        <div class="shop-mini-grid">
          ${items.map((item) => {
            const owned = ownedList.includes(item.id);
            const equipped = equippedId === item.id;
            const canAfford = coins >= item.cost;
            return `
              <button
                class="cosmetic-card ${equipped ? 'is-equipped' : ''} ${!owned && !canAfford ? 'is-unaffordable' : ''}"
                data-${attrName}="${item.id}"
                ${!owned && !canAfford ? 'disabled' : ''}
              >
                <div class="cosmetic-header">
                  <strong>${item.name}</strong>
                  ${item.primary ? `<span class="color-dot" style="background:${item.primary}"></span>` : ''}
                </div>
                <span class="cosmetic-desc">${item.desc}</span>
                <span class="cosmetic-price ${equipped ? 'price-equipped' : owned ? 'price-owned' : ''}">
                  ${equipped ? 'Equipped ✓' : owned ? 'Wear' : `${item.cost} 🪙`}
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    this.els.shopContent.innerHTML = `
      <div class="character-shop-layout">
        <div class="character-preview-pane">
          <div class="preview-frame" id="shop-char-preview">
            ${renderCharacterSvg(d.character, 'happy')}
          </div>
          <div class="swatch-group">
            <span class="swatch-label">Skin Tone</span>
            <div class="swatch-row">
              ${SKIN_TONES.map((s) => `
                <button
                  class="swatch-btn ${d.character.skinTone === s.id ? 'is-selected' : ''}"
                  style="background:${s.hex}"
                  title="${s.id}"
                  data-skin="${s.id}"
                ></button>
              `).join('')}
            </div>
          </div>
          <div class="swatch-group">
            <span class="swatch-label">Hair Color</span>
            <div class="swatch-row">
              ${HAIR_COLORS.map((h) => `
                <button
                  class="swatch-btn ${d.character.hairColor === h.id ? 'is-selected' : ''}"
                  style="background:${h.hex}"
                  title="${h.id}"
                  data-hair="${h.id}"
                ></button>
              `).join('')}
            </div>
          </div>
        </div>
        <div class="character-items-pane">
          ${renderCatalogRow('Cozy Outfits', OUTFITS_CATALOG, d.ownedOutfits, d.character.outfit, 'outfit')}
          ${renderCatalogRow('Headwear & Accessories', HEADWEAR_CATALOG, d.ownedHeadwear, d.character.headwear, 'headwear')}
          ${renderCatalogRow('Desk Drink & Companion', COMPANIONS_CATALOG, d.ownedCompanions, d.character.companion, 'companion')}
        </div>
      </div>
    `;

    this.els.shopContent.querySelectorAll('[data-skin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.setSkinTone(btn.dataset.skin);
        this.renderCharacter('happy');
        this.renderShop();
      });
    });

    this.els.shopContent.querySelectorAll('[data-hair]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.state.setHairColor(btn.dataset.hair);
        this.renderCharacter('happy');
        this.renderShop();
      });
    });

    this.els.shopContent.querySelectorAll('[data-outfit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasOwned = this.state.data.ownedOutfits.includes(btn.dataset.outfit);
        if (this.state.buyOrEquipOutfit(btn.dataset.outfit)) {
          if (!wasOwned) audio.playShopPurchase();
          this.renderCharacter('happy');
          this.renderShop();
        }
      });
    });

    this.els.shopContent.querySelectorAll('[data-headwear]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasOwned = this.state.data.ownedHeadwear.includes(btn.dataset.headwear);
        if (this.state.buyOrEquipHeadwear(btn.dataset.headwear)) {
          if (!wasOwned) audio.playShopPurchase();
          this.renderCharacter('happy');
          this.renderShop();
        }
      });
    });

    this.els.shopContent.querySelectorAll('[data-companion]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasOwned = this.state.data.ownedCompanions.includes(btn.dataset.companion);
        if (this.state.buyOrEquipCompanion(btn.dataset.companion)) {
          if (!wasOwned) audio.playShopPurchase();
          this.renderCharacter('happy');
          this.renderShop();
        }
      });
    });
  }

  renderCafeTab() {
    const d = this.state.data;
    const coins = d.coins;

    this.els.shopContent.innerHTML = `
      <div class="shop-section">
        <h4 class="shop-section-title">Lighting &amp; Weather Atmosphere</h4>
        <div class="shop-grid themes-grid">
          ${CAFE_THEMES_CATALOG.map((theme) => {
            const owned = this.state.isThemeOwned(theme.id);
            const active = owned && d.cafe.theme === theme.id;
            const canAfford = coins >= theme.cost;
            const shortfall = Math.max(0, theme.cost - coins);

            let statusLabel = '';
            let priceCls = '';
            if (active) {
              statusLabel = 'Active ✓';
              priceCls = 'price-equipped';
            } else if (owned) {
              statusLabel = 'Apply Weather';
              priceCls = 'price-owned';
            } else if (canAfford) {
              statusLabel = `🔓 Unlock • ${theme.cost} 🪙`;
              priceCls = 'price-unlockable';
            } else {
              statusLabel = `🔒 Locked • ${theme.cost} 🪙 (Need ${shortfall})`;
              priceCls = 'price-locked';
            }

            const badgeText = !owned
              ? `🔒 ${theme.cost} 🪙`
              : theme.cost === 0
                ? 'Starter • 0 🪙'
                : `✓ Owned (${theme.cost} 🪙)`;

            return `
              <button
                type="button"
                class="theme-card ${active ? 'is-equipped' : ''} ${!owned ? 'is-locked-theme' : ''} ${!owned && !canAfford ? 'is-unaffordable' : ''} ${theme.isSeasonal ? 'is-seasonal-theme' : ''}"
                data-theme-id="${theme.id}"
                ${!owned && !canAfford ? 'disabled' : ''}
              >
                <div class="theme-swatch" style="background:${theme.swatch}">
                  <span class="${!owned ? 'theme-lock-pill' : 'theme-owned-pill'}">${badgeText}</span>
                  ${theme.trackLabel ? `<span class="theme-music-pill">🎵 ${theme.trackLabel}</span>` : ''}
                </div>
                <div class="theme-meta">
                  <strong>${theme.isSeasonal ? '🎄 ' : ''}${theme.name}</strong>
                  <span class="cosmetic-desc">${theme.desc}</span>
                  <span class="cosmetic-price ${priceCls}">
                    ${statusLabel}
                  </span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="shop-section">
        <h4 class="shop-section-title">Café Décor &amp; Cozy Touches</h4>
        <div class="shop-mini-grid">
          ${CAFE_DECOR_CATALOG.map((decor) => {
            const owned = d.ownedDecor.includes(decor.id);
            const active = d.cafe.activeDecor.includes(decor.id);
            const canAfford = coins >= decor.cost;
            return `
              <button
                type="button"
                class="cosmetic-card ${active ? 'is-equipped' : ''} ${!owned && !canAfford ? 'is-unaffordable' : ''}"
                data-decor-id="${decor.id}"
                ${!owned && !canAfford ? 'disabled' : ''}
              >
                <div class="cosmetic-header">
                  <strong>${decor.name}</strong>
                  ${!owned ? '<span class="mini-lock">🔒</span>' : ''}
                </div>
                <span class="cosmetic-desc">${decor.desc}</span>
                <span class="cosmetic-price ${active ? 'price-equipped' : owned ? 'price-owned' : ''}">
                  ${active ? 'Placed ✓ (Toggle)' : owned ? 'Place in Café' : `Unlock • ${decor.cost} 🪙`}
                </span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;

    this.els.shopContent.querySelectorAll('[data-theme-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.ensureContext();
        const themeId = btn.dataset.themeId;
        const wasOwned = this.state.isThemeOwned(themeId);
        if (this.state.buyOrSelectTheme(themeId)) {
          if (!wasOwned) audio.playShopPurchase();
          this.renderCafe();
          this.renderShop();
        }
      });
    });

    this.els.shopContent.querySelectorAll('[data-decor-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const wasOwned = this.state.data.ownedDecor.includes(btn.dataset.decorId);
        if (this.state.buyOrToggleDecor(btn.dataset.decorId)) {
          if (!wasOwned) audio.playShopPurchase();
          this.renderCafe();
          this.renderShop();
        }
      });
    });
  }
}
