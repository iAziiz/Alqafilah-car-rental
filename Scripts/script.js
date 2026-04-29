






//Section 1

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show');
        }
    });
}, {
    threshold: 0.3 // Trigger when 40% of the card is in view
});

const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    observer.observe(card);
});




// Section 2 
// Select all the special car cards
const specialCarCards = document.querySelectorAll('.card');

const carObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        
        }
    });
}, {
    threshold: 0.4 
});


specialCarCards.forEach(card => {
    carObserver.observe(card);
});


document.querySelectorAll('.card-toggle').forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('active');
    });
});


//Section 3

const featureItems = document.querySelectorAll('.feature-item');

const featureObserver = new IntersectionObserver((entries, featureObserver) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('in-view');
            }, index * 200);
        } else {
            entry.target.classList.remove('in-view');
        }
    });
}, {
    threshold: 0.4 
});

featureItems.forEach(item => {
    featureObserver.observe(item);
});






// Section 4

const bookingSection = document.querySelector('.car-booking-section');

const sectionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        } else {
            entry.target.classList.remove('in-view');
        }
    });
}, {
    threshold: 0.5 
});

sectionObserver.observe(bookingSection);



function validateBookingForm() {
    // Get input values
    const pickupLocation = document.getElementById('pickupLocation').value;
    const pickupDate = document.getElementById('pickupDate').value;
    const dropoffDate = document.getElementById('dropoffDate').value;

    // Check if all fields are filled
    if (!pickupLocation || !pickupDate || !dropoffDate) {
        alert("Please fill in all fields before submitting.");
        return;
    }

    // Redirect to Cars.html if valid
    window.location.href = 'Cars.html';
}


