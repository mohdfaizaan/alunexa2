// Interactive JavaScript for Character Bee Educational Initiative Web Application

document.addEventListener('DOMContentLoaded', () => {

  // --- Mobile Navigation Drawer ---
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fa-solid fa-xmark';
      } else {
        icon.className = 'fa-solid fa-bars';
      }
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link, .dropdown-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // --- Initiative Filter Tabs ---
  const tabBtns = document.querySelectorAll('.tab-btn');
  const courseCards = document.querySelectorAll('.course-card');

  function filterInitiatives(filter) {
    tabBtns.forEach(btn => {
      if (btn.getAttribute('data-filter') === filter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    courseCards.forEach(card => {
      const categories = card.getAttribute('data-category') || '';
      if (filter === 'all' || categories.includes(filter)) {
        card.style.display = 'flex';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 50);
      } else {
        card.style.opacity = '0';
        card.style.transform = 'translateY(10px)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterInitiatives(filter);
    });
  });

  // Dropdown Filter Triggers
  document.querySelectorAll('.filter-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const filter = trigger.getAttribute('data-filter');
      if (filter) {
        filterInitiatives(filter);
      }
    });
  });

  // --- FAQ Accordion ---
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all active items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });

  // --- Multi-Step Initiative Registration Modal ---
  const trialModal = document.getElementById('trialModal');
  const closeTrialModal = document.getElementById('closeTrialModal');
  const openTrialBtns = document.querySelectorAll('.open-trial-modal');
  const selectedCourseSelect = document.getElementById('selectedCourse');

  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const step3 = document.getElementById('step3');

  const stepInd1 = document.getElementById('stepInd1');
  const stepInd2 = document.getElementById('stepInd2');
  const stepInd3 = document.getElementById('stepInd3');

  const nextToStep2 = document.getElementById('nextToStep2');
  const nextToStep3 = document.getElementById('nextToStep3');
  const backToStep1 = document.getElementById('backToStep1');
  const backToStep2 = document.getElementById('backToStep2');

  const enrollmentForm = document.getElementById('enrollmentForm');
  const trialSuccessMessage = document.getElementById('trialSuccessMessage');
  const closeSuccessBtn = document.getElementById('closeSuccessBtn');

  function openModal(planOrCourseName = '') {
    if (trialModal) {
      trialModal.classList.add('active');
      resetFormSteps();
      if (planOrCourseName && selectedCourseSelect) {
        const matchingOpt = Array.from(selectedCourseSelect.options).find(opt =>
          opt.value.toLowerCase().includes(planOrCourseName.toLowerCase()) ||
          planOrCourseName.toLowerCase().includes(opt.value.toLowerCase())
        );
        if (matchingOpt) {
          selectedCourseSelect.value = matchingOpt.value;
        }
      }
    }
  }

  function closeModal() {
    if (trialModal) {
      trialModal.classList.remove('active');
    }
  }

  function resetFormSteps() {
    if (step1 && step2 && step3) {
      step1.style.display = 'block';
      step2.style.display = 'none';
      step3.style.display = 'none';
    }
    if (stepInd1 && stepInd2 && stepInd3) {
      stepInd1.className = 'step-indicator active';
      stepInd2.className = 'step-indicator';
      stepInd3.className = 'step-indicator';
    }
    if (enrollmentForm) enrollmentForm.style.display = 'block';
    if (trialSuccessMessage) trialSuccessMessage.style.display = 'none';
  }

  openTrialBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const planName = btn.getAttribute('data-plan') || '';
      openModal(planName);
    });
  });

  if (closeTrialModal) closeTrialModal.addEventListener('click', closeModal);

  if (trialModal) {
    trialModal.addEventListener('click', (e) => {
      if (e.target === trialModal) closeModal();
    });
  }

  // Form Step Navigations
  if (nextToStep2) {
    nextToStep2.addEventListener('click', () => {
      const name = document.getElementById('studentName').value.trim();
      const email = document.getElementById('studentEmail').value.trim();
      const phone = document.getElementById('studentPhone').value.trim();

      if (!name || !email || !phone) {
        alert('Please fill out your Name, Email, and Phone number to proceed.');
        return;
      }

      step1.style.display = 'none';
      step2.style.display = 'block';
      stepInd1.className = 'step-indicator completed';
      stepInd2.className = 'step-indicator active';
    });
  }

  if (backToStep1) {
    backToStep1.addEventListener('click', () => {
      step2.style.display = 'none';
      step1.style.display = 'block';
      stepInd1.className = 'step-indicator active';
      stepInd2.className = 'step-indicator';
    });
  }

  if (nextToStep3) {
    nextToStep3.addEventListener('click', () => {
      step2.style.display = 'none';
      step3.style.display = 'block';
      stepInd2.className = 'step-indicator completed';
      stepInd3.className = 'step-indicator active';
    });
  }

  if (backToStep2) {
    backToStep2.addEventListener('click', () => {
      step3.style.display = 'none';
      step2.style.display = 'block';
      stepInd2.className = 'step-indicator active';
      stepInd3.className = 'step-indicator';
    });
  }

  // Form Submission
  if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      stepInd3.className = 'step-indicator completed';
      enrollmentForm.style.display = 'none';
      if (trialSuccessMessage) trialSuccessMessage.style.display = 'block';
    });
  }

  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', closeModal);
  }

});
