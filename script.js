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

// === SAI QUERY-RETICLE: custom cursor with contextual hover response ===
(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reduceMotion) return;

  const frame = document.createElement('span');
  const core = document.createElement('span');
  frame.className = 'query-cursor';
  core.className = 'query-cursor-core';
  frame.setAttribute('aria-hidden', 'true');
  core.setAttribute('aria-hidden', 'true');
  document.body.append(frame, core);
  document.body.classList.add('has-query-cursor');

  let x = -100, y = -100, followX = x, followY = y, raf = 0;

  const paint = () => {
    followX += (x - followX) * 0.24;
    followY += (y - followY) * 0.24;
    frame.style.transform = 'translate(' + followX + 'px,' + followY + 'px) translate(-50%,-50%)';
    core.style.transform = 'translate(' + x + 'px,' + y + 'px) translate(-50%,-50%)';
    if (Math.abs(x - followX) > .15 || Math.abs(y - followY) > .15) {
      raf = requestAnimationFrame(paint);
    } else {
      raf = 0;
    }
  };

  document.addEventListener('pointermove', event => {
    x = event.clientX;
    y = event.clientY;
    document.body.classList.add('query-cursor-ready');
    if (!raf) raf = requestAnimationFrame(paint);
  }, { passive: true });

  document.addEventListener('pointerover', event => {
    const target = event.target.closest('a, button, [role="button"], .project-card, .expertise-item, .contact-action');
    document.body.classList.toggle('query-cursor-hover', Boolean(target));
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    document.body.classList.remove('query-cursor-ready', 'query-cursor-hover');
  });
  document.addEventListener('pointerenter', () => {
    document.body.classList.add('query-cursor-ready');
  });
})();
