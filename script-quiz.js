let questions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswers = [];
let answerDetails = [];

function loadQuestions() {
  const params = new URLSearchParams(window.location.search);
  const data = params.get("data");

  if (data) {
    try {
      questions = JSON.parse(decodeURIComponent(atob(data)));
      return;
    } catch (e) {
      alert("Data soal di URL rusak atau tidak valid.");
    }
  }

  // Kalau tidak ada data di URL, coba ambil dari localStorage
  const local = localStorage.getItem("savedQuestions");
  if (local) {
    const rawQuestions = JSON.parse(local);

    // Ubah format agar cocok dengan script-quiz.js
    questions = rawQuestions.map((q) => ({
      question: q.question,
      explanation: q.explanation,
      answers: [
        { text: q.options.A, correct: q.correctAnswer === "A" },
        { text: q.options.B, correct: q.correctAnswer === "B" },
        { text: q.options.C, correct: q.correctAnswer === "C" },
        { text: q.options.D, correct: q.correctAnswer === "D" },
      ],
    }));
  }
}

function startQuiz() {
  loadQuestions();
  if (questions.length === 0) {
    alert("❌ Tidak ada soal tersedia.\nSilakan buat soal dulu lewat menu 'Buat Soal'.");
    return;
  }
  document.getElementById("quiz-box").classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[currentIndex];
  document.getElementById("question-text").innerText = q.question;

  const answerBox = document.getElementById("answer-buttons");
  answerBox.innerHTML = "";
  document.getElementById("next-btn").classList.add("hidden");

  q.answers.forEach((ans) => {
    const btn = document.createElement("button");
    btn.innerText = ans.text;
    btn.classList.add("btn");
    btn.addEventListener("click", () => selectAnswer(btn, ans.correct));
    answerBox.appendChild(btn);
  });
}

function selectAnswer(button, correct) {
  const allButtons = document.querySelectorAll(".btn");
  const selectedText = button.innerText;

  const index = questions[currentIndex].answers.findIndex(
    (a) => a.text === selectedText
  );
  const selectedLetter = ["A", "B", "C", "D"][index];
  selectedAnswers.push(selectedLetter);

  answerDetails.push({
    question: questions[currentIndex].question,
    selected: selectedLetter,
    correct: correct,
  });

  if (correct) score += 10;

  allButtons.forEach((btn) => {
    btn.disabled = true;
    const isCorrect = questions[currentIndex].answers.find(
      (a) => a.text === btn.innerText
    ).correct;
    if (isCorrect) btn.classList.add("correct");
    else if (btn === button) btn.classList.add("wrong");
  });

  if (!correct) {
    const exp = questions[currentIndex].explanation || "Tidak ada penjelasan.";
    const expBox = document.createElement("div");
    expBox.style.marginTop = "10px";
    expBox.style.padding = "10px";
    expBox.style.background = "#fff3cd";
    expBox.style.border = "1px solid #ffeeba";
    expBox.style.borderRadius = "5px";
    expBox.innerText = "❌ Salah. " + exp;
    document.getElementById("answer-buttons").appendChild(expBox);
  }

  document.getElementById("next-btn").classList.remove("hidden");
}

document.getElementById("next-btn").addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz-box").classList.add("hidden");
  document.getElementById("result").classList.remove("hidden");

  const count = { A: 0, B: 0, C: 0, D: 0 };
  selectedAnswers.forEach((letter) => count[letter]++);

  const summary =
    `📊 Rangkuman Pilihan:\n` +
    `A: ${count.A} kali\n` +
    `B: ${count.B} kali\n` +
    `C: ${count.C} kali\n` +
    `D: ${count.D} kali`;

  let detailSummary = `\n\n📋 Rincian Jawaban:\n`;
  answerDetails.forEach((ans, i) => {
    detailSummary += `No ${i + 1}: Pilih ${ans.selected} - ${ans.correct ? "✅ Benar" : "❌ Salah"}\n`;
  });

  document.getElementById("score-text").innerText = `🎉 Skormu: ${score}\n\n${summary}${detailSummary}`;
}

// Reset jika diperlukan (tidak dipakai sekarang)
function restart() {
  currentIndex = 0;
  score = 0;
  questions = [];
  selectedAnswers = [];
  answerDetails = [];
  document.getElementById("result").classList.add("hidden");
  document.getElementById("quiz-box").classList.remove("hidden");
  showQuestion();
}

// Jalankan saat halaman dibuka
window.onload = startQuiz;
