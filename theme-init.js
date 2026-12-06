(() => {
    const themes = ['github', 'nord', 'dracula', 'gruvbox'];
    try {
        const theme = localStorage.getItem('theme');
        const mode = localStorage.getItem('mode');
        document.documentElement.dataset.theme = themes.includes(theme) ? theme : 'github';
        document.documentElement.dataset.mode = mode === 'dark' ? 'dark' : 'light';
    } catch { /* Keep defaults if storage is unavailable. */ }
})();
