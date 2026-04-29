


document.getElementById('paymentMethod').addEventListener('change', function () {
    
    const cardInfo = document.getElementById('cardInfo');
    const cashInfo = document.getElementById('cashInfo');

    // Reset visibility
    cardInfo.classList.add('d-none');
    cashInfo.classList.add('d-none');

    // Show relevant section
    if (this.value === 'card') {
        cardInfo.classList.remove('d-none');
    } else if (this.value === 'cash') {
        cashInfo.classList.remove('d-none');
    }
});



// Function to get URL parameters
function getUrlParameter(name) {
    let urlParams = new URLSearchParams(window.location.search);
    return urlParams.get(name);
}


