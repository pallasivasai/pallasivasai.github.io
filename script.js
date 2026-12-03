// Typed.js animation
var typed = new Typed('.animate', {
    strings: [
        "a SQL Developer",
        "a Database Developer",
        "a SQL & Database Engineer",
        "a Database-Focused Developer",
    ],
    typeSpeed: 50,
    backDelay: 900,
    backSpeed: 50,
    loop: true
});

// Loader - Shows for 500ms then fades out and removes from DOM
$(window).on('load', function() { 
    setTimeout(function() {
        $('.loader-wrapper').fadeOut('fast', function() {
            $(this).remove(); // Completely remove loader from DOM
        });
        $('body').css({'overflow': 'visible'}); // Ensure body is scrollable
    }, 500); // Wait 500ms before hiding (reduced from 1000ms)
});

// Mobile Navigation Toggle
function myFunction() {
    var x = document.getElementById("myTopnav");
    var y = document.getElementById("myDIV");    
    if (x.className === "nav-bar" && y.className === "fa fa-bars") {
        x.className += " responsive";
        y.className = "fa fa-times";
        y.style.fontSize = "30px";
    } else {
        x.className = "nav-bar";
        y.className = "fa fa-bars";
        y.style.fontSize = "24px";
    }
}

// Smooth Scrolling for Navigation Links
$(document).ready(function(){
    $(".nav-items").on('click', function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            var hash = this.hash;
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70
            }, 800, function(){
                window.location.hash = hash;
            });
            
            // Close mobile menu after clicking
            var x = document.getElementById("myTopnav");
            if (x.className.includes("responsive")) {
                x.className = "nav-bar";
                var y = document.getElementById("myDIV");
                y.className = "fa fa-bars";
                y.style.fontSize = "24px";
            }
        }
    });
});


// === SAI SQL LENS: live mouse detection, spotlight and 3D card response ===
(function () {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    const targets = [
        '#projects .project-card', '.expertise-item', '.contact-action',
        '.screenshot-card', '#resume .card', '.database-node'
    ].join(',');

    let rafPending = false;
    let latestEvent = null;

    function updatePointer(event) {
        latestEvent = event;
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
            rafPending = false;
            if (!latestEvent) return;
            const x = latestEvent.clientX;
            const y = latestEvent.clientY;
            document.documentElement.style.setProperty('--pointer-x', x + 'px');
            document.documentElement.style.setProperty('--pointer-y', y + 'px');

            const el = document.elementFromPoint(x, y);
            const card = el && el.closest(targets);
            document.querySelectorAll('.pointer-active').forEach(node => {
                if (node !== card) {
                    node.classList.remove('pointer-active');
                    node.style.removeProperty('--card-pointer-x');
                    node.style.removeProperty('--card-pointer-y');
                    node.style.removeProperty('--pointer-rotate-x');
                    node.style.removeProperty('--pointer-rotate-y');
                    node.style.removeProperty('transform');
                }
            });
            if (!card) return;

            const rect = card.getBoundingClientRect();
            const px = (x - rect.left) / rect.width;
            const py = (y - rect.top) / rect.height;
            card.classList.add('pointer-active');
            card.style.setProperty('--card-pointer-x', (px * 100) + '%');
            card.style.setProperty('--card-pointer-y', (py * 100) + '%');

            if (card.matches('#projects .project-card, .screenshot-card, #resume .card')) {
                const rotateY = (px - .5) * 7;
                const rotateX = (.5 - py) * 7;
                card.style.transform = 'perspective(1000px) translateY(-7px) rotateX(' +
                    rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
            }
        });
    }

    document.addEventListener('pointermove', updatePointer, { passive: true });
    document.addEventListener('pointerleave', () => {
        document.querySelectorAll('.pointer-active').forEach(node => {
            node.classList.remove('pointer-active');
            node.style.removeProperty('--card-pointer-x');
            node.style.removeProperty('--card-pointer-y');
            node.style.removeProperty('transform');
        });
    });
})();
