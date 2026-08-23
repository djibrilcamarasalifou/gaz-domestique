document.addEventListener('DOMContentLoaded', () => {
    const steps = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step');
    const nextBtns = document.querySelectorAll('.next-btn');
    const prevBtns = document.querySelectorAll('.prev-btn');
    const form = document.getElementById('orderForm');
    
    let currentStep = 0;

    // Prices mapping
    const prices = {
        '6kg': '4 500 FCFA',
        '12kg': '9 000 FCFA'
    };
    
    const names = {
        '6kg': 'Petite (6 kg)',
        '12kg': 'Standard (12.5 kg)'
    };

    function updateSteps() {
        // Hide all steps
        steps.forEach(step => step.classList.remove('active'));
        stepIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Show current step
        steps[currentStep].classList.add('active');
        
        // Update indicators up to current step
        for(let i = 0; i <= currentStep; i++) {
            stepIndicators[i].classList.add('active');
        }

        // If we are on step 3 (index 2), update summary
        if(currentStep === 2) {
            updateSummary();
        }
    }

    function updateSummary() {
        const selectedBottle = document.querySelector('input[name="bottleSize"]:checked').value;
        const address = document.getElementById('address').value;
        const phone = document.getElementById('phone').value;

        document.getElementById('summary-bottle').textContent = names[selectedBottle];
        document.getElementById('summary-price').textContent = prices[selectedBottle];
        document.getElementById('summary-address').textContent = address || 'Non renseignée';
        document.getElementById('summary-phone').textContent = phone || 'Non renseigné';
    }

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Basic validation for Step 2
            if (currentStep === 1) {
                const address = document.getElementById('address').value;
                const phone = document.getElementById('phone').value;
                if (!address || !phone) {
                    alert('Veuillez remplir l\'adresse et le numéro de téléphone pour la livraison.');
                    return;
                }
            }

            if (currentStep < steps.length - 1) {
                currentStep++;
                updateSteps();
            }
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                updateSteps();
            }
        });
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate order submission
        const submitBtn = document.querySelector('.confirm-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Traitement...';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Show toast
            const toast = document.getElementById('toast');
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);

            // Hide order section and show tracking section
            document.querySelector('.order-section').style.display = 'none';
            document.querySelector('.tracking-section').style.display = 'block';
            
            // Scroll to track section
            document.querySelector('.tracking-section').scrollIntoView({ behavior: 'smooth' });

        }, 1500);
    });

    // Handle radio button changes to visually update (though CSS handles most of it)
    const radioButtons = document.querySelectorAll('input[name="bottleSize"]');
    radioButtons.forEach(radio => {
        radio.addEventListener('change', () => {
           // Can trigger minor animations if needed
        });
    });
});
