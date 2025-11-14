let originalFontSizes = new Map();

function saveOriginalFontSizes() {
  var elements = document.querySelectorAll("*");
  elements.forEach(function(element) {
    originalFontSizes.set(element, window.getComputedStyle(element).fontSize);
  });
}

function resetFontSizes() {
  var elements = document.querySelectorAll("*");
  elements.forEach(function(element) {
    var originalFontSize = originalFontSizes.get(element);
    element.style.fontSize = originalFontSize;
  });
}

document.addEventListener("DOMContentLoaded", function() {
  saveOriginalFontSizes();
  
  var bigger = document.getElementById("large-text");
  bigger.addEventListener("click", increaseFont);
  
  var smaller = document.getElementById("smaller-text");
  smaller.addEventListener("click", decreaseFont);
  
  var reset = document.getElementById("original-text");
  reset.addEventListener("click", resetFontSizes);
});

function increaseFont() {
  var elements = document.querySelectorAll("*");
  elements.forEach(function(element) {
    var currentFontSize = parseInt(window.getComputedStyle(element).fontSize);
    element.style.fontSize = currentFontSize + 1 + 'px';
  });
}

function decreaseFont() {
  var elements = document.querySelectorAll("*");
  elements.forEach(function(element) {
    var currentFontSize = parseInt(window.getComputedStyle(element).fontSize);
    if (currentFontSize > 8 ) {
      element.style.fontSize = currentFontSize - 1 + 'px';
    }
  })
}