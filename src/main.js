// Main bootstrap for Brew & Type — Cozy Café Typing Game

import { gameState } from './state.js?v=5';
import { ParticleLayer } from './particles.js?v=5';
import { TypingGameEngine } from './game.js?v=5';
import { CafeUI } from './ui.js?v=5';
import { audio } from './audio.js?v=5';

const particleCanvas = document.getElementById('particle-canvas');
const playfieldEl = document.getElementById('playfield');
const floatingLayerEl = document.getElementById('floating-layer');

const particles = new ParticleLayer(particleCanvas);

let engine;

const ui = new CafeUI({
  state: gameState,
  particles,
  onStartRound: () => engine.startRound(),
  onStartChallenge: () => engine.startChallenge(),
  onStopChallenge: () => engine.stopChallengeVoluntarily(),
  onAbortToMenu: () => engine.stopRound(),
  onActivateSlow: () => engine.activateSlowBrew(),
  onActivateAutoSip: () => engine.activateAutoSip(),
  onTogglePause: () => engine.togglePause()
});

engine = new TypingGameEngine({
  playfieldEl,
  floatingLayerEl,
  state: gameState,
  particles,
  callbacks: {
    onModeChange: (mode) => ui.setMode(mode),
    onHudUpdate: (stats) => ui.updateHud(stats),
    onCharacterMood: (mood) => ui.renderCharacter(mood),
    onHeartLost: () => ui.flashHeartLoss(),
    onSlowEffect: (active) => ui.setSlowEffect(active),
    onPauseChange: (paused) => ui.setPaused(paused),
    onRoundComplete: (summary) => ui.showRoundSummary(summary),
    onChallengeComplete: (result) => ui.showChallengeResults(result)
  }
});

// Unlock Web Audio on first click anywhere so chill weather BGM starts smoothly
window.addEventListener('pointerdown', () => {
  audio.ensureContext();
}, { once: true });

// Global keyboard listener for typing words & skills
window.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA') return;

  audio.ensureContext();
  engine.handleKeyDown(e);
});
