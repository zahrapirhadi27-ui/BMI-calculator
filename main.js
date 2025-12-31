const height = document.getElementById("height");
const weight = document.getElementById("weight");
const button = document.getElementById("button");
const bmier = document.getElementById("bmi");
const wInfo = document.getElementById("w-info");
let bmi;

button.addEventListener("click", () => {
  const heightValue = Number(document.getElementById("height").value) / 100;
   const weightValue = Number(document.getElementById("weight").value);
   compute = weightValue / (heightValue * heightValue);
   console.log(compute)
      bmier.value = compute;


      if (compute < 18.5) {
        wInfo.textContent = "Under weight";
      } else if (compute >= 18.5 && compute <= 24.9) {
        wInfo.textContent = "Normal weight";
      } else if (compute >= 25 && compute <= 29.9) {
        wInfo.textContent = "Overweight";
      } else if (compute >= 30 && compute <= 34.9) {
        wInfo.textContent = "Obese";
      }
    
});
