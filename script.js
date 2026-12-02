
console.log("E-Commerce Application Started!");

document.addEventListener("DOMContentLoaded", function () {

  console.log("HTML Document Loaded Successfully!");

  // --------------------------------
  // 1. SEARCH INPUT FUNCTIONALITY
  // --------------------------------

  const searchInput = document.querySelector("#search-input");

  if (searchInput) {

    searchInput.addEventListener("input", function () {

      const searchValue = searchInput.value;

      console.log("User is searching for:", searchValue);

    });

  }


  // --------------------------------
  // 2. DELIVERY LOCATION FUNCTIONALITY
  // --------------------------------

  const locationButton = document.querySelector(".location");

  const locationText = document.querySelector(
    ".location__text strong"
  );

  if (locationButton && locationText) {

    locationButton.addEventListener("click", function () {

      const newLocation = prompt(
        "Enter your delivery location:"
      );

      if (newLocation && newLocation.trim() !== "") {

        locationText.textContent = newLocation.trim();

        console.log(
          "Delivery location updated:",
          newLocation.trim()
        );

      }

      const heading = document.querySelector("")

    });

  }

});
