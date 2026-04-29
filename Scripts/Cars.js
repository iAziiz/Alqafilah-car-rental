





  
  document.addEventListener("DOMContentLoaded", function () {
        const filterButtons = document.querySelectorAll(".custom-filter-btn");
        const cardItems = document.querySelectorAll(".card-item");

        filterButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const filter = button.getAttribute("data-filter");

                // Hide all cards
                cardItems.forEach((card) => {
                    card.classList.add("d-none");
                });

                // Show filtered cards
                const filteredCards = document.querySelectorAll(`.card-item.${filter}`);
                filteredCards.forEach((card) => {
                    card.classList.remove("d-none");
                });
            });
        });
    });



