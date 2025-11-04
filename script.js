// Stopwatch functionality with Best/Worst lap tracking

const display = document.getElementById('display');
const startBtn = document.getElementById('start');
const pauseBtn = document.getElementById('pause');
const resetBtn = document.getElementById('reset');
const lapBtn = document.getElementById('lap');
const lapsList = document.getElementById('laps');

let startTime = 0;
let elapsed = 0;
let timerInterval = null;
let running = false;
let lapCounter = 0;
let laps = [];

// Format time as HH:MM:SS.mmm
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const milliseconds = ms % 1000;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(3, '0')}`;
}

function updateDisplay() {
  const now = Date.now();
  const diff = now - startTime + elapsed;
  display.textContent = formatTime(diff);
}

function startTimer() {
  if (running) return;
  running = true;
  startTime = Date.now();
  timerInterval = setInterval(updateDisplay, 31);
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  resetBtn.disabled = false;
  lapBtn.disabled = false;
}

function pauseTimer() {
  if (!running) return;
  running = false;
  clearInterval(timerInterval);
  elapsed = (Date.now() - startTime) + elapsed;
  startBtn.disabled = false;
  pauseBtn.disabled = true;
}

function resetTimer() {
  clearInterval(timerInterval);
  running = false;
  startTime = 0;
  elapsed = 0;
  lapCounter = 0;
  laps = [];
  display.textContent = '00:00:00.000';
  lapsList.innerHTML = '';
  startBtn.disabled = false;
  pauseBtn.disabled = true;
  resetBtn.disabled = true;
  lapBtn.disabled = true;
}

function recordLap() {
  if (!running && elapsed === 0) return;

  const nowMs = running ? (Date.now() - startTime + elapsed) : elapsed;
  lapCounter++;
  const lapTime = nowMs - (laps.length > 0 ? laps[laps.length - 1].totalTime : 0);

  const lapData = {
    number: lapCounter,
    time: lapTime,
    totalTime: nowMs
  };
  laps.push(lapData);
  updateLapList();
}

function updateLapList() {
  lapsList.innerHTML = '';

  // Find best & worst laps
  const lapTimes = laps.map(l => l.time);
  const bestTime = Math.min(...lapTimes);
  const worstTime = Math.max(...lapTimes);

  laps.slice().reverse().forEach(lap => {
    const li = document.createElement('li');
    li.textContent = `Lap ${lap.number}: ${formatTime(lap.time)}`;
    
    if (lap.time === bestTime) {
      li.style.background = 'rgba(46, 204, 113, 0.3)'; // Green highlight
      li.style.borderLeft = '4px solid #27ae60';
      li.style.fontWeight = 'bold';
      li.textContent += ' 🏁 Best';
    } else if (lap.time === worstTime) {
      li.style.background = 'rgba(231, 76, 60, 0.3)'; // Red highlight
      li.style.borderLeft = '4px solid #c0392b';
      li.style.fontWeight = 'bold';
      li.textContent += ' ⏱️ Worst';
    } else {
      li.style.background = 'rgba(255, 255, 255, 0.7)';
      li.style.borderLeft = '4px solid #000';
    }

    lapsList.appendChild(li);
  });
}

// Event listeners
startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);
lapBtn.addEventListener('click', recordLap);

// Initialize UI
resetBtn.disabled = true;
pauseBtn.disabled = true;
lapBtn.disabled = true;
display.textContent = '00:00:00.000';
