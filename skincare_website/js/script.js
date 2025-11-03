 
    const registerBtn = document.getElementById("registerBtn");
    const cartBtn = document.getElementById("cartBtn");
    const wishlistBtn = document.getElementById("wishlistBtn");
    const loginBtn = document.getElementById("loginBtn");
    const myaccount = document.getElementById("myaccount");
    const notification = document.getElementById("notification");
   
    const registerModal = new bootstrap.Modal(document.getElementById("registerModal"));

    loginBtn.addEventListener("click", () => {
      // Close modal
      registerModal.hide();

      // Hide Register button
      registerBtn.classList.add("d-none");

      // Show Cart and Wishlist buttons
      cartBtn.classList.remove("d-none");
      wishlistBtn.classList.remove("d-none");
      myaccount.classList.remove("d-none");
      notification.classList.remove("d-none");

    });


    const registerModalEl = document.getElementById('registerModal');
    const loginModalEl = document.getElementById('loginModal');

    const loginModal = new bootstrap.Modal(loginModalEl);

    const openLoginBtn = document.getElementById('openLoginBtn');

    openLoginBtn.addEventListener('click', () => {
      // Close Register modal first
      registerModal.hide();

      registerModalEl.addEventListener('hidden.bs.modal', function handler() {
        loginModal.show();
        registerModalEl.removeEventListener('hidden.bs.modal', handler);
      });
    });


  //To toggle wishlist selection image

  document.addEventListener("DOMContentLoaded", () => {
    const wishlistIcons = document.querySelectorAll(".wishlist-icon");

    wishlistIcons.forEach((icon) => {
      icon.addEventListener("click", (event) => {
        event.stopPropagation();
        event.preventDefault();

        const isLiked = icon.dataset.state === "liked";

        icon.src = isLiked
          ? icon.dataset.unliked
          : icon.dataset.liked;

        icon.dataset.state = isLiked ? "unliked" : "liked";
      });
    });
  });


  // Quantity
   const qtyInput = document.getElementById("quantity");
        const btnIncrease = document.getElementById("increase");
        const btnDecrease = document.getElementById("decrease");

        btnIncrease.addEventListener("click", () => {
        qtyInput.value = parseInt(qtyInput.value) + 1;
        });

        btnDecrease.addEventListener("click", () => {
        let currentValue = parseInt(qtyInput.value);
        if (currentValue > 1) { 
            qtyInput.value = currentValue - 1;
        }
        });

  // Payment
  document.addEventListener("DOMContentLoaded", () => {
  const nextButtons = document.querySelectorAll(".next-btn");

  nextButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Hide current container
      const current = btn.closest(".step-container");
      current.classList.add("d-none");

      // Show the next container
      const nextId = btn.dataset.next;
      const nextContainer = document.getElementById(nextId);
      nextContainer.classList.remove("d-none");
    });
  });
});







