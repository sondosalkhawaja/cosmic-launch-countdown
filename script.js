document.addEventListener('DOMContentLoaded', () => {
    // --- CONFIGURATION ---
    const LAUNCH_DATE = new Date('2025-12-31T00:00:00Z');

    // --- DOM ELEMENTS ---
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const timerWrapper = document.getElementById('timer-wrapper');
    const liveMessage = document.getElementById('live-message');
    const footerSection = document.getElementById('footer-section');
    const emailForm = document.getElementById('email-form');
    const subscribeMessage = document.getElementById('subscribe-message');
    const yearEl = document.getElementById('year');
    
    // Set current year in footer
    if(yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
    
    // --- FUNCTIONS ---
    const pad = (num) => String(num).padStart(2, '0');

    const updateCountdown = () => {
        const now = new Date().getTime();
        const difference = LAUNCH_DATE.getTime() - now;

        if (difference > 0) {
            const days = Math.floor(difference / (1000 * 60 * 60 * 24));
            const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((difference % (1000 * 60)) / 1000);

            daysEl.textContent = pad(days);
            hoursEl.textContent = pad(hours);
            minutesEl.textContent = pad(minutes);
            secondsEl.textContent = pad(seconds);
        } else {
            // Countdown finished
            clearInterval(countdownInterval);
            timerWrapper.classList.add('hidden');
            footerSection.classList.add('hidden');
            liveMessage.classList.remove('hidden');
        }
    };
    
    const handleEmailSubmit = (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('email-input');
        if (emailInput && emailInput.value) {
            console.log('Email submitted:', emailInput.value);
            emailForm.classList.add('hidden');
            subscribeMessage.classList.remove('hidden');
        }
    };

    // --- INITIALIZATION ---
    updateCountdown(); // Initial call to display countdown immediately
    const countdownInterval = setInterval(updateCountdown, 1000);
    
    if (emailForm) {
      emailForm.addEventListener('submit', handleEmailSubmit);
    }
});
