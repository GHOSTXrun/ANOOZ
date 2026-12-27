// Dark is the standard. Runs before the page is drawn, so it never flashes in the wrong colours.
try { if (JSON.parse(localStorage.getItem('whooz-theme')) === 'light') { delete document.documentElement.dataset.theme; document.querySelector('meta[name=theme-color]').content = '#ffffff'; } } catch { }
