const projectWriteupRoot = new URL('.', document.currentScript.src);

async function loadProjectWriteup(path) {
    const response = await fetch(new URL(path, projectWriteupRoot), { cache: 'no-cache' });
    if (!response.ok) throw new Error('Project write-up could not be loaded.');

    // Write-ups are authored in this repository. Resolve their links against the file, not the current page.
    const template = document.createElement('template');
    template.innerHTML = marked.parse(await response.text());
    for (const media of template.content.querySelectorAll('[src]')) {
        media.setAttribute('src', new URL(media.getAttribute('src'), response.url).href);
        if (media.matches('img')) media.loading = 'lazy';
    }
    for (const link of template.content.querySelectorAll('a[href]:not([href^="#"])')) {
        link.setAttribute('href', new URL(link.getAttribute('href'), response.url).href);
    }
    return template.content;
}

function addProjectTicker(writeup, project) {
    if (!project.ticker?.length) return;

    const ticker = document.createElement('div');
    ticker.className = 'project-ticker';
    ticker.setAttribute('aria-hidden', 'true');

    const track = document.createElement('div');
    track.className = 'project-ticker-track rm-pause';

    const items = document.createElement('div');
    items.className = 'project-ticker-items';
    for (const label of project.ticker) {
        const item = document.createElement('span');
        item.textContent = label;
        items.append(item);
    }

    track.append(items, items.cloneNode(true));
    ticker.append(track);
    const credits = writeup.querySelector('#credits');
    if (credits) credits.before(ticker);
    else writeup.append(ticker);
}
