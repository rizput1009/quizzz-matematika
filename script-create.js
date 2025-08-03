let questions = [];

function addQuestion() {
  const q = document.getElementById("input-question").value.trim();
  const A = document.getElementById("optA").value.trim();
  const B = document.getElementById("optB").value.trim();
  const C = document.getElementById("optC").value.trim();
  const D = document.getElementById("optD").value.trim();
  const correct = document.getElementById("correct-answer").value;
  const explanation = document.getElementById("explanation").value.trim();

  if (!q || !A || !B || !C || !D || !correct || !explanation) {
    alert("Harap isi semua kolom!");
    return;
  }

  questions.push({
    question: q,
    answers: [
      { text: A, correct: correct === "A" },
      { text: B, correct: correct === "B" },
      { text: C, correct: correct === "C" },
      { text: D, correct: correct === "D" },
    ],
    explanation: explanation
  });

  // Kosongkan isian
  document.getElementById("input-question").value = "";
  document.getElementById("optA").value = "";
  document.getElementById("optB").value = "";
  document.getElementById("optC").value = "";
  document.getElementById("optD").value = "";
  document.getElementById("correct-answer").value = "";
  document.getElementById("explanation").value = "";

  alert("Soal ditambahkan!");
}

function generateLink() {
  if (questions.length === 0) {
    alert("Tambahkan minimal 1 soal terlebih dahulu.");
    return;
  }

  const data = encodeURIComponent(btoa(JSON.stringify(questions)));
  const link = `${window.location.origin}/quiz.html?data=${data}`;
  document.getElementById("generated-link").value = link;
  document.getElementById("link-box").classList.remove("hidden");
}
