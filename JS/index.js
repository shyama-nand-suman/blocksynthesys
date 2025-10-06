
 document.querySelectorAll('.nav-item.dropdown').forEach(function(dropdown) {
      const toggleIcon = dropdown.querySelector('.nav-link i');
      dropdown.addEventListener('show.bs.dropdown', function () {
        toggleIcon.classList.remove('bi-chevron-down');
        toggleIcon.classList.add('bi-chevron-up'); // up arrow
      });
      dropdown.addEventListener('hide.bs.dropdown', function () {
        toggleIcon.classList.remove('bi-chevron-up');
        toggleIcon.classList.add('bi-chevron-down'); // down arrow
      });
    });

    fetch('header.html')
      .then(response => response.text())
      .then(data => {
        document.getElementById('header').innerHTML = data;

        // Arrow toggle for dropdowns
        document.querySelectorAll('.nav-item.dropdown').forEach(function(dropdown) {
          const toggleIcon = dropdown.querySelector('.nav-link i');
          dropdown.addEventListener('show.bs.dropdown', function () {
            toggleIcon.classList.remove('bi-chevron-down');
            toggleIcon.classList.add('bi-chevron-up');
          });
          dropdown.addEventListener('hide.bs.dropdown', function () {
            toggleIcon.classList.remove('bi-chevron-up');
            toggleIcon.classList.add('bi-chevron-down');
          });
        });
      });


      document.addEventListener("DOMContentLoaded", function() {
      // Load Header
      fetch('header.html')
        .then(response => response.text())
        .then(data => {
          document.getElementById('header').innerHTML = data;
        })
        .catch(err => console.error('Error loading header:', err));

      // Load Footer
      fetch('footer.html')
        .then(response => response.text())
        .then(data => {
          document.getElementById('footer').innerHTML = data;
        })
        .catch(err => console.error('Error loading footer:', err));
    });

      document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        // speed of counting
        const increment = target / 100;

        if (count < target) {
          counter.innerText = Math.ceil(count + increment);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target + "+";
        }
      };

      updateCount();
    });
  });