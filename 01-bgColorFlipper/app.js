const changeColorBtn = document.getElementById("colorBtn");
const colorValue = document.getElementById("colorValue");

// Event listener for the button click
changeColorBtn.addEventListener("click", () => {
  const randomColor = getRandomColor();
  document.body.style.backgroundColor = randomColor;
  colorValue.textContent = randomColor;
});

// Function to generate a random hex color
function getRandomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}
