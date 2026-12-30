// Shared by the standalone canvas studies. Works over file:// without a server.
function setupPngExport(filename, paint) {
  const trigger = document.querySelector('#save');
  trigger.title = 'Download options';
  trigger.setAttribute('aria-haspopup', 'dialog');
  const dialog = document.createElement('dialog');
  dialog.id = 'png-options';
  dialog.setAttribute('aria-label', 'Download wallpaper');
  dialog.innerHTML = `
    <form>
      <label for="size">PNG resolution</label>
      <button type="button" aria-label="Close">×</button>
      <select id="size">
        <option value="2560x1664">MacBook Air · 2560 × 1664</option>
        <option value="3024x1964">MacBook Pro 14″ · 3024 × 1964</option>
        <option value="3456x2234">MacBook Pro 16″ · 3456 × 2234</option>
        <option value="1920x1080">Full HD · 1920 × 1080</option>
        <option value="2560x1440">QHD · 2560 × 1440</option>
        <option value="3840x2160">4K · 3840 × 2160</option>
        <option value="1290x2796">Phone · 1290 × 2796</option>
      </select>
      <button id="export" type="submit">Download PNG</button>
      <span role="alert"></span>
    </form>`;
  const css = document.createElement('style');
  css.textContent = `
    #png-options {
      position:fixed; inset:max(14px,4.5vh) 4.5vw auto auto; margin:0;
      width:min(336px,91vw); max-width:none; max-height:90dvh; padding:20px;
      background:#1b1716f5; color:#fff9ed; border:1px solid #fff3; border-radius:20px;
      font:15px "Helvetica Neue",Arial,sans-serif; box-sizing:border-box;
      box-shadow:0 8px 32px #0003;
    }
    #png-options::backdrop { background:#13090116 }
    #png-options form { display:grid; grid-template-columns:1fr auto; align-items:center; gap:15px }
    #png-options button, #png-options select { font:inherit; border:0; cursor:pointer; border-radius:10px; padding:12px }
    #png-options button[type=button] { font-size:24px; padding:0; width:32px; background:none; color:inherit }
    #png-options select { grid-column:1/-1; width:100%; min-width:0; color-scheme:dark; background:#363231; color:inherit }
    #png-options #export { grid-column:1/-1; background:#fff3e0; color:#221c18; font-weight:600 }
    #png-options [role=alert] { grid-column:1/-1; font:inherit; color:#ffcabd }
    #png-options [role=alert]:empty { display:none }`;
  document.head.append(css);
  document.body.append(dialog);
  const size = dialog.querySelector('select');
  const submit = dialog.querySelector('#export');
  const error = dialog.querySelector('[role=alert]');
  if (innerWidth < innerHeight) size.value = '1290x2796';

  trigger.onclick = () => dialog.showModal();
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onkeydown = event => event.stopPropagation();
  dialog.onclick = event => {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  };

  async function download() {
    if (submit.disabled) return;
    const output = document.createElement('canvas');
    const name = filename() + '-' + size.value + '.png';
    [output.width, output.height] = size.value.split('x').map(Number);
    submit.disabled = size.disabled = true;
    submit.textContent = 'Rendering…';
    error.textContent = '';
    try {
      // DOM-based studies return their encoded blob. Canvas studies draw directly.
      const blob = await paint(output) ?? await new Promise(resolve => output.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('PNG encoding failed');
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
      dialog.close();
    } catch (err) {
      console.error(err);
      error.textContent = 'Export failed. Try a smaller resolution.';
      if (!dialog.open) dialog.showModal();
    } finally {
      output.width = 0;
      submit.disabled = size.disabled = false;
      submit.textContent = 'Download PNG';
    }
  }
  dialog.querySelector('form').onsubmit = event => {
    event.preventDefault();
    download();
  };
  return download;
}
