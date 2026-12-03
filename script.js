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

// === SAI MAGNETIC FLUID CURSOR ===
(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) return;

  const aura = document.createElement('span');
  const dot = document.createElement('span');
  aura.className = 'fluid-cursor-aura';
  dot.className = 'fluid-cursor';
  aura.setAttribute('aria-hidden', 'true');
  dot.setAttribute('aria-hidden', 'true');
  document.body.append(aura, dot);
  document.body.classList.add('has-fluid-cursor');

  let x = -100, y = -100, auraX = x, auraY = y, raf = 0;

  const animate = () => {
    auraX += (x - auraX) * 0.16;
    auraY += (y - auraY) * 0.16;
    aura.style.transform = 'translate(' + auraX + 'px,' + auraY + 'px) translate(-50%,-50%)';
    dot.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
    if (Math.abs(x - auraX) > .12 || Math.abs(y - auraY) > .12) {
      raf = requestAnimationFrame(animate);
    } else {
      raf = 0;
    }
  };

  document.addEventListener('pointermove', event => {
    x = event.clientX;
    y = event.clientY;
    document.body.classList.add('fluid-cursor-ready');
    if (!raf) raf = requestAnimationFrame(animate);
  }, { passive: true });

  document.addEventListener('pointerover', event => {
    const target = event.target.closest('a, button, [role="button"], .project-card, .expertise-item, .contact-action');
    document.body.classList.toggle('fluid-cursor-hover', Boolean(target));
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    document.body.classList.remove('fluid-cursor-ready', 'fluid-cursor-hover');
  });
})();
