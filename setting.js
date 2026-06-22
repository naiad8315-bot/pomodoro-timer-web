// localStorage 저장 키 (메인 페이지와 공유)
const STORAGE_KEY = "pomodoroMinutes";

const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const timerInput = document.getElementById("timerInput");
const saveBtn = document.getElementById("saveBtn");

// 저장된 값이 있으면 입력칸에 미리 표시
const savedMinutes = localStorage.getItem(STORAGE_KEY);
if (savedMinutes !== null) {
  timerInput.value = savedMinutes;
}

// 입력값이 비어 있으면 저장 버튼 비활성화
function updateSaveButtonState() {
  saveBtn.disabled = timerInput.value.trim() === "";
}

timerInput.addEventListener("input", updateSaveButtonState);
updateSaveButtonState();

// 설정 완료: 유효성 검사 후 저장하고 메인 페이지로 이동
saveBtn.addEventListener("click", () => {
  const value = timerInput.value.trim();

  // 비어 있으면 저장 불가
  if (value === "") return;

  const minutes = Number(value);

  // 1분 이상, 60분 이하만 허용
  if (!Number.isInteger(minutes) || minutes < MIN_MINUTES || minutes > MAX_MINUTES) {
    alert(`타이머 시간은 ${MIN_MINUTES}분 이상 ${MAX_MINUTES}분 이하로만 설정할 수 있습니다.`);
    return;
  }

  // 새로고침에도 유지되도록 localStorage에 저장
  localStorage.setItem(STORAGE_KEY, String(minutes));

  // 메인 페이지로 이동 (즉시 반영)
  location.href = "index.html";
});
