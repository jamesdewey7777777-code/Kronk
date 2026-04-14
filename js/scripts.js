/*!
* Start Bootstrap - Clean Blog v6.0.9 (https://startbootstrap.com/theme/clean-blog)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-clean-blog/blob/master/LICENSE)
*/
window.addEventListener('DOMContentLoaded', () => {
    let scrollPos = 0;
    const mainNav = document.getElementById('mainNav');
    const headerHeight = mainNav.clientHeight;
    window.addEventListener('scroll', function() {
        const currentTop = document.body.getBoundingClientRect().top * -1;
        if ( currentTop < scrollPos) {
            // Scrolling Up
            if (currentTop > 0 && mainNav.classList.contains('is-fixed')) {
                mainNav.classList.add('is-visible');
            } else {
                console.log(123);
                mainNav.classList.remove('is-visible', 'is-fixed');
            }
        } else {
            // Scrolling Down
            mainNav.classList.remove(['is-visible']);
            if (currentTop > headerHeight && !mainNav.classList.contains('is-fixed')) {
                mainNav.classList.add('is-fixed');
            }
        }
        scrollPos = currentTop;
    });

    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const messageDiv = document.getElementById('customMessage') || createMessageDiv();
            if (name === 'Grace') {
                messageDiv.textContent = 'you earned a rootbeer, email jdewey7!';
                messageDiv.className = 'text-center mb-3 text-success fw-bolder';
            } else {
                messageDiv.textContent = 'you are not the one';
                messageDiv.className = 'text-center mb-3 text-danger fw-bolder';
            }
            messageDiv.style.display = 'block';
            // Hide the form
            this.style.display = 'none';
        });
    }
});

function createMessageDiv() {
    const div = document.createElement('div');
    div.id = 'customMessage';
    div.style.display = 'none';
    document.querySelector('.my-5').appendChild(div);
    return div;
}
