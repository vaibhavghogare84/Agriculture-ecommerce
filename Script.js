document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".dropdown").forEach(dropdown => {
        let dropdownButton = dropdown.querySelector(".dropdown-toggle");
        let quantityOptions = dropdown.querySelectorAll(".quantity-option");

        quantityOptions.forEach(option => {
            option.addEventListener("click", function (event) {
                event.preventDefault();
                dropdownButton.textContent = "Qty: " + this.textContent;
            });
        });
    });
});
