// Input for Heavy Words: rack tile clicks (wired by the renderer),
// typing letters, BACKSPACE, ENTER to play, R to restart and M to
// mute. R and M double as rack letters, so they only act as
// shortcuts when that letter cannot be played right now.

export function attachInput(handlers) {
  const el = (id) => document.getElementById(id);
  el('btn-play').addEventListener('click', () => handlers.onEnter());
  el('btn-clear').addEventListener('click', () => handlers.onClear());
  el('btn-next').addEventListener('click', () => handlers.onNext());
  el('btn-restart').addEventListener('click', () => handlers.onRestart());
  el('btn-sound').addEventListener('click', () => handlers.onToggleSound());
  el('btn-start').addEventListener('click', () => handlers.onStart());
  el('btn-again').addEventListener('click', () => handlers.onRestart());

  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const key = event.key;
    if (key === 'Backspace') {
      event.preventDefault();
      handlers.onBackspace();
      return;
    }
    if (key === 'Enter') {
      event.preventDefault();
      handlers.onEnter();
      return;
    }
    if (key === 'Escape') {
      handlers.onClear();
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) {
      const letter = key.toUpperCase();
      const playable = handlers.isBuildPhase() && handlers.letterAvailable(letter);
      if (!playable && letter === 'R') {
        handlers.onRestart();
        return;
      }
      if (!playable && letter === 'M') {
        handlers.onToggleSound();
        return;
      }
      handlers.onLetter(letter);
    }
  });
}
