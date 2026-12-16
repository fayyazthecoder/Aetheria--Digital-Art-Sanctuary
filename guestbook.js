// This file is only used by guestbook.html (the artwork upload page).
// It needs showMessage() from script.js, so script.js is loaded first.

let addButton = document.querySelector("#Add_Button");
let nameInput = document.querySelector("#artist-name");
let descriptionInput = document.querySelector("#art-description");
let fileInput = document.querySelector("#art-file");
let errorText = document.querySelector("#error-text");
let artList = document.querySelector("#art-list");
let emptyText = document.querySelector("#empty-text");

let artworks = [];

// put one artwork card on the page
function showArtwork(name, description, image) {
  let card = document.createElement("div");
  card.className = "art-card";

  let picture = document.createElement("img");
  picture.src = image;
  picture.alt = description;

  let artistName = document.createElement("p");
  artistName.className = "art-name";
  artistName.textContent = "Cureated By: " + name;

  let artDescription = document.createElement("p");
  artDescription.className = "art-description";
  artDescription.textContent = description;

  let deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.textContent = "Delete";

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
    showArtwork(artworks[i].name, artworks[i].description, artworks[i].image);
  }
}

let deleteButtons = document.querySelectorAll(".delete-button");
deleteButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    let card = this.parentElement;
    artList.removeChild(card);
    artworks = artworks.filter(artwork => artwork.image !== card.querySelector("img").src);
    localStorage.setItem("artworks", JSON.stringify(artworks));
  });
});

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
    let image = reader.result;
    showArtwork(name, description, image);

    artworks.unshift({ name: name, description: description, image: image });
    nameInput.value = "";
    descriptionInput.value = "";
    fileInput.value = "";

    try {
      localStorage.setItem("artworks", JSON.stringify(artworks));
      showMessage("Artwork added to the guestbook!");
    } catch (error) {
      showMessage("Added! This picture is too big to keep after a refresh.");
    }
  };
  reader.readAsDataURL(file);
});