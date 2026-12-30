(() => {
    const btn = document.getElementById('theme-toggle');
    // if not... auto return
    if (!btn)
        return;

    const root = document.documentElement;

    const syncButton = () =>{
        const isDark = root.getAttribute('data-theme') === 'dark';
        btn.setAttribute('aria-pressed', String(isDark));
        btn.textContent = isDark? 'Light Mode' : 'Dark Mode';
    };

    syncButton();

    btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        syncButton();
    });
})();