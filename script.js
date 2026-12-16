// ---------- 1. Gallery Lights (dark / light theme) - all pages ----------
let themeToggle = document.querySelector("#theme-toggle");
let themeLabel = document.querySelector("#theme-label");

// remember the choice when the visitor goes to another page
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-mode");
  themeToggle.setAttribute("aria-pressed", "true");
  themeLabel.textContent = "ON";
}

themeToggle.addEventListener("click", function () {
  let isLightMode = document.body.classList.toggle("light-mode");
  themeToggle.setAttribute("aria-pressed", String(isLightMode));

  if (isLightMode) {
    themeLabel.textContent = "ON";
    localStorage.setItem("theme", "light");
  } else {
    themeLabel.textContent = "OFF";
    localStorage.setItem("theme", "dark");
  }
});

// ---------- 2. Message that appears and goes away - all pages ----------
let response = document.querySelector(".submitted-report-outter");
let messageText = document.querySelector("#message-text");
let hideTimer;
let dismissTimer;

function showMessage(text, isError) {
  messageText.textContent = text;
  messageText.style.color = isError ? "red" : "green"; // Red if error, green if not

  window.clearTimeout(hideTimer);
  window.clearTimeout(dismissTimer);
  response.classList.remove("is-hiding");
  response.classList.add("is-visible");
  response.setAttribute("aria-hidden", "false");

  hideTimer = window.setTimeout(function () {
    response.classList.add("is-hiding");
    dismissTimer = window.setTimeout(function () {
      response.classList.remove("is-visible", "is-hiding");
      response.setAttribute("aria-hidden", "true");
    }, 300);
  }, 2700);
}
// ---------- 3. Home page: guestbook form ----------
let submitButton = document.querySelector("#Submit_Button");
let nameInput = document.querySelector("#name");
let reflectionInput = document.querySelector("#reflection");



// 2. Call it inside your button click listener like this:
if (submitButton) {
  submitButton.addEventListener("click", function (event) {
    event.preventDefault();
    if (nameInput.value.trim() === "" || reflectionInput.value.trim() === "") {
      showMessage("Please fill out the form before submitting.", true); // true = red text
    } else {
      showMessage("Response Submitted Successfully!", false); // false = green text
    }
  });
}

// ---------- 4. Guestbook page: add and delete artwork ----------
let addButton = document.querySelector("#Add_Button");

if (addButton) {
  let nameInput = document.querySelector("#artist-name");
  let descriptionInput = document.querySelector("#art-description");
  let fileInput = document.querySelector("#art-file");
  let errorText = document.querySelector("#error-text");
  let artList = document.querySelector("#art-list");
  let emptyText = document.querySelector("#empty-text");

  let artworks = [];

  // save the list in the browser (a very big picture may not fit)
  function saveArtworks() {
    try {
      localStorage.setItem("artworks", JSON.stringify(artworks));
      return true;
    } catch (error) {
      return false;
    }
  }

  // put one artwork card on the page
  function showArtwork(artwork) {
    let card = document.createElement("div");
    card.className = "art-card";

    let picture = document.createElement("img");
    picture.src = artwork.image;
    picture.alt = artwork.description;

    let artistName = document.createElement("p");
    artistName.className = "art-name";
    artistName.textContent = "Curated By: " + artwork.name;

    let artDescription = document.createElement("p");
    artDescription.className = "art-description";
    artDescription.textContent = artwork.description;

    let deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
      card.remove();
      artworks = artworks.filter(function (item) {
        return item !== artwork;
      });
      saveArtworks();

      if (artworks.length === 0) {
        emptyText.style.display = "block";
      }
    });

    card.appendChild(picture);
    card.appendChild(artistName);
    card.appendChild(artDescription);
    card.appendChild(deleteButton);
    artList.prepend(card);

    emptyText.style.display = "none";
  }

  // show the artworks saved earlier in this browser
  let savedText = localStorage.getItem("artworks");
  if (savedText) {
    artworks = JSON.parse(savedText);
    for (let i = artworks.length - 1; i >= 0; i--) {
      showArtwork(artworks[i]);
    }
  }

  addButton.addEventListener("click", function (event) {
    event.preventDefault();

    let name = nameInput.value.trim();
    let description = descriptionInput.value.trim();
    let file = fileInput.files[0];

    if (name === "" || description === "" || !file) {
      errorText.textContent = "Please add your name, a description and your artwork.";
      return;
    }

    if (file.type.indexOf("image") !== 0) {
      errorText.textContent = "Please choose a picture file (jpg, png...).";
      return;
    }

    errorText.textContent = "";

    // read the picture so it can be shown on the page
    let reader = new FileReader();
    reader.onload = function () {
      let artwork = { name: name, description: description, image: reader.result };
      artworks.unshift(artwork);
      showArtwork(artwork);

      nameInput.value = "";
      descriptionInput.value = "";
      fileInput.value = "";

      if (saveArtworks()) {
        showMessage("Artwork added to the guestbook!");
      } else {
        showMessage("Add ed! This picture is too big to keep after a refresh.");
      }
    };
    reader.readAsDataURL(file);
  });
}