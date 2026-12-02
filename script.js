
/* =================================
   QUANTUM ZONE - PHYSICS SYSTEM
================================= */

// PHYSICS MISSION DATA
const missions = [
  {
    id: 1,
    zone: "vector",
    title: "Parallelogram Law of Vectors",
    desc: "Prove the resultant magnitude and direction of two vectors.",
    type: "PROOF"
  },
  {
    id: 2,
    zone: "vector",
    title: "Dot & Cross Product",
    desc: "Explain scalar product and vector product with diagrams.",
    type: "THEORY"
  },
  {
    id: 3,
    zone: "motion",
    title: "Equation of Motion",
    desc: "Derive the equation s = ut + ½at².",
    type: "PROOF"
  },
  {
    id: 4,
    zone: "motion",
    title: "Projectile & Circular Motion",
    desc: "Maximum range, v = ωr and circular arc length.",
    type: "SHORT QUESTIONS"
  },
  {
    id: 5,
    zone: "motion",
    title: "Centripetal Force",
    desc: "Prove F = mv²/r.",
    type: "PROOF"
  },
  {
    id: 6,
    zone: "motion",
    title: "Projectile Trajectory",
    desc: "Show that a projectile follows a parabolic path.",
    type: "PROOF"
  },
  {
    id: 7,
    zone: "motion",
    title: "Conservation of Momentum",
    desc: "State and prove the law of conservation of momentum.",
    type: "PROOF"
  },
  {
    id: 8,
    zone: "gravity",
    title: "Gravity Inside Earth",
    desc: "Derive g′ = g(1 − h/R).",
    type: "PROOF"
  },
  {
    id: 9,
    zone: "gravity",
    title: "Escape Velocity",
    desc: "Define escape velocity and derive its expression.",
    type: "PROOF"
  }
];

// FORMULA DATA
const formulas = [
  {
    category: "VECTOR / RESULTANT",
    formula: "R = √(P² + Q² + 2PQ cos α)",
    explanation: "The magnitude of the resultant of two vectors P and Q with angle α between them."
  },
  {
    category: "VECTOR / DIRECTION",
    formula: "tan θ = Q sin α / (P + Q cos α)",
    explanation: "The direction of the resultant vector relative to vector P."
  },
  {
    category: "DOT PRODUCT",
    formula: "A · B = AB cos θ",
    explanation: "The scalar product of two vectors."
  },
  {
    category: "CROSS PRODUCT",
    formula: "A × B = AB sin θ n̂",
    explanation: "The vector product. Its direction is perpendicular to the plane of the two vectors."
  },
  {
    category: "MOTION / DISPLACEMENT",
    formula: "s = ut + ½at²",
    explanation: "Displacement of a body moving with constant acceleration."
  },
  {
    category: "CIRCULAR MOTION",
    formula: "v = ωr",
    explanation: "Linear velocity equals angular velocity multiplied by radius."
  },
  {
    category: "CENTRIPETAL FORCE",
    formula: "F = mv²/r",
    explanation: "The inward force required for circular motion."
  },
  {
    category: "GRAVITY / DEPTH",
    formula: "g′ = g(1 − h/R)",
    explanation: "Acceleration due to gravity at depth h inside Earth, using the uniform-density model in the notes."
  },
  {
    category: "ESCAPE VELOCITY",
    formula: "ve = √(2gR)",
    explanation: "The escape velocity expression derived in the notes."
  }
];

// QUIZ DATA
const questions = [
  {
    question: "What is the formula for linear velocity in circular motion?",
    options: ["v = ωr", "v = u + at", "F = ma", "s = ut"],
    answer: 0,
    explanation: "Linear velocity is v = ωr."
  },
  {
    question: "At what angle is projectile range maximum?",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explanation: "According to the notes, maximum range occurs at 45°."
  },
  {
    question: "What does the dot product produce?",
    options: ["A vector", "A scalar", "A force", "An acceleration"],
    answer: 1,
    explanation: "Dot product produces a scalar quantity."
  },
  {
    question: "Which formula represents centripetal force?",
    options: ["mv/r", "mr/v²", "mv²/r", "mvr"],
    answer: 2,
    explanation: "Centripetal force is F = mv²/r."
  },
  {
    question: "What is the shape of a projectile's path?",
    options: ["Circle", "Straight line", "Parabola", "Triangle"],
    answer: 2,
    explanation: "The projectile follows a parabolic path."
  },
  {
    question: "What is the escape velocity expression in the notes?",
    options: ["√(gR)", "√(2gR)", "2gR", "g/R"],
    answer: 1,
    explanation: "The expression is ve = √(2gR)."
  },
  {
    question: "Which law is used in the momentum proof?",
    options: [
      "Newton's first law",
      "Newton's second law",
      "Newton's third law",
      "Hooke's law"
    ],
    answer: 2,
    explanation: "The proof uses Newton's third law."
  },
  {
    question: "What is the formula for displacement under constant acceleration?",
    options: [
      "s = ut + ½at²",
      "F = ma",
      "v = ωr",
      "g = GM/R"
    ],
    answer: 0,
    explanation: "The equation is s = ut + ½at²."
  }
];


/* =================================
   SAFE PROGRESS STORAGE
================================= */

let completed = [];

try {
  const saved = JSON.parse(
    localStorage.getItem("quantumPhysicsProgress") || "[]"
  );

  if (Array.isArray(saved)) {
    completed = saved.filter(id =>
      missions.some(mission => mission.id === id)
    );
  }
} catch (error) {
  completed = [];
}


/* =================================
   RENDER MISSION CARDS
================================= */

const missionGrid = document.getElementById("missionGrid");

function renderMissions(filter = "all") {

  missionGrid.innerHTML = "";

  const filtered = missions.filter(mission =>
    filter === "all" || mission.zone === filter
  );

  filtered.forEach(mission => {

    const isCompleted = completed.includes(mission.id);

    const card = document.createElement("article");

    card.className =
      `mission-card ${isCompleted ? "completed" : ""}`;

    const tag = document.createElement("span");
    tag.className = "mission-tag";
    tag.textContent =
      `${mission.zone.toUpperCase()} / ${mission.type}`;

    const heading = document.createElement("h3");
    heading.textContent =
      `${String(mission.id).padStart(2, "0")} / ${mission.title}`;

    const description = document.createElement("p");
    description.textContent = mission.desc;

    const button = document.createElement("button");

    button.innerHTML = isCompleted
      ? '<i class="fa-solid fa-check"></i> COMPLETED'
      : '<i class="fa-solid fa-plus"></i> MARK COMPLETE';

    button.addEventListener("click", () => {

      if (completed.includes(mission.id)) {
        completed = completed.filter(id => id !== mission.id);
      } else {
        completed.push(mission.id);
      }

      try {
        localStorage.setItem(
          "quantumPhysicsProgress",
          JSON.stringify(completed)
        );
      } catch (error) {
        console.warn("Progress could not be saved.");
      }

      renderMissions(filter);
      updateProgress();
    });

    card.append(tag, heading, description, button);
    missionGrid.appendChild(card);
  });
}


/* =================================
   PROGRESS BAR
================================= */

function updateProgress() {

  const total = missions.length;
  const count = completed.length;
  const percentage = (count / total) * 100;

  document.getElementById("progressText").textContent =
    `${count} / ${total} COMPLETE`;

  document.getElementById("progressFill").style.width =
    `${percentage}%`;
}


/* =================================
   MISSION FILTER BUTTONS
================================= */

document.querySelectorAll(".filter").forEach(button => {

  button.addEventListener("click", () => {

    document.querySelectorAll(".filter").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    renderMissions(button.dataset.filter);
  });
});


/* =================================
   TOPIC CARD BUTTONS
================================= */

document.querySelectorAll(".topic-card button").forEach(button => {

  button.addEventListener("click", () => {

    const filter = button.dataset.filter;

    document.querySelectorAll(".filter").forEach(item => {
      item.classList.toggle(
        "active",
        item.dataset.filter === filter
      );
    });

    renderMissions(filter);

    document.getElementById("missions").scrollIntoView({
      behavior: "smooth"
    });
  });
});


/* =================================
   FORMULA REACTOR
================================= */

const formulaGrid = document.getElementById("formulaGrid");

function renderFormulas() {

  formulaGrid.innerHTML = "";

  formulas.forEach(formula => {

    const card = document.createElement("article");
    card.className = "formula-card";

    const category = document.createElement("small");
    category.textContent = formula.category;

    const heading = document.createElement("h3");
    heading.textContent = formula.formula;

    const explanation = document.createElement("p");
    explanation.textContent = formula.explanation;

    card.append(category, heading, explanation);

    card.addEventListener("click", () => {
      card.classList.toggle("open");
    });

    formulaGrid.appendChild(card);
  });
}


/* =================================
   RANDOM PHYSICS QUIZ
================================= */

let currentQuestion = null;
let questionNumber = 0;
let answered = false;
let previousQuestion = -1;

function newQuiz() {

  let index;

  do {
    index = Math.floor(Math.random() * questions.length);
  } while (questions.length > 1 && index === previousQuestion);

  previousQuestion = index;
  currentQuestion = questions[index];

  answered = false;
  questionNumber++;

  document.getElementById("quizCount").textContent =
    `CHALLENGE ${String(questionNumber).padStart(3, "0")}`;

  document.getElementById("quizQuestion").textContent =
    currentQuestion.question;

  document.getElementById("quizFeedback").textContent = "";

  const optionsBox = document.getElementById("quizOptions");
  optionsBox.innerHTML = "";

  currentQuestion.options.forEach((option, index) => {

    const button = document.createElement("button");

    button.textContent =
      `${String.fromCharCode(65 + index)}. ${option}`;

    button.addEventListener("click", () => {

      if (answered) return;

      answered = true;

      const correct = index === currentQuestion.answer;

      if (correct) {
        button.classList.add("correct");
        document.getElementById("quizFeedback").textContent =
          `✓ CORRECT! ${currentQuestion.explanation}`;
      } else {
        button.classList.add("incorrect");

        const correctButton = optionsBox.children[
          currentQuestion.answer
        ];

        correctButton.classList.add("correct");

        document.getElementById("quizFeedback").textContent =
          `✕ NOT QUITE! ${currentQuestion.explanation}`;
      }

      optionsBox.querySelectorAll("button").forEach(item => {
        item.disabled = true;
      });
    });

    optionsBox.appendChild(button);
  });
}

document.getElementById("nextQuiz").addEventListener(
  "click",
  newQuiz
);


/* =================================
   FLOATING PARTICLES
================================= */

const particleContainer = document.getElementById("particles");

function createParticles() {

  // Keep the animation light on mobile.
  const amount = window.innerWidth <= 600 ? 14 : 28;

  particleContainer.innerHTML = "";

  for (let i = 0; i < amount; i++) {

    const particle = document.createElement("span");
    particle.className = "particle";

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration =
      `${8 + Math.random() * 15}s`;

    particle.style.animationDelay =
      `${Math.random() * -20}s`;

    particle.style.opacity =
      `${0.2 + Math.random() * 0.5}`;

    particleContainer.appendChild(particle);
  }
}


/* =================================
   INITIALIZE EVERYTHING
================================= */

renderMissions();
renderFormulas();
updateProgress();
newQuiz();
createParticles();

console.log("QUANTUM ZONE SYSTEM ONLINE");
