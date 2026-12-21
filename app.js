// Studybruh subject selection update
// Keeps the existing dashboard and profile features while adding separate JAMB/WAEC selection.

const subjects = [
  {name:"English Language",icon:"📖",desc:"Comprehension, grammar & communication",stream:"Core",colors:["#244d83","#17264d"]},
  {name:"Mathematics",icon:"➗",desc:"Numbers, algebra & problem solving",stream:"Science",colors:["#51418b","#242451"]},
  {name:"Biology",icon:"🧬",desc:"Life, cells & living systems",stream:"Science",colors:["#176c68","#153c50"]},
  {name:"Chemistry",icon:"⚗️",desc:"Atoms, reactions & matter",stream:"Science",colors:["#8b4c8e","#45275f"]},
  {name:"Physics",icon:"⚡",desc:"Energy, motion & the universe",stream:"Science",colors:["#245b89","#182d58"]},
  {name:"Further Mathematics",icon:"📐",desc:"Advanced mathematical concepts",stream:"Science",colors:["#51418b","#242451"]},
  {name:"Agricultural Science",icon:"🌱",desc:"Crops, animals & farm systems",stream:"Science",colors:["#176c68","#153c50"]},
  {name:"Computer Studies",icon:"💻",desc:"Computing, data & digital systems",stream:"Science",colors:["#245b89","#182d58"]},
  {name:"Geography",icon:"🌍",desc:"People, places & the environment",stream:"Science",colors:["#80602c","#49351f"]},
  {name:"Physical and Health Education",icon:"🏃",desc:"Movement, health & wellbeing",stream:"Science",colors:["#176c68","#153c50"]},

  {name:"Literature in English",icon:"📚",desc:"Prose, poetry & drama",stream:"Arts",colors:["#8b456b","#4c294e"]},
  {name:"Government",icon:"🏛️",desc:"Politics, power & citizenship",stream:"Arts",colors:["#52618e","#293452"]},
  {name:"Christian Religious Studies",icon:"✝️",desc:"Biblical themes & teachings",stream:"Arts",colors:["#8b456b","#4c294e"]},
  {name:"Islamic Religious Studies",icon:"☪️",desc:"Islamic beliefs, history & teachings",stream:"Arts",colors:["#176c68","#153c50"]},
  {name:"History",icon:"🏺",desc:"Past events, people & societies",stream:"Arts",colors:["#80602c","#49351f"]},
  {name:"French",icon:"🇫🇷",desc:"French language & communication",stream:"Arts",colors:["#52618e","#293452"]},
  {name:"Igbo",icon:"🗣️",desc:"Igbo language & literature",stream:"Arts",colors:["#176c68","#153c50"]},
  {name:"Yoruba",icon:"🗣️",desc:"Yoruba language & literature",stream:"Arts",colors:["#80602c","#49351f"]},
  {name:"Hausa",icon:"🗣️",desc:"Hausa language & literature",stream:"Arts",colors:["#8b456b","#4c294e"]},
  {name:"Arabic",icon:"📝",desc:"Arabic language & literature",stream:"Arts",colors:["#176c68","#153c50"]},
  {name:"Art (Fine Art)",icon:"🖼️",desc:"Visual art, design & creative expression",stream:"Arts",colors:["#8b456b","#4c294e"]},
  {name:"Music",icon:"🎵",desc:"Music theory & practice",stream:"Arts",colors:["#8b456b","#4c294e"]},
  {name:"Visual Arts",icon:"🎨",desc:"Art, design & visual expression",stream:"Arts",colors:["#8b456b","#4c294e"]},

  {name:"Economics",icon:"📈",desc:"Choices, markets & resources",stream:"Commercial",colors:["#80602c","#49351f"]},
  {name:"Commerce",icon:"🛍️",desc:"Trade, business & distribution",stream:"Commercial",colors:["#80602c","#49351f"]},
  {name:"Financial Accounting",icon:"🧾",desc:"Recording & interpreting accounts",stream:"Commercial",colors:["#52618e","#293452"]},
  {name:"Principles of Accounts",icon:"📒",desc:"Accounting concepts & records",stream:"Commercial",colors:["#52618e","#293452"]},
  {name:"Business Studies",icon:"💼",desc:"Business, enterprise & management",stream:"Commercial",colors:["#80602c","#49351f"]},
  {name:"Marketing",icon:"📣",desc:"Markets, customers & promotion",stream:"Commercial",colors:["#8b4c8e","#45275f"]},
  {name:"Office Practice",icon:"🗂️",desc:"Office procedures & administration",stream:"Commercial",colors:["#52618e","#293452"]},
  {name:"Insurance",icon:"🛡️",desc:"Risk, protection & insurance principles",stream:"Commercial",colors:["#245b89","#182d58"]},
  {name:"Data Processing",icon:"🖥️",desc:"Information, data & technology",stream:"Commercial",colors:["#245b89","#182d58"]},
{name:"Government",icon:"🏛️",desc:"Government, politics & public administration",stream:"Commercial",colors:["#52618e","#293452"]},
{name:"Mathematics",icon:"📐",desc:"Numbers, calculations & problem solving",stream:"Commercial",colors:["#245b89","#182d58"]},
  {name:"Civic Education",icon:"🤝",desc:"Rights, duties & responsible citizenship",stream:"Core",colors:["#52618e","#293452"]},
  {name:"Home Economics",icon:"🏠",desc:"Family, home & resource management",stream:"Core",colors:["#8b456b","#4c294e"]},
  {name:"Home Management",icon:"🏡",desc:"Family, home & resource management",stream:"Core",colors:["#8b456b","#4c294e"]},
  {name:"Food and Nutrition",icon:"🥗",desc:"Food, nutrients & healthy living",stream:"Core",colors:["#176c68","#153c50"]}
];

const streams = ["Science", "Arts", "Commercial"];
// JAMB selector uses the approved UTME subject catalogue, grouped into broad
// study streams for convenience. These streams do NOT determine admission eligibility.

const jambStreamSubjects = {
  Science: [
    "Agricultural Science", "Biology", "Chemistry", "Computer Studies",
    "Geography", "Mathematics", "Physical and Health Education", "Physics",
    "Home Economics"
  ],
  Arts: [
    "Arabic", "Art (Fine Art)", "Christian Religious Studies", "French",
    "Government", "Hausa", "History", "Igbo", "Islamic Religious Studies",
    "Literature in English", "Music", "Yoruba"
  ],
  Commercial: [
    "Commerce",
    "Economics",
    "Principles of Accounts",
    "Government",
    "Mathematics",
    "Business Studies",
    "Marketing"
  ]
};


let selectedExam = "JAMB";
let selectedJambStream = "";
let selectedJambSubjects = [];
let selectedWaecSubjects = [];
let setupStage = "jambStream";
let profileName = "New Explorer";
let xp = 0;

const $ = id => document.getElementById(id);
function show(id) {
  [
    "welcomeScreen",
    "setupScreen",
    "dashboardScreen",
    "lessonScreen",
    "chemistryScreen",
    "chemistryTopicScreen",
    "atomicStructureScreen",
    "chemistryChallengeScreen",
    "atomicChallengeScreen",
    "topicScreen",
    "missionScreen",
    "challengeScreen"
  ].forEach(s =>
    $(s).classList.toggle("hidden", s !== id)
  );
}

document.querySelectorAll(".exam-card").forEach(btn => {
  btn.addEventListener("click", () => {
    
    selectedExam = btn.dataset.exam;
    selectedJambStream = "";
    selectedJambSubjects = [];
    selectedWaecSubjects = [];
    setupStage = selectedExam === "WAEC" ? "waec" : "jambStream";
    renderSubjects();
    show("setupScreen");
  });
});

function subjectButton(name, selected, description, icon, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `subject-option ${selected ? "selected" : ""}`;
  button.innerHTML = `<span class="subject-emoji">${icon || "📚"}</span>
    <span><b>${name}</b><small>${description || "Your learning world"}</small></span>
    <span class="check">✓</span>`;
  button.addEventListener("click", onClick);
  return button;
}

function updateSetupControls(countText, buttonText, disabled) {
  $("subjectCount").textContent = countText;
  $("startAdventure").disabled = disabled;
  $("startAdventure").innerHTML = `${buttonText} <span>→</span>`;
}

function renderSubjects() {
  const grid = $("subjectGrid");
  grid.innerHTML = "";

  if (setupStage === "jambStream") {
    $("subjectTitle").textContent = "Choose your JAMB stream";
    const note = document.createElement("p");
    note.className = "helper";
    note.textContent = "Choose ONE stream. English Language is included automatically, then you will choose three more subjects.";
    grid.appendChild(note);

    streams.forEach(stream => {
      const btn = subjectButton(
        stream,
        selectedJambStream === stream,
        stream === "Science" ? "Explore science and technology subjects" :
        stream === "Arts" ? "Explore languages, humanities and creative subjects" :
        "Explore business, trade and finance subjects",
        stream === "Science" ? "🔬" : stream === "Arts" ? "🎭" : "💼",
        () => {
          selectedJambStream = stream;
          selectedJambSubjects = [];
          setupStage = "jambSubjects";
          renderSubjects();
        }
      );
      grid.appendChild(btn);
    });
    updateSetupControls("Choose one stream", "CONTINUE", true);
    return;
  }

  if (setupStage === "jambSubjects") {
    $("subjectTitle").textContent = `Choose 3 ${selectedJambStream} subjects`;
    const note = document.createElement("p");
    note.className = "helper";
    note.textContent = "English Language is already included. Select exactly three subjects from your chosen stream.";
    grid.appendChild(note);

    jambStreamSubjects[selectedJambStream].forEach(name => {
       const item = subjects.find(s => s.name === name) || {
  name: name,
  icon: "📚",
  desc: "JAMB preparation subject",
  colors: ["#35517c", "#1b2a4d"]
};
      const selected = selectedJambSubjects.includes(name);
      const btn = subjectButton(name, selected, item.desc, item.icon, () => {
        if (selectedJambSubjects.includes(name)) {
          selectedJambSubjects = selectedJambSubjects.filter(x => x !== name);
        } else if (selectedJambSubjects.length < 3) {
          selectedJambSubjects.push(name);
        }
        renderSubjects();
      });
      grid.appendChild(btn);
    });
    const total = selectedJambSubjects.length;
    const nextText = selectedExam === "Both" ? "CONTINUE TO WAEC" : "ENTER STUDYBRUH";
    updateSetupControls(`${total}/3 chosen + English`, nextText, total !== 3);
    return;
  }

  if (setupStage === "waec") {
    $("subjectTitle").textContent = "Choose your WAEC subjects";
    const note = document.createElement("p");
    note.className = "helper";
    note.textContent = "Choose as many subjects as you study across all groups. There is no four-subject limit here.";
    grid.appendChild(note);

    const groups = ["Core", "Science", "Arts", "Commercial"];
    groups.forEach(group => {
      const heading = document.createElement("h3");
      heading.className = "subject-group-heading";
      heading.textContent = group === "Core" ? "Core subjects" : `${group} subjects`;
      heading.style.cssText = "grid-column:1/-1;margin:14px 0 2px;color:#aebcf5;font-size:0.9rem;";
      grid.appendChild(heading);

      subjects.filter(s => s.stream === group).forEach(item => {
        const selected = selectedWaecSubjects.includes(item.name);
        const btn = subjectButton(item.name, selected, item.desc, item.icon, () => {
          selectedWaecSubjects = selected
            ? selectedWaecSubjects.filter(x => x !== item.name)
            : [...selectedWaecSubjects, item.name];
          renderSubjects();
        });
        grid.appendChild(btn);
      });
    });
    updateSetupControls(`${selectedWaecSubjects.length} selected`, "ENTER STUDYBRUH", selectedWaecSubjects.length === 0);
  }
}

$("backToWelcome").addEventListener("click", () => show("welcomeScreen"));

$("startAdventure").addEventListener("click", () => {
  if (setupStage === "jambSubjects" && selectedJambSubjects.length === 3) {
    if (selectedExam === "Both") {
      setupStage = "waec";
      renderSubjects();
      return;
    }
    renderDashboard();
    show("dashboardScreen");
    return;
  }

  if (setupStage === "waec" && selectedWaecSubjects.length > 0) {
    renderDashboard();
    show("dashboardScreen");
  }
});

function getSelectedSubjects() {
  const jamb = selectedExam === "WAEC" ? [] : ["English Language", ...selectedJambSubjects];
  const waec = selectedExam === "JAMB" ? [] : selectedWaecSubjects;
  return [...new Set([...jamb, ...waec])];
}

function renderDashboard() {
  const selectedSubjects = getSelectedSubjects();
  $("examValue").textContent = selectedExam;
  $("xpValue").textContent = xp;
  $("worldCount").textContent = `${selectedSubjects.length} WORLDS`;
  $("worldGrid").innerHTML = selectedSubjects.map(name => {
    const s = subjects.find(x => x.name === name) || {
      icon: "📚", desc: "Your learning world", colors: ["#35517c", "#1b2a4d"]
    };
    return `<button class="world-card" style="--world-a:${s.colors[0]};--world-b:${s.colors[1]}" data-world="${name}">
      <span class="world-emoji">${s.icon}</span><h3>${name}</h3><p>${s.desc}</p><span class="world-open">↗</span>
    </button>`;
  }).join("");

  $("playerName").textContent = profileName;
  $("profileAvatar").textContent = profileName.charAt(0).toUpperCase();
  $("avatarButton").textContent = profileName.charAt(0).toUpperCase();

  document.querySelectorAll("#worldGrid .world-card").forEach(btn =>
  btn.addEventListener("click", () => {
    if (btn.dataset.world === "Biology") {
  show("lessonScreen");
} else if (btn.dataset.world === "Chemistry") {
  show("chemistryScreen");
} else {
  alert(`${btn.dataset.world} World is coming soon!`);
    }
  })
);
}
$("backToDashboard").addEventListener("click", () => {
  show("dashboardScreen");
});
$("backFromChemistry").addEventListener("click", () => {
  show("dashboardScreen");
});
$("backToChemistryTopics").addEventListener("click", () => {
  show("chemistryScreen");
});
$("backToTopics").addEventListener("click", () => {
  show("lessonScreen");
});
$("openMission").addEventListener("click", () => {
  show("missionScreen");
});

$("backToLesson").addEventListener("click", () => {
  show("topicScreen");
});
$("startMission").addEventListener("click", () => {
  currentQuestion = 0;
  questScore = 0;
  loadLifeQuestQuestion();
  show("challengeScreen");
});
document.querySelectorAll("[data-topic]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.topic === "living") {
  show("topicScreen");
} else {
  alert("This Biology topic is coming soon!");
    }
  });
});
document.querySelectorAll("[data-chemistry-topic]").forEach(btn => {
  btn.addEventListener("click", () => {
    if (btn.dataset.chemistryTopic === "matter") {
      show("chemistryTopicScreen");
    } else if (btn.dataset.chemistryTopic === "atoms") {
      show("atomicStructureScreen");
    } else {
      alert("This Chemistry topic is coming soon!");
    }
  });
});

$("startChemistryQuest").addEventListener("click", () => {
$("startChemistryQuest").addEventListener("click", () => {
  chemistryCurrentQuestion = 0;
  chemistryQuestScore = 0;
  loadMatterQuestQuestion();
  show("chemistryChallengeScreen");
});

$("startAtomicQuest").addEventListener("click", () => {
  atomicCurrentQuestion = 0;
  atomicQuestScore = 0;
  loadAtomicQuestQuestion();
  show("atomicChallengeScreen");
});
$("editPlan").addEventListener("click", () => {
  setupStage = selectedExam === "WAEC" ? "waec" :
    selectedJambStream ? "jambSubjects" : "jambStream";
  renderSubjects();
  show("setupScreen");
});

$("avatarButton").addEventListener("click", () => {
  $("nameInput").value = profileName === "New Explorer" ? "" : profileName;
  $("profileModal").classList.remove("hidden");
});
$("closeProfile").addEventListener("click", () => $("profileModal").classList.add("hidden"));
$("saveProfile").addEventListener("click", () => {
  profileName = $("nameInput").value.trim() || "New Explorer";
  $("profileModal").classList.add("hidden");
  if (!$("dashboardScreen").classList.contains("hidden")) renderDashboard();
});

const lifeQuestQuestions = [
  {
    question: "Which life process releases energy from food?",
    options: ["Nutrition", "Respiration", "Growth", "Excretion"],
    answer: "Respiration",
    explanation: "Respiration releases energy from food."
  },
  {
    question: "Which characteristic helps organisms respond to changes?",
    options: ["Sensitivity", "Reproduction", "Growth", "Nutrition"],
    answer: "Sensitivity",
    explanation: "Sensitivity is the ability to detect and respond to stimuli."
  },
  {
    question: "What does excretion remove?",
    options: ["Oxygen", "Food", "Metabolic waste", "Sunlight"],
    answer: "Metabolic waste",
    explanation: "Excretion removes waste products made by the body."
  },
  {
    question: "Which process involves a permanent increase in size and dry mass?",
    options: ["Movement", "Growth", "Respiration", "Sensitivity"],
    answer: "Growth",
    explanation: "Growth is a permanent increase in size and dry mass."
  },
  {
    question: "Which mnemonic represents the seven characteristics of life?",
    options: ["BODMAS", "MRS GREN", "DNA", "SMART"],
    answer: "MRS GREN",
    explanation: "MRS GREN stands for Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion and Nutrition."
  }
];

let currentQuestion = 0;
let questScore = 0;
let questionAnswered = false;
 
 
function loadLifeQuestQuestion() {
  const q = lifeQuestQuestions[currentQuestion];

  questionAnswered = false;

  $("questionNumber").textContent =
    `QUESTION ${currentQuestion + 1} OF ${lifeQuestQuestions.length}`;

  $("questionText").textContent = q.question;

  $("questionProgress").style.width =
    `${(currentQuestion / lifeQuestQuestions.length) * 100}%`;

  $("answerFeedback").textContent = "";
  $("nextQuestion").classList.add("hidden");
  $("answerOptions").innerHTML = "";

  q.options.forEach(option => {
    const button = document.createElement("button");

    button.className = "primary-button";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (questionAnswered) return;

      questionAnswered = true;

      if (option === q.answer) {
        questScore += 1;
        $("answerFeedback").textContent = "Correct! +20 XP ⭐";
      } else {
        $("answerFeedback").textContent =
          `Not quite. Correct answer: ${q.answer}`;
      }

      $("answerFeedback").textContent +=
        "\n" + q.explanation;

      $("questionProgress").style.width =
        `${((currentQuestion + 1) / lifeQuestQuestions.length) * 100}%`;

      $("nextQuestion").classList.remove("hidden");
    });

    $("answerOptions").appendChild(button);
  });
}

$("nextQuestion").addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < lifeQuestQuestions.length) {
    loadLifeQuestQuestion();
  } else {
    $("questionNumber").textContent = "QUEST COMPLETE!";
    $("questionText").textContent =
      `You scored ${questScore} out of ${lifeQuestQuestions.length}!`;

    $("answerOptions").innerHTML = "";
    $("answerFeedback").textContent =
      `You earned ${questScore * 20} XP! 🏆`;

    $("questionProgress").style.width = "100%";
    $("nextQuestion").classList.add("hidden");
  }
});

const matterQuestQuestions = [
  {
    question: "Which statement best defines matter?",
    options: [
      "Anything that produces light",
      "Anything that has mass and occupies space",
      "Anything that can be seen",
      "Anything that produces heat"
    ],
    answer: "Anything that has mass and occupies space",
    explanation: "Matter is anything that has mass and occupies space. Air is matter even though it is usually invisible."
  },
  {
    question: "Which property is characteristic of a solid?",
    options: [
      "It has no fixed volume",
      "It fills every available space",
      "It has a fixed shape and fixed volume",
      "Its particles move freely everywhere"
    ],
    answer: "It has a fixed shape and fixed volume",
    explanation: "Solid particles are closely packed and vibrate about fixed positions, giving solids a definite shape and volume."
  },
  {
    question: "How are particles arranged in a gas?",
    options: [
      "Closely packed in fixed positions",
      "Closely packed but able to slide",
      "Far apart and moving freely",
      "Completely motionless"
    ],
    answer: "Far apart and moving freely",
    explanation: "Gas particles are widely spaced and move randomly in all directions. This allows gases to spread and fill their containers."
  },
  {
    question: "What is the main difference between evaporation and boiling?",
    options: [
      "Evaporation occurs only in solids",
      "Boiling occurs only at the surface",
      "Evaporation occurs at the surface, while boiling occurs throughout the liquid",
      "There is no difference"
    ],
    answer: "Evaporation occurs at the surface, while boiling occurs throughout the liquid",
    explanation: "Evaporation can occur at temperatures below the boiling point. Boiling occurs throughout the liquid at its boiling point for a given pressure."
  },
  {
    question: "Which process changes a solid directly into a gas?",
    options: [
      "Condensation",
      "Freezing",
      "Melting",
      "Sublimation"
    ],
    answer: "Sublimation",
    explanation: "Sublimation is the direct change from solid to gas without passing through the liquid state. Iodine is a familiar example."
  }
];

let chemistryCurrentQuestion = 0;
let chemistryQuestScore = 0;
let chemistryQuestionAnswered = false;

function loadMatterQuestQuestion() {
  const q = matterQuestQuestions[chemistryCurrentQuestion];

  chemistryQuestionAnswered = false;

  $("chemistryQuestionNumber").textContent =
    `QUESTION ${chemistryCurrentQuestion + 1} OF ${matterQuestQuestions.length}`;

  $("chemistryQuestionText").textContent = q.question;

  $("chemistryQuestionProgress").style.width =
    `${(chemistryCurrentQuestion / matterQuestQuestions.length) * 100}%`;

  $("chemistryAnswerFeedback").textContent = "";
  $("nextChemistryQuestion").classList.add("hidden");
  $("chemistryAnswerOptions").innerHTML = "";

  q.options.forEach(option => {
    const button = document.createElement("button");

    button.className = "primary-button";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (chemistryQuestionAnswered) return;

      chemistryQuestionAnswered = true;
      $("chemistryAnswerOptions")
  .querySelectorAll("button")
  .forEach(optionButton => {
    optionButton.disabled = true;
  });

       
if (option === q.answer) {
  chemistryQuestScore += 1;
  button.style.background = "linear-gradient(135deg, #16c784, #087f5b)";
  button.style.borderColor = "#65ffbd";
  $("chemistryAnswerFeedback").textContent = "CORRECT! +20 XP ⭐";
} else {
  button.style.background = "linear-gradient(135deg, #e84b65, #9e2448)";
  button.style.borderColor = "#ff9aaa";
  $("chemistryAnswerFeedback").textContent =
    `NOT QUITE! Correct answer: ${q.answer}`;
}
      

      $("chemistryAnswerFeedback").textContent +=
        "\n" + q.explanation;

      $("chemistryQuestionProgress").style.width =
        `${((chemistryCurrentQuestion + 1) / matterQuestQuestions.length) * 100}%`;

      $("nextChemistryQuestion").classList.remove("hidden");
    });

    $("chemistryAnswerOptions").appendChild(button);
  });
}

$("nextChemistryQuestion").addEventListener("click", () => {
  chemistryCurrentQuestion++;

  if (chemistryCurrentQuestion < matterQuestQuestions.length) {
    loadMatterQuestQuestion();
  } else {
    
$("chemistryQuestionText").textContent =
  chemistryQuestScore === 5
    ? "LEGENDARY PERFORMANCE! 🌟"
    : chemistryQuestScore >= 3
      ? "MISSION ACCOMPLISHED! 🚀"
      : "KEEP TRAINING, EXPLORER! 💪";

$("chemistryAnswerOptions").innerHTML = "";

$("chemistryAnswerFeedback").textContent =
  `🏆 FINAL SCORE: ${chemistryQuestScore}/5\n` +
  `⭐ XP EARNED: ${chemistryQuestScore * 20}\n\n` +
  (chemistryQuestScore === 5
    ? "Perfect score! You've mastered Matter and Its Nature!"
    : chemistryQuestScore >= 3
      ? "Great effort! Review your mistakes and keep growing."
      : "Don't give up! Revisit the lesson and try again.");

$("chemistryQuestionProgress").style.width = "100%";
$("nextChemistryQuestion").classList.add("hidden");

const replayButton = document.createElement("button");
replayButton.className = "primary-button";
replayButton.textContent = "🔄 PLAY AGAIN";

replayButton.addEventListener("click", () => {
  chemistryCurrentQuestion = 0;
  chemistryQuestScore = 0;
  loadMatterQuestQuestion();
});

$("chemistryAnswerOptions").appendChild(replayButton);

  }
});
  
const atomicQuestQuestions = [
  {
    question: "What is an atom?",
    options: [
      "The smallest particle of an element that retains its chemical properties",
      "A mixture of different elements",
      "A type of compound",
      "A negatively charged particle"
    ],
    answer: "The smallest particle of an element that retains its chemical properties",
    explanation: "An atom is the basic unit of an element that retains its chemical identity."
  },
  {
    question: "Which part of an atom contains protons and neutrons?",
    options: [
      "Electron shell",
      "Nucleus",
      "Outer space",
      "Energy level"
    ],
    answer: "Nucleus",
    explanation: "The nucleus is the tiny, dense central region containing protons and neutrons."
  },
  {
    question: "What is the electrical charge of an electron?",
    options: [
      "Positive",
      "Neutral",
      "Negative",
      "Both positive and negative"
    ],
    answer: "Negative",
    explanation: "Electrons carry a negative electrical charge."
  },
  {
    question: "What determines the atomic number of an element?",
    options: [
      "Number of neutrons",
      "Number of protons",
      "Number of electron shells",
      "Total number of particles"
    ],
    answer: "Number of protons",
    explanation: "The atomic number is the number of protons in the nucleus."
  },
  {
    question: "What are isotopes?",
    options: [
      "Atoms with different numbers of protons",
      "Atoms with the same number of protons but different numbers of neutrons",
      "Atoms with no electrons",
      "Atoms belonging to different elements"
    ],
    answer: "Atoms with the same number of protons but different numbers of neutrons",
    explanation: "Isotopes are atoms of the same element with equal proton numbers but different neutron numbers."
  }
];
let atomicCurrentQuestion = 0;
let atomicQuestScore = 0;
let atomicQuestionAnswered = false;
function loadAtomicQuestQuestion() {
  const q = atomicQuestQuestions[atomicCurrentQuestion];

  atomicQuestionAnswered = false;

  $("atomicQuestionNumber").textContent =
    `QUESTION ${atomicCurrentQuestion + 1} OF ${atomicQuestQuestions.length}`;

  $("atomicQuestionText").textContent = q.question;

  $("atomicQuestionProgress").style.width =
    `${(atomicCurrentQuestion / atomicQuestQuestions.length) * 100}%`;

  $("atomicAnswerFeedback").textContent = "";
  $("nextAtomicQuestion").classList.add("hidden");
  $("atomicAnswerOptions").innerHTML = "";

  q.options.forEach(option => {
    const button = document.createElement("button");

    button.className = "primary-button";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (atomicQuestionAnswered) return;

      atomicQuestionAnswered = true;

      $("atomicAnswerOptions")
        .querySelectorAll("button")
        .forEach(optionButton => {
          optionButton.disabled = true;
        });

      if (option === q.answer) {
        atomicQuestScore += 1;
        button.style.background = "linear-gradient(135deg, #16c784, #087f5b)";
        button.style.borderColor = "#65ffbd";
        $("atomicAnswerFeedback").textContent = "CORRECT! +20 XP ⭐";
      } else {
        button.style.background = "linear-gradient(135deg, #e84b65, #9e2448)";
        button.style.borderColor = "#ff9aaa";
        $("atomicAnswerFeedback").textContent =
          `NOT QUITE! Correct answer: ${q.answer}`;
      }

      $("atomicAnswerFeedback").textContent +=
        "\n" + q.explanation;

      $("atomicQuestionProgress").style.width =
        `${((atomicCurrentQuestion + 1) / atomicQuestQuestions.length) * 100}%`;

      $("nextAtomicQuestion").classList.remove("hidden");
    });

    $("atomicAnswerOptions").appendChild(button);
  });
}
$("nextAtomicQuestion").addEventListener("click", () => {
  atomicCurrentQuestion++;

  if (atomicCurrentQuestion < atomicQuestQuestions.length) {
    loadAtomicQuestQuestion();
  } else {
    $("atomicQuestionText").textContent =
      atomicQuestScore === 5
        ? "LEGENDARY PERFORMANCE! 🌟"
        : atomicQuestScore >= 3
          ? "MISSION ACCOMPLISHED! 🚀"
          : "KEEP TRAINING, EXPLORER! 💪";

    $("atomicAnswerOptions").innerHTML = "";

    $("atomicAnswerFeedback").textContent =
      `🏆 FINAL SCORE: ${atomicQuestScore}/5\n` +
      `⭐ XP EARNED: ${atomicQuestScore * 20}\n\n` +
      (atomicQuestScore === 5
        ? "Perfect score! You've mastered Atomic Structure!"
        : atomicQuestScore >= 3
          ? "Great effort! Review your mistakes and keep growing."
          : "Don't give up! Revisit the lesson and try again.");

    $("atomicQuestionProgress").style.width = "100%";
    $("nextAtomicQuestion").classList.add("hidden");

    const replayButton = document.createElement("button");
    replayButton.className = "primary-button";
    replayButton.textContent = "🔄 PLAY AGAIN";

    replayButton.addEventListener("click", () => {
      atomicCurrentQuestion = 0;
      atomicQuestScore = 0;
      loadAtomicQuestQuestion();
    });

    $("atomicAnswerOptions").appendChild(replayButton);
  }
});

// Stream selection is a planning aid, not an official admission eligibility checker.
// Students should verify subject combinations using current JAMB IBASS and institution requirements.
