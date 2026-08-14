export const toastBox = (() => {
  const existing = document.getElementById('toastBox');
  if (existing) return existing;

  const container = document.createElement('div');
  container.id = 'toastBox';
  document.body.appendChild(container);
  return container;
})();

function crearToast(tipo, mensaje, duracion = 4000) {
  const toast = document.createElement('div');
  toast.className = `toast toast--${tipo}`;

  const iconos = {
    success: '<path d="M20 6L9 17l-5-5"/>',
    error: '<circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/>',
    warning: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>'
  };

  toast.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${iconos[tipo] || iconos.info}</svg>
    <span class="toast__text">${mensaje}</span>
    <button type="button" class="toast__cerrar" aria-label="Cerrar toast">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
    </button>
    <div class="toast__barra" style="animation-duration:${duracion}ms"></div>
  `;

  const cerrar = () => {
    if (!toast.isConnected) return;
    toast.classList.add('saliendo');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
  };

  toast.querySelector('.toast__cerrar').addEventListener('click', cerrar);
  toastBox.appendChild(toast);
  setTimeout(cerrar, duracion);

  return toast;
}

export function showToastexit(mensaje, duracion = 4000) {
  return crearToast('success', mensaje, duracion);
}

export function showToastError(mensaje, duracion = 4000) {
  return crearToast('error', mensaje, duracion);
}

export function showToastWarning(mensaje, duracion = 4000) {
  return crearToast('warning', mensaje, duracion);
}

export function showToastInfo(mensaje, duracion = 4000) {
  return crearToast('info', mensaje, duracion);
}

export function showToast(mensaje, duracion = 4000) {
  return showToastexit(mensaje, duracion);
}