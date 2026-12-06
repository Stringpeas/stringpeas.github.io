function applyDataBindings(container) {
    container.querySelectorAll('[data-bind]').forEach(el => {
        const key = el.getAttribute('data-bind');
        if (SITE_DATA[key] !== undefined) {
            el.textContent = SITE_DATA[key];
        }
    });

    container.querySelectorAll('[data-bind-href]').forEach(el => {
        const key = el.getAttribute('data-bind-href');
        if (SITE_DATA[key] !== undefined) {
            if (key === 'email') {
                el.href = `mailto:${SITE_DATA[key]}`;
            } else {
                el.href = SITE_DATA[key];
            }
        }
    });
}

const templateCache = {};
document.addEventListener("DOMContentLoaded", async () => {
    await Promise.all([loadComponent("header-placeholder", "components/header.html"), loadComponent("footer-placeholder", "components/footer.html")]);
    initGlobalTagCloud();
    initCurrentYear();
    initThemeToggle();
    initNameHover();
    initPersonalSiteRainbow();
    window.addEventListener("hashchange", handleRouting);
    handleRouting();
});
async function loadComponent(elementId, path) {
    try {
        if (!templateCache[path]) {
            const response = await fetch(path);
            if (!response.ok) throw new Error(`Failed to load ${path}`);
            templateCache[path] = await response.text();
        }
        const container = document.getElementById(elementId);
        container.innerHTML = templateCache[path];
        applyDataBindings(container);
    } catch (error) {
        console.error(error);
    }
}

async function handleRouting() {
    if (location.hash === "#cv") history.replaceState(history.state, "", "#resume");
    const hash = location.hash.slice(1) || "home";
    const container = document.getElementById("content-placeholder");
    const projectDetail = hash.startsWith("project/");
    const projectList = hash === "projects" || hash.startsWith("projects/");
    const activePage = projectDetail || projectList || hash.startsWith("tag/") ? "projects" : hash;
    updateActiveNavLink(activePage);
    try {
        if (projectDetail) {
            const project = PROJECTS.find(p => p.id === hash.slice(8));
            if (!project) throw new Error("Project not found.");
            if (!project.writeup) {
                location.replace(`#projects/${project.id}`);
                return;
            }
            const writeup = await loadProjectWriteup(project.writeup);
            if (location.hash !== `#${hash}`) return;
            renderProjectPost(project, container, writeup);
            window.scrollTo(0, 0);
        } else if (projectList) {
            await renderPage("projects", container, hash.startsWith("projects/") ? hash.slice(9) : null);
        } else if (hash.startsWith("tag/")) {
            renderTagPage(hash, container);
        } else if (hash === "home" || hash === "resume") {
            await renderPage(hash, container);
            if (hash === "resume") window.scrollTo(0, 0);
        } else {
            throw new Error("Page not found.");
        }
    } catch (error) {
        if ((location.hash.slice(1) || "home") === hash) container.textContent = error.message;
    }
}
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[ch]));
}
function getTagHtml(tag) {
    return `<a href="#tag/${encodeURIComponent(tag.id)}" class="skill-tag" onclick="event.stopPropagation()">${escapeHtml(tag.name)}</a>`;
}
function renderTagPage(hash, container) {
    const tagId = decodeURIComponent(hash.slice(4));
    const tag = Object.values(TAGS).find(t => t.id === tagId);
    const matchingProjects = PROJECTS.filter(p => (p.tags || []).some(t => t.id === tagId));
    container.innerHTML = `
        <button type="button" class="button back-button" onclick="window.history.back()">&lt; Back</button>
        <h2>Filtered by Tag: <span class="tag-page-name">${escapeHtml(tag ? tag.name : tagId)}</span></h2>
        ${matchingProjects.length ? `<div class="card-grid card-grid-2 tag-results">${matchingProjects.map(p => `
            <a href="#projects/${encodeURIComponent(p.id)}" class="card project-card">
                <div class="card-image-wrapper">${getProjectThumbnailHtml(p)}</div>
                <h3 class="card-title">${escapeHtml(p.title)}</h3>
            </a>`).join('')}</div>` : '<p>No projects found for this tag.</p>'}
    `;
    applyDataBindings(container);
}
function initGlobalTagCloud() {
    const cloud = document.getElementById('global-tag-cloud');
    if (!cloud) return;
    const usedTagIds = new Set(PROJECTS.flatMap(project => (project.tags || []).map(tag => tag.id)));
    cloud.innerHTML = FOOTER_TOPICS.filter(tag => usedTagIds.has(tag.id)).map(getTagHtml).join('');
}
function renderHomeContent(container) {
    const projectsGrid = container.querySelector('#home-projects-grid');
    if (projectsGrid) {
        const featuredProjects = PROJECTS.filter(p => p.classes.includes('tech-featured')).slice(0, 6);
        projectsGrid.innerHTML = featuredProjects.map(p => `
            <a href="#projects/${p.id}" class="card project-card ${p.classes}">
                <div class="card-image-wrapper">
                    ${getProjectThumbnailHtml(p)}
                </div>
                <h3 class="card-title">${p.title}</h3>
            </a>
        `).join('');
    }

}
function renderProjectsContent(container) {
    const listContainer = container.querySelector('#projects-list-container');
    if (!listContainer) return;

    listContainer.innerHTML = PROJECTS.map(p => {
        let titleHtml = p.title;
        if (p.company) titleHtml += ` <span class="company-badge">${p.companyUrl ? `<a href="${p.companyUrl}" target="_blank" title="Visit Website">${p.company}</a>` : p.company}</span>`;
        if (p.status) titleHtml += ` <span class="status-badge active">${p.status}</span>`;
        titleHtml += `<span class="project-year">${p.year}</span>`;

        const links = [...(p.links || [])];
        if (p.writeup) links.push({ icon: 'bi-book-fill', text: 'Read Details', url: `#project/${p.id}` });
        const preview = p.media.length ? p.media : [{ type: 'image', src: p.thumbnail, alt: '' }];
        const mediaHtml = getProjectMediaHtml(p, preview);
        const linkedMedia = p.writeup ? `<a href="#project/${p.id}" class="project-media-link">${mediaHtml}</a>` : mediaHtml;
        return `
            <section id="${p.id}" class="project project-summary ${p.classes}" data-year="${escapeHtml(p.year || '')}">
                ${linkedMedia}
                <h2>${titleHtml}</h2>
                ${getProjectLinksHtml(links)}
                ${getProjectTagsHtml(p)}
                <p class="project-summary-lead">${escapeHtml(p.description)}</p>
                ${getProjectHighlightsHtml(p)}
            </section>`;
    }).join('');
}
function getProjectThumbnailHtml(project) {
    const frame = project.framedThumbnail ? ' class="project-image-framed"' : '';
    return `<img src="${escapeHtml(project.thumbnail)}" alt="${escapeHtml(project.title)}"${frame}>`;
}

function getProjectMediaHtml(project, items = project.media) {
    const slides = items.map(media => {
        const source = escapeHtml(media.src);
        if (media.type === 'video') return `<video controls muted playsinline preload="metadata" src="${source}"></video>`;
        const frame = project.framedThumbnail && media.src === project.thumbnail ? ' class="project-image-framed"' : '';
        return `<img src="${source}" alt="${escapeHtml(media.alt ?? project.title)}" loading="lazy"${frame}>`;
    });
    return getCarouselHtml(slides);
}

function getProjectLinksHtml(links = []) {
    if (!links.length) return '';
    return `<div class="project-links">${links.map(link => {
        const label = `<i class="bi ${link.icon}" aria-hidden="true"></i> ${escapeHtml(link.text)}`;
        if (!link.url) return `<span class="project-link" role="link" aria-disabled="true">${label}</span>`;
        const target = link.target ? ` target="${link.target}" rel="noopener"` : '';
        return `<a href="${escapeHtml(link.url)}"${target} class="project-link">${label}</a>`;
    }).join('')}</div>`;
}

function getProjectTagsHtml(project) {
    return project.tags.length ? `<div class="skill-tags project-tags">${project.tags.map(getTagHtml).join('')}</div>` : '';
}

function getProjectHighlightsHtml(project) {
    return `<ul>${project.bullets.map(bullet => `<li>${marked.parseInline(bullet)}</li>`).join('')}</ul>`;
}

function renderProjectPost(project, container, writeup) {
    const metadata = [project.company, project.year, project.status, ...(project.context || [])].filter(Boolean).join(' · ');
    container.innerHTML = `
        <a href="#projects" class="button back-button">&lt; Back to Projects</a>
        <article class="project-detail">
            <h1>${escapeHtml(project.title)}</h1>
            <p class="text-muted">${escapeHtml(metadata)}</p>
            ${getProjectLinksHtml(project.links)}
            ${getProjectTagsHtml(project)}
        </article>
    `;
    addProjectTicker(writeup, project);
    formatProjectGalleries(writeup);
    container.querySelector('.project-detail').append(writeup);
    initCarousels();
}
async function renderPage(hash, container, targetId = null) {
    const path = `pages/${hash}.html`;
    if (!templateCache[path]) {
        const response = await fetch(path, { cache: 'reload' });
        if (!response.ok) throw new Error("Page not found.");
        templateCache[path] = await response.text();
    }
    
    container.innerHTML = templateCache[path];

    if (hash === "home" || hash === "home/") {
        renderHomeContent(container);
    }

    if (hash === "projects") {
        renderProjectsContent(container);
        initCarousels();
    }

    applyDataBindings(container);
    initFiltering(container, hash);

    if (targetId) {
        setTimeout(() => {
            const el = document.getElementById(targetId);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    }
}

// --- UI Initializers ---
function initPersonalSiteRainbow() {
    const link = document.getElementById('personal-site-link');
    if (!link) return;

    const letters = Array.from(link.textContent, (character, index) => {
        if (character === ' ') return character;
        const letter = document.createElement('span');
        letter.textContent = character;
        letter.style.setProperty('--personal-rainbow-index', index);
        return letter;
    });
    link.replaceChildren(...letters);
}

function initNameHover() {
    const nameLink = document.querySelector('.name-logo');
    const hoverText = nameLink?.querySelector('.name-pronounce');
    if (!hoverText) return;

    const titles = [
        'Game Developer',
        'Bug Hunter',
        'Memory Leak Survivor',
        'Rubber Duck Consultant',
        'Senior Junior Developer',
        'Code Whisperer',
        'ERROR : 404',
        'Loading...',
        'Semicolon Enthusiast',
        'Full-Time Debugger',
        'Part-Time Wizard',
        'Still Loading...',
        "It's a Feature not a Bug",
        'Works in Theory',
        'Hello, World!',
        '// TODO: Add Title'
    ];
    let nextTitle = 0;
    nameLink.addEventListener('mouseenter', () => {
        hoverText.textContent = `< ${titles[nextTitle]} >`;
        nextTitle = (nextTitle + 1) % titles.length;
    });
}

function updateActiveNavLink(currentHash) {
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        const linkHash = link.getAttribute('href').substring(1);
        if (currentHash === linkHash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}
function initCurrentYear() {
    const yearElement = document.getElementById("current-year");
    if (yearElement) yearElement.textContent = new Date().getFullYear().toString();
}
function overlapsProjectYears(projectYear, filterStart, filterEnd) {
    const [start, end = start] = (projectYear?.match(/\d{4}/g) || []).map(Number);
    const lastYear = /\bpresent\b/i.test(projectYear) ? Infinity : end;
    return start <= filterEnd && lastYear >= filterStart;
}

function initFiltering(container = document, hash = "") {
    const filterBtns = container.querySelectorAll('.filter-btn[data-tech], .filter-btn[data-years]');

    if (filterBtns.length === 0) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const selectedTech = btn.getAttribute('data-tech');
            const selectedYears = btn.dataset.years?.split('-').map(Number);

            const filterableItems = container.querySelectorAll('.project, .project-card');
            filterableItems.forEach(item => {
                const matchesFilter = selectedYears
                    ? overlapsProjectYears(item.dataset.year, ...selectedYears)
                    : selectedTech === 'all' || item.classList.contains(selectedTech);
                if (matchesFilter) {
                    item.style.display = '';
                    item.style.animation = 'none';
                    item.offsetHeight; // Trigger reflow to restart animation
                    item.style.animation = 'fadeIn 0.4s ease forwards';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}
function initThemeToggle() {
    const modeBtn = document.getElementById("mode-toggle");
    const themeBtn = document.getElementById("theme-selector-btn");

    if (!modeBtn || !themeBtn) return;

    const sunIcon = `<i class="bi bi-sun-fill mode-icon" ></i>`;
    const moonIcon = `<i class="bi bi-moon-fill mode-icon" ></i>`;

    const themes = ['github', 'nord', 'dracula', 'gruvbox'];
    let currentMode = document.documentElement.dataset.mode;
    let currentTheme = document.documentElement.dataset.theme;

    const updateUI = () => {
        document.documentElement.setAttribute("data-mode", currentMode);
        document.documentElement.setAttribute("data-theme", currentTheme);
        modeBtn.innerHTML = currentMode === "light" ? `${moonIcon} dark mode` : `${sunIcon} light mode`;
        themeBtn.innerHTML = `theme: <span class="theme-name">${currentTheme}</span>`;
    };
    updateUI();

    modeBtn.addEventListener("click", () => {
        currentMode = currentMode === "light" ? "dark" : "light";
        try { localStorage.setItem("mode", currentMode); } catch {}
        updateUI();
    });

    themeBtn.addEventListener("click", () => {
        const currentIndex = themes.indexOf(currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        currentTheme = themes[nextIndex];
        try { localStorage.setItem("theme", currentTheme); } catch {}
        updateUI();
    });
}