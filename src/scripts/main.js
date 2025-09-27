// This file contains the JavaScript code for the website. It handles interactivity, such as event handling and dynamic content updates.

document.addEventListener('DOMContentLoaded', () => {
    const scheduleButton = document.getElementById('schedule-button');
    const scheduleModal = document.getElementById('schedule-modal');
    const closeModalButton = document.getElementById('close-modal');

    scheduleButton.addEventListener('click', () => {
        scheduleModal.style.display = 'block';
    });

    closeModalButton.addEventListener('click', () => {
        scheduleModal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === scheduleModal) {
            scheduleModal.style.display = 'none';
        }
    });
});