document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.carousel-track');
    if (!track) return; // Stop if there's no carousel on the page

    async function loadProjects() {
        try {
            const response = await fetch('/api/projects');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const projects = await response.json();

            if (projects.length === 0) {
                track.innerHTML = `<p class="text-center text-accent w-full">No projects found. Please add some to the database!</p>`;
                return;
            }

            track.innerHTML = ''; // Clear any placeholder HTML

            projects.forEach(project => {
                const slide = document.createElement('div');
                slide.className = 'carousel-slide';
                slide.innerHTML = `
                    <div class="bg-navy-light p-4 rounded-lg shadow-lg border border-navy-light/50 h-full flex flex-col">
                        <div class="video-container">
                            <iframe src="https://www.youtube.com/embed/${project.youtubeId}" title="${project.title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                        </div>
                        <h3 class="font-bold text-xl mt-4 text-accent">${project.title}</h3>
                        <p class="text-slate mt-1">Client: ${project.client}</p>
                    </div>
                `;
                track.appendChild(slide);
            });

            initializeCarousel();
        } catch (error) {
            console.error('Failed to load projects:', error);
            track.innerHTML = `<p class="text-center text-accent w-full">Failed to load projects. Is the server running?</p>`;
        }
    }

    function initializeCarousel() {
        const slides = Array.from(track.children);
        if (slides.length === 0) return;

        const nextButton = document.getElementById('nextBtn');
        const prevButton = document.getElementById('prevBtn');
        let slideWidth = slides[0].getBoundingClientRect().width;
        let currentIndex = 0;

        const moveToSlide = () => {
            // Ensure index is within bounds
            const visibleSlides = Math.floor(track.parentElement.clientWidth / slideWidth);
            if(currentIndex > slides.length - visibleSlides) {
                currentIndex = slides.length - visibleSlides;
            }
            if (currentIndex < 0) {
                currentIndex = 0;
            }
            track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
            prevButton.disabled = currentIndex === 0;
            nextButton.disabled = currentIndex >= slides.length - visibleSlides;
        };

        nextButton.addEventListener('click', () => {
            currentIndex++;
            moveToSlide();
        });

        prevButton.addEventListener('click', () => {
            currentIndex--;
            moveToSlide();
        });

        window.addEventListener('resize', () => {
            slideWidth = slides[0].getBoundingClientRect().width;
            moveToSlide();
        });

        moveToSlide(); // Initial call to set position and button states
    }

    loadProjects(); // Start the process!
});