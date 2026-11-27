/* ==========================================================================
   AUDIO SYNTH ENGINE — OPT-IN WEB AUDIO API HARMONIC CHIME SYNTHESIZER
   ========================================================================== */

const VALID_TONES = new Set(['hover', 'click', 'orb', 'portal', 'switch']);

export function initAudioSynth(toggleBtn, dotEl, labelEl) {
  let enabled = false;
  let audioCtx = null;
  let masterGain = null;
  let masterFilter = null;
  let lastHoverAt = 0;
  let lastHoveredEl = null;

  function syncUi() {
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(enabled));
      toggleBtn.classList.toggle('is-active', enabled);
      toggleBtn.dataset.sfxState = enabled ? 'on' : 'off';
    }
    if (dotEl) {
      dotEl.classList.toggle('is-active', enabled);
      dotEl.dataset.state = enabled ? 'on' : 'off';
    }
    if (labelEl) {
      labelEl.textContent = enabled ? 'SFX: ON' : 'SFX: OFF';
    }
  }

  function ensureContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;

    if (!audioCtx) {
      audioCtx = new AudioCtor();
      masterFilter = audioCtx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.value = 5200;
      masterFilter.Q.value = 0.7;

      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.24;

      masterFilter.connect(masterGain);
      masterGain.connect(audioCtx.destination);
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }

    return audioCtx;
  }

  function scheduleTone(ctx, {
    freqStart,
    freqEnd = freqStart,
    type = 'sine',
    delay = 0,
    duration = 0.12,
    peakGain = 0.18
  }) {
    const start = ctx.currentTime + delay;
    const stop = start + duration;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, start);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), stop);
    }

    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(peakGain, start + Math.min(0.012, duration * 0.25));
    env.gain.exponentialRampToValueAtTime(0.0001, stop);

    osc.connect(env);
    env.connect(masterFilter);

    osc.start(start);
    osc.stop(stop + 0.015);
  }

  function play(rawType = 'click') {
    if (!enabled) return;
    const type = VALID_TONES.has(rawType) ? rawType : 'click';
    const ctx = ensureContext();
    if (!ctx || !masterFilter) return;

    if (type === 'hover') {
      const now = performance.now();
      if (now - lastHoverAt < 45) return;
      lastHoverAt = now;

      scheduleTone(ctx, {
        freqStart: 987.77,
        freqEnd: 1174.66,
        type: 'sine',
        duration: 0.055,
        peakGain: 0.08
      });
      return;
    }

    if (type === 'click') {
      scheduleTone(ctx, {
        freqStart: 523.25,
        freqEnd: 523.25,
        type: 'sine',
        duration: 0.085,
        peakGain: 0.16
      });
      scheduleTone(ctx, {
        freqStart: 783.99,
        freqEnd: 783.99,
        type: 'triangle',
        delay: 0.02,
        duration: 0.095,
        peakGain: 0.1
      });
      return;
    }

    if (type === 'orb') {
      scheduleTone(ctx, {
        freqStart: 587.33,
        freqEnd: 587.33,
        type: 'sine',
        delay: 0,
        duration: 0.16,
        peakGain: 0.14
      });
      scheduleTone(ctx, {
        freqStart: 880.0,
        freqEnd: 880.0,
        type: 'sine',
        delay: 0.028,
        duration: 0.18,
        peakGain: 0.13
      });
      scheduleTone(ctx, {
        freqStart: 1174.66,
        freqEnd: 1318.51,
        type: 'triangle',
        delay: 0.056,
        duration: 0.21,
        peakGain: 0.09
      });
      return;
    }

    if (type === 'portal') {
      const chord = [261.63, 392.0, 523.25, 659.25];
      chord.forEach((freq, idx) => {
        scheduleTone(ctx, {
          freqStart: freq * 0.96,
          freqEnd: freq,
          type: idx % 2 === 0 ? 'sine' : 'triangle',
          delay: idx * 0.032,
          duration: 0.34,
          peakGain: 0.1 - idx * 0.015
        });
      });
      return;
    }

    if (type === 'switch') {
      scheduleTone(ctx, {
        freqStart: 440.0,
        freqEnd: 659.25,
        type: 'sine',
        delay: 0,
        duration: 0.09,
        peakGain: 0.15
      });
      scheduleTone(ctx, {
        freqStart: 880.0,
        freqEnd: 880.0,
        type: 'triangle',
        delay: 0.035,
        duration: 0.1,
        peakGain: 0.08
      });
    }
  }

  function setEnabled(nextState) {
    enabled = Boolean(nextState);
    syncUi();
    if (enabled) {
      ensureContext();
      play('switch');
    }
  }

  function handleToggleClick() {
    setEnabled(!enabled);
  }

  function handleBrandSfx(event) {
    const type = event?.detail?.type || 'click';
    play(type);
  }

  function handleDocumentClick(event) {
    if (!enabled) return;
    const target = event.target?.closest?.('[data-sfx]');
    if (!target || target === toggleBtn) return;
    const type = target.dataset.sfx || 'click';
    play(type === 'hover' ? 'click' : type);
  }

  function handleDocumentMouseOver(event) {
    if (!enabled) return;
    const target = event.target?.closest?.('[data-sfx]') || null;
    if (target === lastHoveredEl) return;
    lastHoveredEl = target;
    if (!target) return;
    const hoverTone = target.dataset.sfxHover || 'hover';
    play(hoverTone);
  }

  function handleDocumentMouseOut(event) {
    if (!lastHoveredEl) return;
    const related = event.relatedTarget?.closest?.('[data-sfx]') || null;
    if (related !== lastHoveredEl) {
      lastHoveredEl = related;
    }
  }

  syncUi();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', handleToggleClick);
  }
  window.addEventListener('brand:sfx', handleBrandSfx);
  document.addEventListener('click', handleDocumentClick);
  document.addEventListener('mouseover', handleDocumentMouseOver, { passive: true });
  document.addEventListener('mouseout', handleDocumentMouseOut, { passive: true });

  return {
    play,
    setEnabled,
    isEnabled() {
      return enabled;
    },
    destroy() {
      if (toggleBtn) {
        toggleBtn.removeEventListener('click', handleToggleClick);
      }
      window.removeEventListener('brand:sfx', handleBrandSfx);
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('mouseover', handleDocumentMouseOver);
      document.removeEventListener('mouseout', handleDocumentMouseOut);
      if (audioCtx && audioCtx.state !== 'closed') {
        audioCtx.close().catch(() => {});
      }
      audioCtx = null;
      masterGain = null;
      masterFilter = null;
    }
  };
}
