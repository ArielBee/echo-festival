document.addEventListener('DOMContentLoaded', function() {
    var menuToggle = document.querySelector('.menu-toggle');
    var mobileMenu = document.querySelector('.mobile-menu');
    
    menuToggle.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        var clickedElement = event.target;
        var isOutsideMenu = !mobileMenu.contains(clickedElement);
        var isOutsideToggle = !menuToggle.contains(clickedElement);
        
        if (isOutsideMenu && isOutsideToggle) {
            mobileMenu.classList.remove('active');
        }
    });
});