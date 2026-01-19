const images = document.querySelectorAll(".zoomable");

images.forEach(img => {
  img.onclick = function () {
    img.classList.toggle("agrandie");
  };
});
