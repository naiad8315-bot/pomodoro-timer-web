// 설정 페이지와 공유하는 localStorage 키
const STORAGE_KEY = "pomodoroMinutes";

// 저장된 설정 시간(분)을 읽어옴. 없으면 기본 25분
function getConfiguredSeconds() {
  const savedMinutes = localStorage.getItem(STORAGE_KEY);
  const minutes = savedMinutes !== null ? Number(savedMinutes) : 25;
  return minutes * 60;
}

let remainingSeconds = getConfiguredSeconds();
let timerId = null;

const timeDisplay = document.getElementById("timeDisplay");

// 남은 시간을 MM:SS 형식으로 화면에 표시
function renderTime() {
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  timeDisplay.textContent = `${mm}:${ss}`;
}

// 시작 버튼: 타이머 시작
function startTimer() {
  // 이미 동작 중이면 중복 실행 방지
  if (timerId !== null) return;

  timerId = setInterval(() => {
    if (remainingSeconds > 0) {
      remainingSeconds -= 1;
      renderTime();
    } else {
      // 0초 도달 시 자동 정지
      stopTimer();
    }
  }, 1000);
}

// 정지 버튼: 타이머 정지
function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

// 초기화 버튼: 타이머 정지 후 설정된 시간으로 리셋
function resetTimer() {
  stopTimer();
  remainingSeconds = getConfiguredSeconds();
  renderTime();
}

// 현재 시각을 HH:MM:SS 형식으로 표시
const currentTime = document.getElementById("currentTime");

function renderCurrentTime() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const ss = String(now.getSeconds()).padStart(2, "0");
  currentTime.textContent = `${hh}:${mm}:${ss}`;
}

// 매초 현재 시각 갱신
renderCurrentTime();
setInterval(renderCurrentTime, 1000);

// 초기 화면 표시
renderTime();
