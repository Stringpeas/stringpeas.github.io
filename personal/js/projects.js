const portfolioRoot = new URL('../', window.location.href);

function createProjectImage(source, alt) {
    const image = document.createElement('img');
    image.src = new URL(source, portfolioRoot).href;
    image.alt = alt;
    image.loading = 'lazy';
    return image;
}

function fillProjectTags(container, tags) {
    container.replaceChildren(...tags.map(tag => {
        const chip = document.createElement('span');
        chip.className = 'hero-tag';
        chip.textContent = tag.name;
        return chip;
    }));
    container.hidden = tags.length === 0;
}

function projectMetadata(project) {
    return [project.company, project.year, project.status].filter(Boolean).join(' · ');
}

function renderPersonalProjects(list) {
    const template = document.getElementById('project-card-template');
    for (const project of PROJECTS) {
        const content = template.content.cloneNode(true);
        const externalLink = project.writeup ? null : project.links?.[0];
        const destination = project.writeup ? `${project.id}.html` : externalLink?.url;
        const card = document.createElement(destination ? 'a' : 'article');
        card.className = 'project-card';

        const title = content.querySelector('.project-name');
        title.id = `project-title-${project.id}`;
        title.textContent = project.title;
        const cover = createProjectImage(project.thumbnail, '');
        if (project.framedThumbnail) cover.classList.add('project-image-framed');
        content.querySelector('.project-cover').append(cover);
        content.querySelector('.project-meta').textContent = projectMetadata(project);
        content.querySelector('.project-description').textContent = project.description;
        fillProjectTags(content.querySelector('.project-card-tags'), project.tags);

        if (destination) {
            card.href = destination;
            card.setAttribute('aria-labelledby', title.id);
        }
        if (externalLink) {
            if (destination && externalLink.target) {
                card.target = externalLink.target;
                card.rel = 'noopener';
            }
            const action = document.createElement('span');
            action.className = 'project-button project-card-action';
            action.id = `project-action-${project.id}`;
            action.textContent = externalLink.text;
            content.querySelector('.project-card-copy').append(action);
            if (destination) {
                card.setAttribute('aria-labelledby', `${title.id} ${action.id}`);
            } else {
                action.setAttribute('role', 'link');
                action.setAttribute('aria-disabled', 'true');
            }
        }
        card.append(content);
        list.append(card);
    }
}

async function renderPersonalProject(detail) {
    const project = PROJECTS.find(entry => entry.id === detail.dataset.projectDetail);
    if (!project?.writeup) throw new Error('Project write-up not found.');

    const [response, writeup] = await Promise.all([
        fetch('project-layout.html'),
        loadProjectWriteup(project.writeup)
    ]);
    if (!response.ok) throw new Error('Project details could not be loaded.');
    detail.innerHTML = await response.text();
    document.title = `[ ${project.title.toUpperCase()} ]`;
    detail.querySelector('[data-project-title]').textContent = project.title;
    detail.querySelector('[data-project-meta]').textContent = [projectMetadata(project), ...(project.context || [])].filter(Boolean).join(' · ');
    fillProjectTags(detail.querySelector('[data-project-tags]'), project.tags);

    const links = detail.querySelector('[data-project-links]');
    for (const link of project.links || []) {
        const action = document.createElement(link.url ? 'a' : 'span');
        action.className = 'project-button';
        action.textContent = link.text;
        if (link.url) {
            action.href = new URL(link.url, portfolioRoot).href;
            if (link.target) {
                action.target = link.target;
                action.rel = 'noopener';
            }
        } else {
            action.setAttribute('role', 'link');
            action.setAttribute('aria-disabled', 'true');
        }
        links.insertBefore(action, links.lastElementChild);
    }

    addProjectTicker(writeup, project);
    formatProjectGalleries(writeup);
    const article = detail.querySelector('.project-markdown');
    if (!writeup.querySelector('#overview')) article.id = 'overview';
    article.append(writeup);
    initCarousels(article);
    refreshReducedMotion();
}

const personalProjects = document.querySelector('[data-project-list]');
if (personalProjects) renderPersonalProjects(personalProjects);

const personalProjectDetail = document.querySelector('[data-project-detail]');
if (personalProjectDetail) {
    renderPersonalProject(personalProjectDetail).catch(error => {
        personalProjectDetail.textContent = error.message;
    });
}
