let words = [
  "bố", "mẹ", "anh", "chị", "em", "bạn", "học", "sinh", "viên", "trường", "đại", "học",
  "giáo", "viên", "lớp", "học", "kêu", "chào", "bạn", "hôm", "nay", "là", "ngày", "đẹp", "trời", "học",
  "gõ", "phím", "nhanh", "chậm", "chính", "xác", "vui", "vẻ", "vượt", "qua", "thử", "thách",
  "ngẫu", "nhiên", "thời", "gian", "đếm", "ngược", "màn", "hình", "bàn", "phím", "bài", "kiểm", "tra",
  "điểm", "số", "kết", "quả", "hiển", "thị", "cửa", "sổ", "kỹ", "năng", "công", "nghệ", "thông", "tin",
  "lập", "trình","ứng", "dụng", "di", "động", "máy", "tính", "bảng", "điện", "thoại",
];

let currentWord = 0;
let correctWords = 0;
let timeLeft = 60;
let timerStarted = false;
let countdown; 

let wordContainer = document.querySelector(".word-container");
let inputBox = document.querySelector(".input-box");
let timeDisplay = document.querySelector(".time");
let resultDisplay = document.querySelector(".result");

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function taoTuNgauNhien() {
  wordContainer.innerHTML = "";
  let shuffled = shuffle([...words]);

  for (let i = 0; i < 30; i++) {
    let span = document.createElement("span");
    span.textContent = shuffled[i] + " ";
    if (i === 0) span.classList.add("highlight");
    wordContainer.appendChild(span);
  }
}

function demGio() {
  countdown = setInterval(() => {
    timeLeft--;

    if (timeLeft <= 0) {
      clearInterval(countdown);
      timeDisplay.textContent = "Thời gian: 0s";
      inputBox.disabled = true;
      ketQua();
    } else {
      timeDisplay.textContent = `Thời gian: ${timeLeft}s`;
    }
  }, 1000);
}

function ketQua() {
  resultDisplay.textContent = `Bạn đã gõ đúng ${correctWords} từ trong 60 giây.`;
}

inputBox.addEventListener("input", () => {  
  let wordSpans = wordContainer.querySelectorAll("span");
  let currentWordText = wordSpans[currentWord].textContent.trim();
  let typedWord = inputBox.value.trim();

  if (!timerStarted && typedWord.length > 0) {  
    timerStarted = true;
    demGio();
  }


  if (inputBox.value.endsWith(" ")) {    
    if (typedWord === currentWordText) {
      wordSpans[currentWord].style.color = "green";
      correctWords++;
    } else {
      wordSpans[currentWord].style.color = "red";
    }

    wordSpans[currentWord].classList.remove("highlight");
    currentWord++;

    if (currentWord < wordSpans.length) {
      wordSpans[currentWord].classList.add("highlight");
    } else {
  
      currentWord = 0;    
      taoTuNgauNhien();
    }

    inputBox.value = "";
  }
});

taoTuNgauNhien();
timeDisplay.textContent = `Thời gian: ${timeLeft}s`;
