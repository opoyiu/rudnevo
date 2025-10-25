document.addEventListener('DOMContentLoaded', function () {
  // Event buttons functionality for modal
  const eventButtons = document.querySelectorAll('.event-btn');
  const newsModal = document.getElementById('newsModal');
  const modalNewsImg = document.getElementById('modalNewsImg');
  const modalNewsTitle = document.getElementById('modalNewsTitle');
  const modalNewsText = document.getElementById('modalNewsText');
  const modalNewsDate = document.getElementById('modalNewsDate');
  const closeNewsModal = document.getElementById('closeNewsModal');

  eventButtons.forEach(button => {
      button.addEventListener('click', function () {
          const eventItem = this.closest('.event-item');
          const imgSrc = eventItem.querySelector('.event-image').src;
          const title = eventItem.querySelector('.event-title, .event-title-1').textContent;
          const fullText = eventItem.querySelector('.event-full-text').innerHTML;
          const date = eventItem.querySelector('.event-date').textContent;
          const time = eventItem.querySelector('.event-time').textContent;

          modalNewsImg.src = imgSrc;
          modalNewsTitle.textContent = title;
          modalNewsText.innerHTML = fullText;
          modalNewsDate.textContent = `${date} ${time}`;

          newsModal.style.display = 'flex';
          setTimeout(() => {
              newsModal.classList.add('open');
          }, 10);
      });
  });

  closeNewsModal.addEventListener('click', function () {
      newsModal.classList.remove('open');
      setTimeout(() => {
          newsModal.style.display = 'none';
      }, 300);
  });

  // Close news modal when clicking the background
  newsModal.addEventListener('click', function (event) {
      if (event.target === newsModal) {
          newsModal.classList.remove('open');
          setTimeout(() => {
              newsModal.style.display = 'none';
          }, 300);
      }
  });

  // Hero circle button functionality (unchanged)
  const heroCircleButton = document.querySelector('.hero-circle-btn');
  if (heroCircleButton) {
      heroCircleButton.addEventListener('click', function () {
          console.log('Hero circle button clicked');
      });
  }

  // Month selector modal functionality
  const arrowContainer = document.querySelector('.arrow-container');
  const monthModal = document.getElementById('monthModal');
  const monthItems = document.querySelectorAll('.month-item');
  const heroDate = document.getElementById('currentMonth');
  const eventsContainer = document.querySelector('.events-container');
  const noEventsMessage = document.querySelector('.no-events-message');
  const eventItems = document.querySelectorAll('.event-item');

  arrowContainer.addEventListener('click', function () {
      const isOpen = monthModal.style.opacity === '1';
      if (isOpen) {
          monthModal.style.opacity = '0';
          arrowContainer.classList.remove('active');
          setTimeout(() => {
              monthModal.style.display = 'none';
          }, 300);
      } else {
          monthModal.style.display = 'block';
          setTimeout(() => {
              monthModal.style.opacity = '1';
              arrowContainer.classList.add('active');
          }, 10);
      }
  });

  // Close modal when clicking outside
  document.addEventListener('click', function (event) {
      if (monthModal.style.display === 'block' && !arrowContainer.contains(event.target) && !monthModal.contains(event.target)) {
          monthModal.style.opacity = '0';
          arrowContainer.classList.remove('active');
          setTimeout(() => {
              monthModal.style.display = 'none';
          }, 300);
      }
  });

  monthItems.forEach(item => {
      item.addEventListener('click', function () {
          const selectedMonth = this.getAttribute('data-month');
          const newDateText = `${selectedMonth} 2025`;
          heroDate.style.opacity = '0';
          setTimeout(() => {
              heroDate.textContent = newDateText;
              heroDate.style.transition = 'opacity 0.5s ease-in-out';
              heroDate.style.opacity = '1';
          }, 300);

          eventsContainer.classList.remove('fade-in');
          eventsContainer.classList.add('fade-out');
          noEventsMessage.classList.remove('fade-in');
          noEventsMessage.classList.add('fade-out');

          setTimeout(() => {
              if (selectedMonth === 'Июнь') {
                  eventsContainer.style.display = 'flex';
                  noEventsMessage.style.display = 'none';
                  eventItems.forEach(item => {
                      item.style.opacity = '0';
                      setTimeout(() => {
                          item.style.transition = 'opacity 0.6s ease-in-out';
                          item.style.opacity = '1';
                      }, 0);
                  });
              } else {
                  eventsContainer.style.display = 'none';
                  noEventsMessage.style.display = 'flex';
              }
              eventsContainer.classList.remove('fade-out');
              eventsContainer.classList.add('fade-in');
              noEventsMessage.classList.remove('fade-out');
              noEventsMessage.classList.add('fade-in');
          }, 400);
      });
  });

  // Pagination functionality
  const paginationButtons = document.querySelectorAll('.pagination-btn');
  const paginationNumbers = document.querySelectorAll('.pagination-number');
  const separators = document.querySelectorAll('.separator');
  const eventsPerPage = 2;

  function showPage(pageIndex) {
      eventsContainer.classList.remove('fade-in');
      eventsContainer.classList.add('fade-out');

      setTimeout(() => {
          // Hide all events and separators
          eventItems.forEach(item => item.style.display = 'none');
          separators.forEach(sep => sep.style.display = 'none');

          // Calculate start and end indices for events on the current page
          const start = pageIndex * eventsPerPage;
          const end = Math.min(start + eventsPerPage, eventItems.length);

          // Show events for the current page with simultaneous fade-in
          for (let i = start; i < end; i++) {
              eventItems[i].style.display = 'flex';
              if (i < end - 1 && i < eventItems.length - 1) {
                  separators[i].style.display = 'block';
              }
              eventItems[i].style.opacity = '0';
              setTimeout(() => {
                  eventItems[i].style.transition = 'opacity 0.6s ease-in-out';
                  eventItems[i].style.opacity = '1';
              }, 0);
          }

          // Update active pagination number
          paginationNumbers.forEach(num => num.classList.remove('active'));
          paginationNumbers[pageIndex].classList.add('active');

          // Fade in
          eventsContainer.classList.remove('fade-out');
          eventsContainer.classList.add('fade-in');
      }, 400);
  }

  paginationButtons.forEach(button => {
      button.addEventListener('click', function () {
          const currentActive = document.querySelector('.pagination-number.active');
          const currentIndex = Array.from(paginationNumbers).indexOf(currentActive);
          let newIndex;

          if (this.textContent.trim() === 'ДАЛЕЕ') {
              newIndex = (currentIndex + 1) % paginationNumbers.length;
          } else if (this.textContent.trim() === 'НАЗАД') {
              newIndex = (currentIndex - 1 + paginationNumbers.length) % paginationNumbers.length;
          }

          showPage(newIndex);

          // Add active class to button temporarily
          this.classList.add('active');
          setTimeout(() => {
              this.classList.remove('active');
          }, 500);
      });
  });

  paginationNumbers.forEach((number, index) => {
      number.addEventListener('click', function () {
          paginationNumbers.forEach(num => num.classList.remove('active'));
          paginationButtons.forEach(btn => btn.classList.remove('active'));
          this.classList.add('active');
          showPage(index);
      });
  });

  // Initialize first page with text visibility
  showPage(0);
  eventItems.forEach(item => item.style.opacity = '1');

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
              target.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start'
              });
          }
      });
  });
});

// Utility function for future API calls
function handleApiCall(endpoint, data = null) {
  console.log('API call to:', endpoint, 'with data:', data);
}

// Function to handle form submissions
function handleFormSubmission(formData) {
  console.log('Form submitted with data:', formData);
}