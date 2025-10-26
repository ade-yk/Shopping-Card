document.addEventListener("DOMContentLoaded", () => {
  const plusButtons = document.querySelectorAll(".fa-plus-circle");
  const minusButtons = document.querySelectorAll(".fa-minus-circle");
  const deleteButtons = document.querySelectorAll(".fa-trash-alt");
  const heartButtons = document.querySelectorAll(".fa-heart");
  const totalPriceElement = document.querySelector(".total");

  // Function to update total price
  function updateTotal() {
    const allCards = document.querySelectorAll(".card");
    let total = 0;

    allCards.forEach((card) => {
      const unitPriceText = card.querySelector(".unit-price").textContent;
      const unitPrice = parseFloat(unitPriceText.replace("$", "").trim());
      const quantity = parseInt(card.querySelector(".quantity").textContent);
      total += unitPrice * quantity;
    });

    totalPriceElement.textContent = `${total} $`;
  }

  // Handle plus button click
  plusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantitySpan = btn.parentElement.querySelector(".quantity");
      let quantity = parseInt(quantitySpan.textContent);
      quantity++;
      quantitySpan.textContent = quantity;
      updateTotal();
    });
  });

  // Handle minus button click
  minusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantitySpan = btn.parentElement.querySelector(".quantity");
      let quantity = parseInt(quantitySpan.textContent);
      if (quantity > 0) {
        quantity--;
        quantitySpan.textContent = quantity;
        updateTotal();
      }
    });
  });

  // Handle delete button click
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cardBody = btn.closest(".card-body");
      cardBody.remove();
      updateTotal();
    });
  });

  // Handle heart (like) button click
  heartButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("liked");
      // Change heart color
      if (btn.classList.contains("liked")) {
        btn.style.color = "red";
      } else {
        btn.style.color = "black";
      }
    });
  });

  // Initialize total
  updateTotal();
});
