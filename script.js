document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dotsContainer = document.querySelector('.dots-container');

    // You can change this number to have more or fewer slices!
    const SLICE_COUNT = 8; 

    let currentIndex = 0;
    let isAnimating = false;
    const totalSlides = slides.length;

    // --- Initialization ---
    function init() {
        createSlices();
        createDots();
        activateSlide(0);
        
        // Automatic sliding
        setInterval(() => {
            if (!isAnimating) {
                changeSlide('next');
            }
        }, 5000); // Change slides every 5 seconds
    }

    // Function to create the vertical slices for each slide
    function createSlices() {
        slides.forEach(slide => {
            const bgUrl = slide.dataset.bg;
            for (let i = 0; i < SLICE_COUNT; i++) {
                const slice = document.createElement('div');
                slice.classList.add('slice');
                slice.style.width = `${100 / SLICE_COUNT}%`;
                slice.style.left = `${i * (100 / SLICE_COUNT)}%`;
                slice.style.backgroundImage = `url(${bgUrl})`;
                
                // This positions the background image correctly for each slice
                slice.style.backgroundPosition = `${i * (100 / (SLICE_COUNT - 1))}% 50%`;
                
                // This creates the staggered animation effect
                slice.style.transitionDelay = `${i * 0.05}s`;

                slide.prepend(slice); // Prepend to be behind slide-content
            }
        });
    }

    // Function to create pagination dots
    function createDots() {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            dot.dataset.index = i;
            dotsContainer.appendChild(dot);
        }
    }

    // Function to set the current slide and dot to active
    function activateSlide(index) {
        slides.forEach(s => s.classList.remove('active', 'exit'));
        slides[index].classList.add('active');

        document.querySelectorAll('.dot').forEach(dot => {
            dot.classList.remove('active');
            if (parseInt(dot.dataset.index) === index) {
                dot.classList.add('active');
            }
        });
    }

    // Main function to handle the slide transition
    function changeSlide(direction, index = null) {
        if (isAnimating) return; // Prevent multiple clicks during animation
        isAnimating = true;

        const oldIndex = currentIndex;
        
        if (index !== null) {
            currentIndex = index;
        } else if (direction === 'next') {
            currentIndex = (currentIndex + 1) % totalSlides;
        } else {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        }

        if (oldIndex === currentIndex) {
            isAnimating = false;
            return;
        }
        
        const oldSlide = slides[oldIndex];
        const newSlide = slides[currentIndex];

        // Animate out the old slide and bring in the new one
        newSlide.classList.add('active');
        oldSlide.classList.add('exit');

        // After the animation is done, clean up the classes
        setTimeout(() => {
            oldSlide.classList.remove('active', 'exit');
            isAnimating = false;
        }, 1000); // Should be slightly longer than animation duration + delays

        // Update the active dot
        document.querySelectorAll('.dot').forEach(dot => {
             dot.classList.remove('active');
             if (parseInt(dot.dataset.index) === currentIndex) {
                 dot.classList.add('active');
             }
        });
    }

    // --- Event Listeners ---
    nextBtn.addEventListener('click', () => changeSlide('next'));
    prevBtn.addEventListener('click', () => changeSlide('prev'));
    dotsContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('dot')) {
            changeSlide(null, parseInt(e.target.dataset.index));
        }
    });

    // Start everything
    init();
});