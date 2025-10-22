document.addEventListener('DOMContentLoaded', function() {
    const items = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    let currentIndex = 0;
    const totalSlides = items.length;
    let intervalId;

    function getPrevIndex() {
        return (currentIndex - 1 + totalSlides) % totalSlides;
    }

    function getNextIndex() {
        return (currentIndex + 1) % totalSlides;
    }

    function updateClasses() {
        items.forEach(item => {
            item.classList.remove('prev', 'active', 'next');
        });

        const prevIndex = getPrevIndex();
        const nextIndex = getNextIndex();

        items[currentIndex].classList.add('active');
        items[prevIndex].classList.add('prev');
        items[nextIndex].classList.add('next');
    }

    function goToSlide(index) {
        currentIndex = index;
        updateClasses();
        updateDots();
    }

    function updateDots() {
        dots.forEach(dot => dot.classList.remove('active'));
        dots[currentIndex].classList.add('active');
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = parseInt(dot.getAttribute('data-index'), 10);
            goToSlide(index);
            resetInterval();
        });
    });

    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            if (item.classList.contains('prev')) {
                goToSlide(getPrevIndex());
                resetInterval();
            } else if (item.classList.contains('next')) {
                goToSlide(getNextIndex());
                resetInterval();
            }
        });
    });

    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        goToSlide(currentIndex);
    }

    function startAutoSlide() {
        intervalId = setInterval(nextSlide, 5000);
    }

    function resetInterval() {
        clearInterval(intervalId);
        startAutoSlide();
    }

    goToSlide(0);
    startAutoSlide();
});// JavaScript Document