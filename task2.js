
let hours = 0,
    minutes = 0,
    seconds = 0,
    timer = null,
    isRunning = false;

const timeDisplay = document.getElementById('time');
const startPauseBtn = document.getElementById('startPause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');

// Format number to 2 digits
function format(num) {
  return num < 10 ? '0' + num : num;
}

// Update the stopwatch display
function updateDisplay() {
  timeDisplay.textContent = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
}

// Start the stopwatch
function startTimer() {
  timer = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    if (minutes === 60) {
      minutes = 0;
      hours++;
    }
    updateDisplay();
  }, 1000);
}

// Start/Pause button functionality
startPauseBtn.addEventListener('click', () => {
  if (!isRunning) {
    startTimer();
    startPauseBtn.textContent = 'Pause';
    isRunning = true;
  } else {
    clearInterval(timer);
    startPauseBtn.textContent = 'Start';
    isRunning = false;
  }
});

// Reset button functionality
resetBtn.addEventListener('click', () => {
  clearInterval(timer);
  hours = minutes = seconds = 0;
  updateDisplay();
  lapsList.innerHTML = '';
  startPauseBtn.textContent = 'Start';
  isRunning = false;
});

// Lap button functionality
lapBtn.addEventListener('click', () => {
  if (isRunning) {
    const lapTime = `${format(hours)}:${format(minutes)}:${format(seconds)}`;
    const li = document.createElement('li');
    li.textContent = `Lap: ${lapTime}`;
    lapsList.appendChild(li);
  }
});
