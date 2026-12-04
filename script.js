/* ==========================================
   QUANTUM ZONE — TEXT ANIMATION SYSTEM
========================================== */

// HERO TYPEWRITER
const autoText = document.getElementById("autoText");

const messages = [
  "Explore the laws of motion.",
  "Understand vectors. Master physics.",
  "Your next challenge starts here.",
  "Welcome to Quantum Zone.",
  "Learn. Practice. Conquer."
];

let messageIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeWriter() {
  if (!autoText) return;

  const currentMessage = messages[messageIndex];

  if (!deleting) {
    autoText.textContent = currentMessage.slice(0, characterIndex + 1);
    characterIndex++;

    if (characterIndex === currentMessage.length) {
      deleting = true;
      setTimeout(typeWriter, 1700);
      return;
    }
  } else {
    autoText.textContent = currentMessage.slice(0, characterIndex - 1);
    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;
      messageIndex = (messageIndex + 1) % messages.length;
    }
  }

  setTimeout(typeWriter, deleting ? 35 : 65);
}

typeWriter();


/* ==========================================
   SCROLL TEXT REVEAL
========================================== */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -35px 0px"
  });

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 90}ms`;
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => element.classList.add("visible"));
}


/* ==========================================
   FLOATING BACKGROUND PARTICLES
========================================== */

const particleContainer = document.getElementById("particles");

if (particleContainer && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (let i = 0; i < 35; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";

    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${8 + Math.random() * 15}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;

    particleContainer.appendChild(particle);
  }
}


/* ==========================================
   PHYSICS MCQ QUIZ
   These are sample practice questions.
   Replace their text with your PDF questions
   when you want the quiz to match your notes.
========================================== */

const questions = [
  {
    q: "পদার্থবিজ্ঞানের প্রধান আলোচ্য বিষয় কী?",
    options: ["পদার্থ ও শক্তি", "শুধু উদ্ভিদ", "শুধু প্রাণী", "শুধু ভাষা"],
    answer: 0
  },
  {
    q: "দৈর্ঘ্যের SI একক কোনটি?",
    options: ["সেকেন্ড", "মিটার", "কিলোগ্রাম", "অ্যাম্পিয়ার"],
    answer: 1
  },
  {
    q: "সময়ের SI একক কী?",
    options: ["মিটার", "নিউটন", "সেকেন্ড", "জুল"],
    answer: 2
  },
  {
    q: "ভরের SI একক কোনটি?",
    options: ["কিলোগ্রাম", "মিটার", "সেকেন্ড", "ওয়াট"],
    answer: 0
  },
  {
    q: "বেগের SI একক কী?",
    options: ["m/s", "m/s²", "kg/m", "N/m"],
    answer: 0
  },
  {
    q: "ত্বরণের SI একক কোনটি?",
    options: ["m", "m/s", "m/s²", "kg"],
    answer: 2
  },
  {
    q: "বল-এর SI একক কী?",
    options: ["জুল", "নিউটন", "ওয়াট", "পাস্কাল"],
    answer: 1
  },
  {
    q: "নিউটনের প্রথম সূত্র কোন ধারণার সঙ্গে সম্পর্কিত?",
    options: ["জড়তা", "শক্তি", "তাপ", "চাপ"],
    answer: 0
  },
  {
    q: "নিউটনের দ্বিতীয় সূত্রের গাণিতিক রূপ কোনটি?",
    options: ["F = ma", "P = VI", "V = IR", "W = Fs²"],
    answer: 0
  },
  {
    q: "নিউটনের তৃতীয় সূত্র কী নির্দেশ করে?",
    options: ["শক্তি সংরক্ষণ", "ক্রিয়া ও প্রতিক্রিয়া", "মহাকর্ষ", "তাপীয় প্রসারণ"],
    answer: 1
  },
  {
    q: "কাজের SI একক কী?",
    options: ["নিউটন", "জুল", "ওয়াট", "মিটার"],
    answer: 1
  },
  {
    q: "ক্ষমতার SI একক কোনটি?",
    options: ["জুল", "নিউটন", "ওয়াট", "কুলম্ব"],
    answer: 2
  },
  {
    q: "শক্তির SI একক কী?",
    options: ["জুল", "পাস্কাল", "অ্যাম্পিয়ার", "ভোল্ট"],
    answer: 0
  },
  {
    q: "স্কেলার রাশির উদাহরণ কোনটি?",
    options: ["বল", "বেগ", "দ্রুতি", "সরণ"],
    answer: 2
  },
  {
    q: "ভেক্টর রাশির উদাহরণ কোনটি?",
    options: ["সময়", "ভর", "তাপমাত্রা", "বল"],
    answer: 3
  },
  {
    q: "সরণের ক্ষেত্রে কোনটি প্রয়োজন?",
    options: ["শুধু মান", "মান ও দিক", "শুধু সময়", "শুধু ভর"],
    answer: 1
  },
  {
    q: "দ্রুতি কী ধরনের রাশি?",
    options: ["ভেক্টর", "স্কেলার", "মৌলিক বল", "মাত্রাহীন"],
    answer: 1
  },
  {
    q: "বেগ কী ধরনের রাশি?",
    options: ["স্কেলার", "ভেক্টর", "মাত্রাহীন", "কোনোটিই নয়"],
    answer: 1
  },
  {
    q: "মহাকর্ষীয় ত্বরণের আনুমানিক মান কত?",
    options: ["9.8 m/s²", "5 m/s", "20 m/s²", "1 m/s²"],
    answer: 0
  },
  {
    q: "ভরবেগের সূত্র কোনটি?",
    options: ["p = mv", "F = ma", "W = Fs", "P = W/t"],
    answer: 0
  },
  {
    q: "ঘনত্বের সূত্র কোনটি?",
    options: ["ভর × আয়তন", "ভর / আয়তন", "আয়তন / ভর", "বল / ক্ষেত্রফল"],
    answer: 1
  },
  {
    q: "চাপের SI একক কী?",
    options: ["পাস্কাল", "জুল", "ওয়াট", "নিউটন"],
    answer: 0
  },
  {
    q: "চাপ নির্ণয়ের সূত্র কোনটি?",
    options: ["বল / ক্ষেত্রফল", "ভর / আয়তন", "দূরত্ব / সময়", "কাজ / সময়"],
    answer: 0
  },
  {
    q: "একটি বস্তুর স্থিতিশক্তি কোন বিষয়ের ওপর নির্ভর করে?",
    options: ["উচ্চতা", "রং", "শব্দ", "আকৃতি মাত্র"],
    answer: 0
  },
  {
    q: "গতিশক্তির সূত্র কোনটি?",
    options: ["mgh", "½mv²", "ma", "Fs"],
    answer: 1
  },
  {
    q: "কম্পাঙ্কের SI একক কী?",
    options: ["হার্টজ", "মিটার", "সেকেন্ড", "নিউটন"],
    answer: 0
  },
  {
    q: "এক পূর্ণ কম্পনে যে সময় লাগে তাকে কী বলে?",
    options: ["কম্পাঙ্ক", "পর্যায়কাল", "বেগ", "ত্বরণ"],
    answer: 1
  }
];

const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function toBanglaNumber(number) {
  return String(number).replace(/[0-9]/g, digit => bengaliDigits[Number(digit)]);
}

const quizQuestion = document.getElementById("quizQuestion");
const quizOptions = document.getElementById("quizOptions");
const quizCount = document.getElementById("quizCount");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuiz = document.getElementById("nextQuiz");
const scoreDisplay = document.getElementById("scoreDisplay");
const quizProgress = document.getElementById("quizProgress");
const quizBox = document.querySelector(".quiz-box");

let currentQuestion = 0;
let score = 0;
let answered = false;

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function loadQuestion() {
  answered = false;

  const question = questions[currentQuestion];

  quizQuestion.textContent = question.q;
  quizCount.textContent =
    `প্রশ্ন ${toBanglaNumber(currentQuestion + 1)} / ${toBanglaNumber(questions.length)}`;

  quizProgress.style.width =
    `${(currentQuestion / questions.length) * 100}%`;

  quizFeedback.textContent = "";
  quizFeedback.className = "";

  nextQuiz.disabled = true;

  if (currentQuestion === questions.length - 1) {
    nextQuiz.innerHTML = 'ফলাফল দেখুন <i class="fa-solid fa-flag-checkered"></i>';
  } else {
    nextQuiz.innerHTML = 'পরের প্রশ্ন <i class="fa-solid fa-arrow-right"></i>';
  }

  const optionData = question.options.map((text, index) => ({
    text,
    isCorrect: index === question.answer
  }));

  const shuffledOptions = shuffleArray(optionData);

  quizOptions.innerHTML = "";

  shuffledOptions.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.textContent = `${["ক", "খ", "গ", "ঘ"][index]}. ${option.text}`;

    button.addEventListener("click", () => {
      selectAnswer(button, option.isCorrect);
    });

    quizOptions.appendChild(button);
  });

  quizBox.classList.remove("question-change");
  void quizBox.offsetWidth;
  quizBox.classList.add("question-change");
}


function selectAnswer(selectedButton, isCorrect) {
  if (answered) return;

  answered = true;

  const allOptions = document.querySelectorAll(".quiz-option");
  allOptions.forEach(button => button.disabled = true);

  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;

    awardXP(10);
    updateCombo(true);

    if (score === 1) {
      unlockAchievement("first-discovery", "FIRST DISCOVERY", "Your first correct answer!");
    }

  } else {
    selectedButton.classList.add("wrong");
    updateCombo(false);

    quizFeedback.textContent = "উত্তরটি সঠিক নয়। পরের প্রশ্নে চেষ্টা করো।";
    quizFeedback.className = "bad";

    const correctText = questions[currentQuestion].options[
      questions[currentQuestion].answer
    ];

    allOptions.forEach(button => {
      if (button.textContent.includes(correctText)) {
        button.classList.add("correct");
      }
    });
  }

  if (isCorrect) {
    quizFeedback.textContent = "সঠিক উত্তর! দারুণ করেছো।";
    quizFeedback.className = "good";
  }

  scoreDisplay.textContent = `স্কোর: ${toBanglaNumber(score)}`;
  quizProgress.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  nextQuiz.disabled = false;
}

function showResults() {
  quizCount.textContent = "QUIZ COMPLETED";
  quizProgress.style.width = "100%";

  quizQuestion.textContent =
    `তোমার স্কোর ${toBanglaNumber(score)} / ${toBanglaNumber(questions.length)}`;

  quizOptions.innerHTML = "";

  let message = "";

  if (score >= 23) {
    message = "অসাধারণ! তোমার প্রস্তুতি বেশ ভালো।";
  } else if (score >= 16) {
    message = "ভালো চেষ্টা! আরও কিছু অনুশীলন করো।";
  } else {
    message = "চিন্তা নেই। আবার অনুশীলন শুরু করো!";
  }

  quizFeedback.textContent = message;
  quizFeedback.className = "good";

  nextQuiz.disabled = false;
  nextQuiz.innerHTML = 'আবার শুরু <i class="fa-solid fa-rotate"></i>';
}

nextQuiz.addEventListener("click", () => {
  if (currentQuestion === questions.length - 1 && answered) {
    if (nextQuiz.textContent.includes("আবার শুরু")) {
      currentQuestion = 0;
      score = 0;
      scoreDisplay.textContent = "স্কোর: ০";
      loadQuestion();
      return;
    }

    showResults();
    return;
  }

  if (!answered) return;

  currentQuestion++;
  loadQuestion();
});

loadQuestion();
/* ======================================
   CINEMATIC BOOT SEQUENCE
====================================== */

const bootScreen = document.getElementById("bootScreen");
const bootProgress = document.getElementById("bootProgress");
const bootStatus = document.getElementById("bootStatus");
const bootTitle = document.getElementById("bootTitle");

const bootMessages = [
  "Connecting to physics database...",
  "Loading study materials...",
  "Initializing mission system...",
  "Preparing your laboratory...",
  "Quantum Zone is ready."
];

function startBootSequence() {
  if (!bootScreen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bootScreen?.classList.add("boot-hidden");
    return;
  }

  let progress = 0;

  const bootTimer = setInterval(() => {
    progress += 2;

    bootProgress.style.width = `${progress}%`;

    const messageIndex = Math.min(
      Math.floor(progress / 20),
      bootMessages.length - 1
    );

    bootStatus.textContent = bootMessages[messageIndex];

    if (progress >= 100) {
      clearInterval(bootTimer);

      bootTitle.textContent = "SYSTEM ONLINE";

      setTimeout(() => {
        bootScreen.classList.add("boot-hidden");
      }, 450);
    }
  }, 35);
}

startBootSequence();


/* ======================================
   XP REWARD SYSTEM
====================================== */

let totalXP = Number(localStorage.getItem("quantumXP")) || 0;

const xpText = document.getElementById("xpText");
const xpProgress = document.getElementById("xpProgress");
const levelText = document.getElementById("levelText");

function updateXP() {
  const level = Math.floor(totalXP / 100) + 1;
  const currentLevelXP = totalXP % 100;

  if (xpText) xpText.textContent = `${totalXP} XP`;
  if (xpProgress) xpProgress.style.width = `${currentLevelXP}%`;
  if (levelText) levelText.textContent = `LEVEL ${String(level).padStart(2, "0")}`;
}

function awardXP(amount) {
  totalXP += amount;

  localStorage.setItem("quantumXP", totalXP);

  updateXP();
  showXPPopup(amount);
  createEnergyPulse();
}

function showXPPopup(amount) {
  const popup = document.createElement("div");

  popup.className = "xp-popup";
  popup.textContent = `+${amount} XP`;

  document.body.appendChild(popup);

  setTimeout(() => popup.remove(), 1800);
}

function createEnergyPulse() {
  const pulse = document.createElement("div");

  pulse.className = "energy-pulse";

  document.body.appendChild(pulse);

  setTimeout(() => pulse.remove(), 700);
}

updateXP();


/* ======================================
   3D TILT ON PDF CARDS
====================================== */

const tiltCards = document.querySelectorAll(".archive-card");

tiltCards.forEach(card => {
  card.addEventListener("mousemove", event => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 8;
    const rotateX = ((y / rect.height) - 0.5) * -8;

    card.style.transform =
      `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});


/* ======================================
   MAGNETIC BUTTON EFFECT
====================================== */

const magneticButtons = document.querySelectorAll(".hero-buttons .btn");

magneticButtons.forEach(button => {
  button.addEventListener("mousemove", event => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const rect = button.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "";
  });
});
// SAFETY FALLBACK: never leave the intro loader stuck
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.querySelector(
      "#bootScreen, #boot-screen, .boot-screen, .loading-screen"
    );

    if (loader) {
      loader.classList.add("loaded");
      loader.style.opacity = "0";

      setTimeout(() => {
        loader.style.display = "none";
      }, 700);
    }

    document.body.classList.remove("loading");
  }, 2500);
});

/* ==========================================
   QUANTUM ZONE 3.0 — FEATURE SYSTEM
========================================== */

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


/* 1. CONNECTED PARTICLE NETWORK */

(function createParticleNetwork() {
  const container = document.getElementById("particles");

  if (!container || reducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.className = "particle-canvas";
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width, height;
  let particles = [];
  let animationId;

  const particleCount = window.innerWidth < 620 ? 24 : 45;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - .5) * .35,
      vy: (Math.random() - .5) * .35,
      radius: Math.random() * 1.5 + 1
    }));
  }

  function animate() {
    animationId = requestAnimationFrame(animate);

    if (document.hidden) return;

    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0,234,255,.45)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const other = particles[j];
        const dx = p.x - other.x;
        const dy = p.y - other.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 115) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle =
            `rgba(0,234,255,${.12 * (1 - distance / 115)})`;
          ctx.lineWidth = .7;
          ctx.stroke();
        }
      }
    });
  }

  resize();
  createParticles();
  animate();

  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !animationId) animate();
  });
})();


/* 2. PORTAL TRANSITIONS */

const portalOverlay = document.getElementById("portalOverlay");

function triggerPortal() {
  if (!portalOverlay || reducedMotion) return;

  portalOverlay.classList.remove("active");
  void portalOverlay.offsetWidth;
  portalOverlay.classList.add("active");

  setTimeout(() => {
    portalOverlay.classList.remove("active");
  }, 850);
}

document.querySelectorAll(".portal-link, .pdf-link").forEach(link => {
  link.addEventListener("click", () => {
    triggerPortal();
  });
});


/* 3. COMBO STREAK SYSTEM */

let combo = 0;
let bestCombo = Number(localStorage.getItem("quantumBestCombo")) || 0;

const comboBadge = document.getElementById("comboBadge");

function updateCombo(correct) {
  if (correct) {
    combo++;

    if (combo > bestCombo) {
      bestCombo = combo;
      localStorage.setItem("quantumBestCombo", bestCombo);
    }

    if (combo === 5) {
      unlockAchievement(
        "on-fire",
        "ON FIRE",
        "Five correct answers in a row!"
      );
    }

  } else {
    combo = 0;
  }

  if (comboBadge) {
    comboBadge.textContent = `⚡ COMBO x${combo}`;

    comboBadge.classList.toggle("combo-active", combo >= 2);

    comboBadge.classList.remove("combo-pop");
    void comboBadge.offsetWidth;
    comboBadge.classList.add("combo-pop");
  }
}


/* 4. ACHIEVEMENT SYSTEM */

let unlockedAchievements = [];

try {
  unlockedAchievements = JSON.parse(
    localStorage.getItem("quantumAchievements") || "[]"
  );

  if (!Array.isArray(unlockedAchievements)) {
    unlockedAchievements = [];
  }
} catch {
  unlockedAchievements = [];
}

const achievementToast = document.getElementById("achievementToast");

function unlockAchievement(id, title, description) {
  if (unlockedAchievements.includes(id)) return;

  unlockedAchievements.push(id);

  localStorage.setItem(
    "quantumAchievements",
    JSON.stringify(unlockedAchievements)
  );

  if (!achievementToast) return;

  achievementToast.innerHTML = `
    <div style="color:#00eaff;margin-bottom:8px">
      <i class="fa-solid fa-trophy"></i> ACHIEVEMENT UNLOCKED
    </div>
    <strong>${title}</strong>
    <div style="font:13px Rajdhani;margin-top:5px;color:#8da4b8">
      ${description}
    </div>
  `;

  achievementToast.classList.remove("show");
  void achievementToast.offsetWidth;
  achievementToast.classList.add("show");

  createEnergyPulse();
}


/* 5. QUIZ COMPLETION ACHIEVEMENT */

const originalShowResults = showResults;

showResults = function() {
  originalShowResults();

  unlockAchievement(
    "mind-engine",
    "MIND ENGINE",
    "You completed the Physics quiz!"
  );

  if (score >= 23) {
    unlockAchievement(
      "physics-master",
      "PHYSICS MASTER",
      "You scored 23 or more!"
    );
  }
};


/* 6. SECRET ATOM — HIDDEN BONUS PDF */

const secretAtom = document.getElementById("secretAtom");
const secretModal = document.getElementById("secretModal");
const secretClose = document.getElementById("secretClose");

let atomClicks = 0;
let atomClickTimer;

const secretAlreadyFound =
  localStorage.getItem("quantumSecretFound") === "true";

function openSecretArchive() {
  if (!secretModal) return;

  secretModal.classList.add("open");
  secretModal.setAttribute("aria-hidden", "false");

  unlockAchievement(
    "quantum-explorer",
    "QUANTUM EXPLORER",
    "You discovered the hidden archive!"
  );
}

function closeSecretArchive() {
  secretModal?.classList.remove("open");
  secretModal?.setAttribute("aria-hidden", "true");
}

if (secretAtom) {
  secretAtom.addEventListener("click", () => {

    // Previously discovered visitors can open it again.
    if (localStorage.getItem("quantumSecretFound") === "true") {
      openSecretArchive();
      return;
    }

    atomClicks++;

    secretAtom.classList.add("secret-active");

    clearTimeout(atomClickTimer);

    atomClickTimer = setTimeout(() => {
      atomClicks = 0;
      secretAtom.classList.remove("secret-active");
    }, 2500);

    if (atomClicks >= 5) {
      clearTimeout(atomClickTimer);

      localStorage.setItem("quantumSecretFound", "true");

      secretAtom.classList.remove("secret-active");

      triggerPortal();

      setTimeout(openSecretArchive, reducedMotion ? 0 : 450);
    }
  });
}

secretClose?.addEventListener("click", closeSecretArchive);

secretModal?.addEventListener("click", event => {
  if (event.target === secretModal) {
    closeSecretArchive();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeSecretArchive();
});


/* 7. BOOT SCREEN SAFETY */

(function fixBootScreen() {
  const screen = document.getElementById("bootScreen");

  if (!screen) return;

  // The original boot system runs above this block.
  // This is an emergency fallback if anything goes wrong.
  setTimeout(() => {
    screen.classList.add("boot-hidden");
  }, 6500);
})();
