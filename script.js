// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Animate SVG path as you scroll
gsap.from("#line1", {
  scrollTrigger: {
    trigger: "#blueprint-container",
    start: "top center",
    toggleActions: "play none none none"
  },
  strokeDasharray: 500,
  strokeDashoffset: 500,
  duration: 2,
  ease: "power2.out"
});

    const svg = document.getElementById("blueprint-svg");
    const rc = rough.svg(svg);
  
    // Each drawing step is wrapped in a function to allow delayed execution
    const drawingSteps = [
  
  
      // Window
      () => rc.rectangle(200, 50, 100, 10, {
        stroke: "#666",
        strokeWidth: 1.5,
        roughness: 0,
        fill: 'none'
      }),
  

      // Tree
      () => rc.circle(100, 320, 65, {
        stroke: "#888",
        strokeWidth: 1.5,
        roughness: 1,
        fill: 'green',
        fillStyle: 'hachure'
      }),

      () => rc.circle(125, 380, 55, {
        stroke: "#888",
        strokeWidth: 1.5,
        roughness: 1,
        fill: 'green',
        fillStyle: 'hachure'
      }),
  
      // Courtyard
      () => rc.rectangle(500, 200, 100, 100, {
        stroke: "#666",
        strokeWidth: 1.5,
        roughness: 0,
        fill: 'none'
      })
    ];
  
    // Sequentially add each drawing to the SVG with delay
    drawingSteps.forEach((drawFn, i) => {
      setTimeout(() => {
        svg.appendChild(drawFn());
      }, i * 400); // adjust timing as needed
    });


    document.addEventListener('DOMContentLoaded', () => {
    const aboutSection = document.querySelector('.about-content');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          aboutSection.classList.add('visible');
          observer.unobserve(aboutSection); // trigger only once
        }
      });
    }, {
      threshold: 0.2
    });

    observer.observe(aboutSection);
  });

  const buttons = document.querySelectorAll('.project-menu button');
    const items = document.querySelectorAll('.project-item');

    buttons.forEach(button => {
      button.addEventListener('click', () => {
        // Activate the clicked button and remove from others
        document.querySelector('.project-menu .active').classList.remove('active');
        button.classList.add('active');

        // Filter projects based on the selected category
        const filter = button.getAttribute('data-filter');
        items.forEach(item => {
          if (filter === 'all' || item.classList.contains(filter)) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
 