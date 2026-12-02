const exercises = [
  {
    type: "case segment",
    prompt: "Click the Dativ segment.",
    deSentence: "Der Mann gibt dem Kind den Ball.",
    enSentence: "The man gives the child the ball.",
    options: ["Der Mann", "dem Kind", "den Ball"],
    answer: "dem Kind",
    explanation: "Dativ often marks the receiver (to/for whom).",
  },
  {
    type: "case segment",
    prompt: "Click the Akkusativ segment.",
    deSentence: "Die Frau liest dem Sohn das Buch vor.",
    enSentence: "The woman reads the son the book.",
    options: ["Die Frau", "dem Sohn", "das Buch"],
    answer: "das Buch",
    explanation: "Akkusativ is often the direct object (what is acted on).",
  },
  {
    type: "case segment",
    prompt: "Click the Nominativ segment.",
    deSentence: "Der Hund jagt die Katze.",
    enSentence: "The dog chases the cat.",
    options: ["Der Hund", "die Katze"],
    answer: "Der Hund",
    explanation: "Nominativ is the subject (who performs the action).",
  },
  {
    type: "article fill",
    prompt: "Choose the missing article.",
    deSentence: "__ Hund jagt die Katze.",
    enSentence: "The dog chases the cat.",
    options: ["Der", "Den", "Dem", "Des"],
    answer: "Der",
    explanation: "Subject is Nominativ masculine singular: der.",
  },
  {
    type: "article fill",
    prompt: "Choose the missing article.",
    deSentence: "Ich helfe __ Mann.",
    enSentence: "I help the man.",
    options: ["den", "dem", "des", "der"],
    answer: "dem",
    explanation: "The verb 'helfen' takes Dativ: dem Mann.",
  },
  {
    type: "article fill",
    prompt: "Choose the missing article.",
    deSentence: "Wir sehen __ Lehrer.",
    enSentence: "We see the teacher.",
    options: ["den", "dem", "der", "des"],
    answer: "den",
    explanation: "Direct object masculine singular is Akkusativ: den.",
  },
  {
    type: "article fill",
    prompt: "Choose the missing article.",
    deSentence: "Das ist das Auto __ Lehrers.",
    enSentence: "That is the teacher's car.",
    options: ["den", "dem", "des", "der"],
    answer: "des",
    explanation: "Genitiv masculine singular for possession: des Lehrers.",
  },
  {
    type: "role mapping",
    prompt: "Which German segment means 'the child's' (possession)?",
    deSentence: "Die Tasche des Kindes ist blau.",
    enSentence: "The child's bag is blue.",
    options: ["Die Tasche", "des Kindes", "ist blau"],
    answer: "des Kindes",
    explanation: "Genitiv expresses possession: whose? des Kindes.",
  },
  {
    type: "role mapping",
    prompt: "Which German segment is the indirect object (to whom)?",
    deSentence: "Die Mutter gibt der Tochter ein Geschenk.",
    enSentence: "The mother gives the daughter a gift.",
    options: ["Die Mutter", "der Tochter", "ein Geschenk"],
    answer: "der Tochter",
    explanation: "Dativ often marks the indirect object: der Tochter.",
  },
  {
    type: "role mapping",
    prompt: "Which German segment is the direct object?",
    deSentence: "Der Student schreibt den Brief.",
    enSentence: "The student writes the letter.",
    options: ["Der Student", "schreibt", "den Brief"],
    answer: "den Brief",
    explanation: "Akkusativ marks the direct object: den Brief.",
  },
];

const scoreEl = document.getElementById("score");
const roundEl = document.getElementById("round");
const typeEl = document.getElementById("exercise-type");
const promptEl = document.getElementById("prompt");
const deEl = document.getElementById("de-sentence");
const enEl = document.getElementById("en-sentence");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");

let score = 0;
let round = 1;
let current = null;
let answered = false;
let bag = [];

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function nextExercise() {
  if (bag.length === 0) bag = shuffle(exercises);
  current = bag.pop();
  answered = false;
  nextBtn.disabled = true;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  renderCurrent();
}

function renderCurrent() {
  typeEl.textContent = `Exercise: ${current.type}`;
  promptEl.textContent = current.prompt;
  deEl.textContent = `🇩🇪 ${current.deSentence}`;
  enEl.textContent = `🇬🇧 ${current.enSentence}`;
  optionsEl.innerHTML = "";

  current.options.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = choice;
    button.addEventListener("click", () => submit(choice));
    optionsEl.appendChild(button);
  });
}

function submit(choice) {
  if (answered) return;
  answered = true;
  const correct = choice === current.answer;

  if (correct) {
    score += 1;
    feedbackEl.textContent = `✅ Correct. ${current.explanation}`;
    feedbackEl.classList.add("ok");
  } else {
    feedbackEl.textContent = `❌ Not quite. Correct answer: "${current.answer}". ${current.explanation}`;
    feedbackEl.classList.add("bad");
  }

  scoreEl.textContent = String(score);
  nextBtn.disabled = false;
  optionsEl.querySelectorAll("button").forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === current.answer) btn.style.borderColor = "#22c55e";
  });
}

nextBtn.addEventListener("click", () => {
  round += 1;
  roundEl.textContent = String(round);
  nextExercise();
});

nextExercise();
