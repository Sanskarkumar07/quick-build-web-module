// Toggle Ingredients
const toggleBtn = document.querySelector('.toggleIngredients');
const ingredientsList = document.querySelector('.ingredients-list');
ingredientsList.style.display = 'none';
toggleBtn.textContent = 'Show Ingredients';

toggleBtn.addEventListener('click', () => {
  const isHidden = ingredientsList.style.display === 'none';
  ingredientsList.style.display = isHidden ? 'block' : 'none';
  toggleBtn.textContent = isHidden ? 'Hide Ingredients' : 'Show Ingredients';
});

// Toggle Steps
const toggleStepsBtn = document.querySelector('.toggleSteps');
const stepsList = document.querySelector('.steps-list');
stepsList.style.display = 'none';
toggleStepsBtn.textContent = 'Show Steps';

toggleStepsBtn.addEventListener('click', () => {
  const isHidden = stepsList.style.display === 'none';
  stepsList.style.display = isHidden ? 'block' : 'none';
  toggleStepsBtn.textContent = isHidden ? 'Hide Steps' : 'Show Steps';
});

// Cooking Steps & Progress Bar
const startBtn = document.querySelector('.startCooking');
const nextBtn = document.querySelector('.nextStep');
const steps = document.querySelectorAll('.steps-list li');
const progressBar = document.querySelector('.progress-bar');

let currentStep = -1; // no step highlighted yet

startBtn.addEventListener('click', () => {
  // Reset everything
  steps.forEach(step => step.classList.remove('active'));
  currentStep = 0;
  steps[currentStep].classList.add('active');
  nextBtn.disabled = false; // enable Next button
  updateProgress();
});

nextBtn.addEventListener('click', () => {
  if (currentStep >= 0 && currentStep < steps.length - 1) {
    steps[currentStep].classList.remove('active'); // remove highlight
    currentStep++;
    steps[currentStep].classList.add('active'); // highlight next
    updateProgress();
  } else {
    nextBtn.disabled = true; // no more steps
    updateProgress();
    alert('You have completed the recipe 🎉');
  }
});

// Function to update progress bar with gradient color
function updateProgress() {
  const progressPercent = ((currentStep + 1) / steps.length) * 100;
  progressBar.style.width = progressPercent + '%';

  // Gradient color from red -> yellow -> green
  if (progressPercent < 50) {
    progressBar.style.backgroundColor = 'red';
  } else if (progressPercent < 80) {
    progressBar.style.backgroundColor = 'orange';
  } else {
    progressBar.style.backgroundColor = 'green';
  }
}
