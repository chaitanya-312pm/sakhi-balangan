// confirmation before destructive/important actions
document.addEventListener('submit', function (e) {
  const f = e.target, msg = f.dataset.confirm;
  if (msg && !confirm(msg)) { e.preventDefault(); return; }
  if (f.hasAttribute('data-loading')) {           // loading state + double-submit protection
    const b = f.querySelector('button:not([type=button])');
    if (b) setTimeout(() => { b.disabled = true; b.innerHTML = '<span class="spinner-border spinner-border-sm"></span> Please wait...'; }, 0);
  }
});
// "all present / all absent" helpers on the attendance page
document.querySelectorAll('[data-mark]').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('input[type=radio][value=' + b.dataset.mark + ']').forEach(r => r.checked = true);
}));
