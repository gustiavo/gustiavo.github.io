const root = document.documentElement;
const themeButton = document.querySelector('#theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const themeKey = 'gustavo-curriculo-tema';
let preference;

try {
  preference = localStorage.getItem(themeKey);
} catch {
  // A preferência do sistema funciona mesmo sem acesso ao armazenamento.
}

function updateTheme() {
  const dark = preference === 'dark' || (preference !== 'light' && systemTheme.matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', String(dark));
}

themeButton.addEventListener('click', () => {
  preference = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateTheme();
  try {
    localStorage.setItem(themeKey, preference);
  } catch {
    // Mantém a escolha na página quando o armazenamento está bloqueado.
  }
});

systemTheme.addEventListener('change', updateTheme);
updateTheme();

const filters = [...document.querySelectorAll('[data-filter]')];
const categories = [...document.querySelectorAll('[data-category]')];
const filterStatus = document.querySelector('#filter-status');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button === filter));
    }
    for (const card of categories) {
      card.hidden = category !== 'all' && card.dataset.category !== category;
    }
    filterStatus.textContent = category === 'all'
      ? 'Todas as categorias exibidas.'
      : `Categoria exibida: ${filter.textContent}.`;
  });
}

const toast = document.querySelector('#toast');
let toastTimer;

function notify(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.dataset.visible = 'true';
  toastTimer = setTimeout(() => {
    delete toast.dataset.visible;
    toast.textContent = '';
  }, 2400);
}

function copyWithSelection(value) {
  const field = document.createElement('textarea');
  const focused = document.activeElement;
  field.value = value;
  field.readOnly = true;
  field.className = 'sr-only';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    focused?.focus({ preventScroll: true });
  }
}

for (const button of document.querySelectorAll('[data-copy]')) {
  button.addEventListener('click', async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      try {
        if (!copyWithSelection(value)) throw new Error('Cópia indisponível');
      } catch {
        notify('Não foi possível copiar o contato.');
        return;
      }
    }
    notify('Copiado!');
  });
}

document.querySelector('#print').addEventListener('click', () => window.print());
document.addEventListener('DOMContentLoaded', () => window.lucide?.createIcons());
