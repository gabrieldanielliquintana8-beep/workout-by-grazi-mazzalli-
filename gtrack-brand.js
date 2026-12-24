(() => {
  const SVG_PATH = `
    <defs>
      <linearGradient id="gtrackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#22d3ee" />
        <stop offset="55%" stop-color="#3b82f6" />
        <stop offset="100%" stop-color="#f97316" />
      </linearGradient>
    </defs>
    <path d="M86 36H58a28 28 0 1 0 25 40H65V62h33v18a36 36 0 1 1-12-44z" fill="url(#gtrackGrad)" />
    <path d="M50 74l19-19 10 10 25-29v17h8V22H83v8h15L74 56 64 46 44 68z" fill="#38bdf8" />
  `;

  const style = document.createElement('style');
  style.textContent = `
    .gtrack-splash {
      position: fixed; inset: 0; z-index: 9999;
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      background: radial-gradient(circle at 50% 35%, #162238 0%, #0b101b 70%);
      transition: opacity .35s ease, visibility .35s ease;
    }
    .gtrack-splash.hide { opacity: 0; visibility: hidden; pointer-events: none; }
    .gtrack-ring {
      width: 116px; height: 116px; border-radius: 9999px;
      display: grid; place-items: center;
      background: rgba(15, 23, 42, .75);
      border: 1px solid rgba(56, 189, 248, .28);
      box-shadow: 0 0 40px rgba(56, 189, 248, .22), 0 0 36px rgba(249, 115, 22, .16);
    }
    .gtrack-wordmark {
      background: linear-gradient(90deg, #e2e8f0 0%, #7dd3fc 55%, #fdba74 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
  `;
  document.head.appendChild(style);

  const manifest = document.createElement('link');
  manifest.rel = 'manifest';
  manifest.href = './manifest.json';
  document.head.appendChild(manifest);

  const themeMeta = document.createElement('meta');
  themeMeta.name = 'theme-color';
  themeMeta.content = '#0ea5e9';
  document.head.appendChild(themeMeta);

  const icon = document.createElement('link');
  icon.rel = 'icon';
  icon.type = 'image/svg+xml';
  icon.href = 'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><rect width="128" height="128" rx="28" fill="#0b101b"/>${SVG_PATH}</svg>`
  );
  document.head.appendChild(icon);

  const splash = document.createElement('div');
  splash.id = 'gtrackSplash';
  splash.className = 'gtrack-splash';
  splash.innerHTML = `
    <div class="gtrack-ring mb-4">
      <svg viewBox="0 0 128 128" class="w-20 h-20" aria-label="G-TRACK Logo">${SVG_PATH}</svg>
    </div>
    <div class="text-2xl font-black tracking-wider gtrack-wordmark">G-TRACK</div>
    <div class="text-[11px] tracking-[0.28em] text-slate-400 uppercase mt-1">Workout Tracker</div>
    <div class="mt-6 text-[11px] tracking-[0.22em] text-slate-500 uppercase animate-pulse">Loading...</div>
  `;

  const mountHeaderLogo = () => {
    const target = document.querySelector('[data-gtrack-brand]');
    if (!target) return;
    target.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <div class="w-9 h-9 rounded-xl bg-[#0f172a] border border-sky-400/30 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 128 128" class="w-6 h-6" aria-hidden="true">${SVG_PATH}</svg>
        </div>
        <div class="min-w-0">
          <div class="text-sm sm:text-base font-black tracking-wide gtrack-wordmark leading-tight">G-TRACK</div>
          <p class="text-[10px] tracking-widest text-slate-400 uppercase truncate">Workout Tracker</p>
        </div>
      </div>
    `;
  };

  window.addEventListener('DOMContentLoaded', () => {
    document.body.prepend(splash);
    mountHeaderLogo();
    setTimeout(() => splash.classList.add('hide'), 650);
  });
})();