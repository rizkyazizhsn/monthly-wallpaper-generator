// The same artwork remains interactive in every preview mode.
function setupDevicePreview(art, redraw) {
  const dialog = art.closest('dialog');
  const host = dialog || document.body;
  const size = document.getElementById('size');
  const phone = '1290x2796';
  let desktop = size.value === phone ? '2560x1664' : size.value;
  let mode = 'full';
  const bar = document.createElement('div');
  bar.className = 'device-switch';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Wallpaper preview');
  const icons = {
    full: '<path d="M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4"/>',
    desktop: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v3m-4 0h8"/>',
    mobile: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 19h2"/>'
  };
  for (const key of dialog ? ['desktop','mobile'] : ['full','desktop','mobile']) {
    const button = document.createElement('button');
    const label = {full:'Fit window',desktop:'Desktop',mobile:'Mobile'}[key];
    button.type = 'button';
    button.dataset.mode = key;
    button.title = label;
    button.setAttribute('aria-pressed',key === mode);
    button.setAttribute('aria-label',label);
    button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + icons[key] + '</svg>';
    if (key !== 'full') button.append(label);
    button.onclick = () => select(key);
    bar.append(button);
  }
  host.append(bar);

  function select(next) {
    mode = next;
    if (size.value !== phone) desktop = size.value;
    const mobile = mode === 'mobile' || (mode === 'full' && innerHeight > innerWidth);
    size.value = mobile ? phone : desktop;
    for (const button of bar.children) {
      button.setAttribute('aria-pressed',button.dataset.mode === mode);
    }
    if (mode === 'full') {
      delete host.dataset.preview;
    } else {
      host.dataset.preview = mode;
      const [width,height] = size.value.split('x').map(Number);
      host.style.setProperty('--preview-ratio',width/height);
      if (dialog) {
        art.width = width;
        art.height = height;
      }
    }
    if (redraw && (!dialog || dialog.open)) redraw();
  }

  size.addEventListener('change', () => select(size.value === phone ? 'mobile' : 'desktop'));
  if (dialog) {
    select(size.value === phone ? 'mobile' : 'desktop');
  } else {
    window.addEventListener('resize', () => {
      if (mode === 'full') size.value = innerHeight > innerWidth ? phone : desktop;
    });
  }
}
