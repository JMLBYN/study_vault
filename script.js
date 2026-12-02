
const missions = [
  {
    id: 1,
    zone: "vector",
    title: "Parallelogram Law of Vectors",
    desc: "Prove the resultant magnitude and direction of two vectors.",
    tag: "VECTOR / PROOF"
  },
  {
    id: 2,
    zone: "vector",
    title: "Dot & Cross Product",
    desc: "Explain scalar product and vector product with diagrams.",
    tag: "VECTOR / THEORY"
  },
  {
    id: 3,
    zone: "motion",
    title: "Equation of Motion",
    desc: "Derive s = ut + ½at².",
    tag: "KINEMATICS / PROOF"
  },
  {
    id: 4,
    zone: "motion",
    title: "Projectile & Circular Motion",
    desc: "Maximum range, v = ωr and circular arc length.",
    tag: "MOTION / SHORT Q&A"
  },
  {
    id: 5,
    zone: "motion",
    title: "Centripetal Force",
    desc: "Prove F = mv²/r.",
    tag: "MOTION / PROOF"
  },
  {
    id: 6,
    zone: "motion",
    title: "Projectile Trajectory",
    desc: "Show that the path of a projectile is a parabola.",
    tag: "MOTION / PROOF"
  },
  {
    id: 7,
    zone: "motion",
    title: "Conservation of Momentum",
    desc: "State and prove the law of conservation of momentum.",
    tag: "MOTION / PROOF"
  },
  {
    id: 8,
    zone: "gravity",
    title: "Gravity Inside Earth",
    desc: "Derive g′ = g(1 − h/R).",
    tag: "GRAVITATION / PROOF"
  },
  {
    id: 9,
    zone: "gravity",
    title: "Escape Velocity",
    desc: "Define escape velocity and derive its expression.",
    tag: "GRAVITATION / PROOF"
  }
];

const formulas = [
  {
    tag: "VECTOR / RESULTANT",
    formula: "R = √(P² + Q² + 2PQ cos α)",
    detail: "The magnitude of the resultant of two vectors P and Q with angle α between them."
  },
  {
    tag: "VECTOR / DIRECTION",
    formula: "tan θ = Q sin α / (P + Q cos α)",
    detail: "Gives the angle of the resultant with vector P."
  },
  {
    tag: "KINEMATICS / DISPLACEMENT",
    formula: "s = ut + ½at²",
    detail: "Displacement under constant acceleration."
  },
  {
    tag: "CIRCULAR MOTION",
    formula: "v = ωr",
    detail: "Linear velocity equals angular velocity multiplied by radius."
  },
  {
    tag: "CENTRIPETAL FORCE",
    formula: "F = mv² / r",
    detail: "The inward force required for circular motion."
  },
  {
    tag: "GRAVITATION / DEPTH",
    formula: "g′ = g(1 − h/R)",
    detail: "Acceleration due to gravity at depth h inside Earth, under the uniform-density model used in the notes."
  },
  {
    tag: "ESCAPE VELOCITY",
    formula: "ve = √(2gR)",
    detail: "Minimum launch speed needed to escape Earth's gravitational attraction in the idealized derivation."
  }
];

const challenges = [
  {
    question: "What is the formula for linear velocity in circular motion?",
    options: ["v = ωr", "v = u + at", "F = ma", "s = ut"],
    answer: 0,
    explain: "Correct! Linear velocity is v = ωr."
  },
  {
    question: "When is the range of a projectile maximum on level ground?",
    options: ["30°", "45°", "60°", "90°"],
    answer: 1,
    explain: "Correct! Maximum range occurs at 45° in the ideal case."
  },
  {
    question: "What does the dot product produce?",
    options: ["A vector", "A scalar", "A force", "An acceleration"],
    answer: 1,
    explain: "Correct! The dot product produces a scalar."
  },
  {
    question: "Which formula represents centripetal force?",
    options: ["mv/r", "mr/v²", "mv²/r", "mvr"],
    answer: 2,
    explain: "Correct! F = mv²/r."
  },
  {
    question: "What is the shape of a projectile's path?",
    options: ["Circle", "Straight line", "Parabola", "Triangle"],
    answer: 2,
    explain: "Correct! The projectile follows a parabolic path."
  },
  {
    question: "What is the expression for escape velocity?",
    options: ["√(gR)", "√(2gR)", "2gR", "g/R"],
    answer: 1,
    explain: "Correct! ve = √(2gR)."
  }
];

const missionGrid = document.getElementById("missionGrid");
const formulaGrid = document.getElementById("formulaGrid");

let completed = JSON.parse(localStorage.getItem("physicsCompleted") || "[]");

function renderMissions(filter = "all") {
  missionGrid.innerHTML = "";

  missions
    .filter(m => filter === "all" || m.zone === filter)
    .forEach(m => {
      const done = completed.includes(m.id);

      const card = document.createElement("article");
      card.className = `mission-card ${done ? "done" : ""}`;

      card.innerHTML = `
        <small>${m.tag}</small>
        <h3>${String(m.id).padStart(2, "0")} / ${m.title}</h3>
        <p>${m.desc}</p>
        <button>${done ? "✓ COMPLETED" : "MARK COMPLETE +"}</button>
      `;

      card.querySelector("button").addEventListener("click", () => {
        if (completed.includes(m.id)) {
          completed = completed.filter(id => id !== m.id);
        } else {
          completed.push(m.id);
        }

        localStorage.setItem("physicsCompleted", JSON.stringify(completed));
        renderMissions(filter);
        updateProgress();
      });

      missionGrid.appendChild(card);
    });
}

function updateProgress() {
  const count = completed.length;
  const percent = (count / missions.length) * 100;

  document.getElementById("progressText").textContent =
    `${count} / ${missions.length} COMPLETED`;

  document.getElementById("progressFill").style.width = `${percent}%`;
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    renderMissions(button.dataset.filter);
  });
});

document.querySelectorAll("[data-zone]").forEach(link => {
  link.addEventListener("click", () => {
    const zone = link.dataset.zone;

    document.querySelectorAll(".filter").forEach(b => {
      b.classList.toggle("active", b.dataset.filter === zone);
    });

    renderMissions(zone);
  });
});

function renderFormulas() {
  formulas.forEach(f => {
    const card = document.createElement("article");
    card.className = "formula-card";

    card.innerHTML = `
      <small>${f.tag}</small>
      <h3>${f.formula}</h3>
      <p>${f.detail}</p>
    `;

    card.addEventListener("click", () => {
      card.classList.toggle("open");
    });

    formulaGrid.appendChild(card);
  });
}

// RANDOM PHYSICS CHALLENGE
let currentChallenge = null;
let challengeAnswered = false;

function newChallenge() {
  currentChallenge = challenges[
    Math.floor(Math.random() * challenges.length)
  ];

  challengeAnswered = false;

  document.getElementById("challengeNumber").textContent =
    `QUESTION ${String(challenges.indexOf(currentChallenge) + 1).padStart(3, "0")}`;

  document.getElementById("challengeQuestion").textContent =
    currentChallenge.question;

  document.getElementById("challengeResult").textContent = "";

  const optionsBox = document.getElementById("challengeOptions");
  optionsBox.innerHTML = "";

  currentChallenge.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;

    button.addEventListener("click", () => {
      if (challengeAnswered) return;

      challengeAnswered = true;

      const correct = index === currentChallenge.answer;

      document.getElementById("challengeResult").textContent =
        correct ? `✓ ${currentChallenge.explain}` :
        `✕ Not quite! ${currentChallenge.explain}`;

      optionsBox.querySelectorAll("button").forEach(b => {
        b.disabled = true;
      });
    });

    optionsBox.appendChild(button);
  });
}

document.getElementById("nextChallenge").addEventListener("click", newChallenge);

// START EVERYTHING
renderMissions();
renderFormulas();
updateProgress();
newChallenge();
