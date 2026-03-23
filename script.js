document.addEventListener("DOMContentLoaded", function() {

// Contact form
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  message.innerText = "Thank you! We will contact you within 24 hours.";
  message.style.color = "green";
  form.reset();
});

// Gallery
let currentTopic = "kitchen";
let currentIndex = 0;

const images = {
  kitchen: [
    "images/modernkitchen1.jpg",
    "images/modernkitchen2.jpg",
    "images/modernkitchen3.jpg"
  ],
  bedroom: [
    "images/cozybedroom1.jpg",
    "images/cozybedroom2.jpg",
    "images/cozybedroom3.jpg"
  ],
  deck: [
    "images/oceanviewdeck1.jpg",
    "images/oceanviewdeck2.jpg",
    "images/oceanviewdeck3.jpg"
  ],
  living: [
    "images/openlivingspace1.jpg",
    "images/openlivingspace2.jpg",
    "images/openlivingspace3.jpg"
  ]
};

window.startGallery = function(topic) {
  currentTopic = topic;
  currentIndex = 0;
  document.getElementById("galleryImage").src =
    images[currentTopic][currentIndex];
};

window.nextImage = function() {
  currentIndex++;
  if (currentIndex >= images[currentTopic].length) {
    currentIndex = 0;
  }
  document.getElementById("galleryImage").src =
    images[currentTopic][currentIndex];
};

window.prevImage = function() {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images[currentTopic].length - 1;
  }
  document.getElementById("galleryImage").src =
    images[currentTopic][currentIndex];
};

});