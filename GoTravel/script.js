document.addEventListener('DOMContentLoaded', () => {

  // Login form validation
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const user = document.getElementById('username').value.trim();
      const pass = document.getElementById('password').value.trim();

      if (!user || !pass) {
        alert('Please enter both username and password.');
        return;
      }

      // Updated credentials
      if (user === 'user' && pass === '123456') {
        $.mobile.changePage('home.html');
      } else {
        alert('Invalid credentials!');
      }
    });
  }

  // Booking form validation
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullname').value.trim();
      const email = document.getElementById('email').value.trim();
      const dest = document.getElementById('destination').value;
      const date = document.getElementById('travelDate').value;

      if (!name || !email || !dest || !date) {
        alert('Please complete all fields.');
        return;
      }

      if (!/^\S+@\S+\.\S+$/.test(email)) {
        alert('Please enter a valid email address.');
        return;
      }

      if (confirm(`Confirm booking for ${name} to ${dest} on ${date}?`)) {
        alert('Booking successful! Enjoy your trip.');
        bookingForm.reset();
        $.mobile.changePage('home.html');
      }
    });
  }

  // Book Now buttons prefill
  const bookBtns = document.querySelectorAll('.book-btn');
  bookBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const destination = btn.getAttribute('data-dest');
      localStorage.setItem('selectedDestination', destination);
      $.mobile.changePage('booking.html');
    });
  });

});

// Prefill booking dropdown on page load
document.addEventListener('DOMContentLoaded', () => {
  const destSelect = document.getElementById('destination');
  if (destSelect) {
    const selected = localStorage.getItem('selectedDestination');
    if (selected) {
      destSelect.value = selected;
      localStorage.removeItem('selectedDestination');
    }
  }
});

// Smooth page load
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});

// Reveal-on-scroll animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-in, .hero-text').forEach(el => observer.observe(el));

/* Destination Slideshow with auto-stop others */
document.addEventListener('DOMContentLoaded', () => {
  const destinations = document.querySelectorAll('.destination');
  let activeInterval = null;

  destinations.forEach(dest => {
    const images = dest.querySelectorAll('.slideshow img');
    let index = 0;
    let interval = null;

    const startSlideshow = () => {
      if (activeInterval) clearInterval(activeInterval);
      images.forEach((img, i) => img.style.opacity = i === 0 ? 1 : 0);
      interval = setInterval(() => {
        images[index].style.opacity = 0;
        index = (index + 1) % images.length;
        images[index].style.opacity = 1;
      }, 3000); // 3 seconds
      activeInterval = interval;
    };

    const stopSlideshow = () => {
      clearInterval(interval);
      images.forEach((img, i) => img.style.opacity = i === 0 ? 1 : 0);
    };

    dest.addEventListener('mouseenter', startSlideshow);
    dest.addEventListener('mouseleave', stopSlideshow);
  });
});
