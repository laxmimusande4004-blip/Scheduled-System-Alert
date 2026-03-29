document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('alert-form');
    const messageInput = document.getElementById('message');
    const delayInput = document.getElementById('delay');
    const alertContainer = document.getElementById('alert-container');

    // The core function requested by the assignment
    function scheduleAlert(message, delayMs) {
        if (delayMs < 0) {
            console.error("Invalid delay value");
            createToast("Error: Invalid delay value", "error");
            return;
        }
        
        setTimeout(() => {
            console.log(message);
            createToast(message, "success");
        }, delayMs);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const message = messageInput.value.trim();
        const delayMs = parseInt(delayInput.value, 10);
        
        if (message && !isNaN(delayMs)) {
            // Give user visual feedback button was clicked
            const btn = form.querySelector('.submit-btn');
            const originalHTML = btn.innerHTML;
            btn.innerHTML = `<span>Scheduled!</span>`;
            
            // Execute the assignment code
            scheduleAlert(message, delayMs);
            
            // Revert button text
            setTimeout(() => {
                btn.innerHTML = originalHTML;
            }, 1000);
        }
    });

    // Helper function to show notifications on screen
    function createToast(message, type = "success") {
        const toast = document.createElement('div');
        toast.className = `alert-toast ${type}`;
        
        const iconSvg = type === 'error' 
            ? `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`
            : `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
            
        toast.innerHTML = `
            <div class="icon">${iconSvg}</div>
            <div class="message">${message}</div>
        `;
        
        alertContainer.appendChild(toast);
        
        // Trigger animation
        requestAnimationFrame(() => {
            toast.classList.add('show');
        });
        
        // Remove after 4 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400); // Wait for transition to finish
        }, 4000);
    }
});
