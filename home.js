// This is the code for: public/home.js

document.addEventListener('DOMContentLoaded', () => {
    const scrollContainer = document.querySelector('#horizontal-scroll-container');
    
    // Only run this script if we are on the homepage
    if (scrollContainer) {
        // Set the body height to match the scrollable width of the container
        // This creates a vertical scrollbar whose length matches our horizontal content
        document.body.style.height = `${scrollContainer.scrollWidth}px`;

        window.addEventListener('scroll', () => {
            // As the user scrolls vertically, we translate the container horizontally
            scrollContainer.style.transform = `translateX(-${window.scrollY}px)`;
        });
    }
});