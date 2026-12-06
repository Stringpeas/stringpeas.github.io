function getCarouselHtml(slides) {
    if (slides.length < 2) return slides.join('');
    return `
        <div class="carousel-wrapper">
            <div class="carousel"><div class="carousel-slides">${slides.join('')}</div></div>
            <div class="carousel-arrows">
                <button type="button" class="arrow left" aria-label="Previous slide">&#10094;</button>
                <button type="button" class="arrow right" aria-label="Next slide">&#10095;</button>
            </div>
        </div>`;
}

function formatProjectGalleries(writeup) {
    for (const gallery of writeup.querySelectorAll('.project-writeup-gallery')) {
        const slides = Array.from(gallery.querySelectorAll('img, video'), media => media.outerHTML);
        if (slides.length) gallery.innerHTML = getCarouselHtml(slides);
    }
}

function initCarousels(root = document) {
    for (const wrapper of root.querySelectorAll('.carousel-wrapper')) {
        const track = wrapper.querySelector('.carousel-slides');
        const slides = track.children;
        let currentIndex = 0;

        const move = offset => {
            const previousSlide = slides[currentIndex];
            if (previousSlide.matches('video')) previousSlide.pause();
            currentIndex = (currentIndex + offset + slides.length) % slides.length;
            track.style.transform = `translateX(-${currentIndex * 100}%)`;
        };

        wrapper.querySelector('.arrow.left').addEventListener('click', () => move(-1));
        wrapper.querySelector('.arrow.right').addEventListener('click', () => move(1));
    }
}
