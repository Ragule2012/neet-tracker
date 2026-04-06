const subjects = [
  "Anatomy","Physiology","Biochemistry","Pathology","Pharmacology",
  "Microbiology","Medicine","Surgery","OBG","Pediatrics"
];

const examDate = new Date("2026-03-01");
const startDate = new Date("2025-10-01");

let plan = JSON.parse(localStorage.getItem("plan")) || [];
let progressData = JSON.parse(localStorage.getItem("progressData")) || {};
let streak = JSON.parse(localStorage.getItem("streak")) || 0;

// ===== PLAN GENERATION =====
function generatePlan() {
  if (plan.length > 0) return;

  for (let i = 0; i < 150; i++) {
    const subject = subjects[i % subjects.length];

    plan.push({
      date: new Date(startDate.getTime() + i * 86400000).toDateString(),
      subject: subject,
      tasks: [
        subject + " Lecture",
        subject + " MCQs",
        subject + " Revision"
      ],
      done: false
    });
  }

  localStorage.setItem("plan", JSON.stringify(plan));
}

// ===== PHASE =====
function getPhase(day) {
  if (day <= 60) return "Read 1";
  if (day <= 100) return "Read 2";
  if (day <= 130) return "Rapid Revision";
  return "Final Revision";
}

// ===== DAYS LEFT =====
function updateDaysLeft() {
  const today = new Date();
  const diff = examDate - today;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  document.getElementById("daysLeft").innerText = days + " days left";
}

// ===== TODAY PLAN =====
function getTodayIndex() {
  const today = new Date().toDateString();
  return plan.findIndex(p => p.date === today);
}

function showTodayPlan() {
  const index = getTodayIndex();

  if (index === -1) {
    document.getElementById("todayPlan").innerText = "Plan not started";
    return;
  }

  const today = plan[index];

  document.getElementById("todayPlan").innerHTML =
  "<b>" + today.subject + "</b><br>" +
  today.tasks.map(t => "• " + t).join("<br>");

  document.getElementById("phase").innerText =
    "Phase: " + getPhase(index + 1);
}

// ===== MARK COMPLETE =====
function markDayComplete() {
  const index = getTodayIndex();
  if (index === -1) return;

  if (!plan[index].done) {
    plan[index].done = true;

    const subject = plan[index].subject;
    progressData[subject] = (progressData[subject] || 0) + 1;

    streak++;
  }

  localStorage.setItem("plan", JSON.stringify(plan));
  localStorage.setItem("progressData", JSON.stringify(progressData));
  localStorage.setItem("streak", JSON.stringify(streak));

  updateUI();
}

// ===== PROGRESS =====
function updateProgress() {
  let done = plan.filter(p => p.done).length;
  let total = plan.length;

  let percent = total === 0 ? 0 : (done / total) * 100;

  document.getElementById("progressFill").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    Math.round(percent) + "% completed";
}

// ===== STREAK =====
function updateStreak() {
  document.getElementById("streak").innerText = streak + " days";
}

// ===== WEAK SUBJECT =====
function findWeakSubject() {
  let min = Infinity;
  let weak = "None";

  for (let sub in progressData) {
    if (progressData[sub] < min) {
      min = progressData[sub];
      weak = sub;
    }
  }

  document.getElementById("weakSubject").innerText = weak;
}

// ===== BACKLOG SYSTEM =====
function handleBacklog() {
  const todayIndex = getTodayIndex();

  if (todayIndex > 0 && !plan[todayIndex - 1].done) {
    plan[todayIndex].tasks.push(...plan[todayIndex - 1].tasks);
  }
}

// ===== MAIN =====
function updateUI() {
  updateDaysLeft();
  showTodayPlan();
  updateProgress();
  updateStreak();
  findWeakSubject();
}

// ===== INIT =====
generatePlan();
handleBacklog();
updateUI();

// ===== MCQ TRACKER =====
let mcqData = JSON.parse(localStorage.getItem("mcqData")) || [];

function saveMCQ() {
  const total = parseInt(document.getElementById("mcqTotal").value);
  const correct = parseInt(document.getElementById("mcqCorrect").value);

  if (!total || !correct) return;

  mcqData.push({ total, correct });
  localStorage.setItem("mcqData", JSON.stringify(mcqData));

  updateMCQ();
}

// ===== MCQ ACCURACY =====
function updateMCQ() {
  let totalQ = 0;
  let correctQ = 0;

  mcqData.forEach(d => {
    totalQ += d.total;
    correctQ += d.correct;
  });

  let accuracy = totalQ === 0 ? 0 : (correctQ / totalQ) * 100;

  document.getElementById("mcqAccuracy").innerText =
    "Accuracy: " + accuracy.toFixed(1) + "%";

  predictRank(accuracy);
}

// ===== RANK PREDICTOR =====
function predictRank(acc) {
  let rank;

  if (acc > 75) rank = "< 500";
  else if (acc > 65) rank = "< 2000";
  else if (acc > 55) rank = "< 5000";
  else if (acc > 45) rank = "< 10000";
  else rank = "> 15000";

  document.getElementById("rankPrediction").innerText =
    "Estimated Rank: " + rank;
}

// CALL THIS IN INIT
updateMCQ();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
li.innerHTML = `
  <input type="checkbox" ${task.done ? "checked" : ""} onclick="toggleTask(${i})">
  <span style="${task.done ? 'text-decoration:line-through;opacity:0.6' : ''}">
    ${task.title}
  </span>
`;
document.getElementById("progressFill").style.width = percent + "%";
function showTab(tab) {
  document.getElementById("dashboard").classList.remove("active");
  document.getElementById("analytics").classList.remove("active");

  document.getElementById(tab).classList.add("active");

  if (tab === "analytics") renderCharts();
}
function loadDashboard() {
  document.getElementById("dashboard").innerHTML = `
    <div class="card">
      <h2 id="daysLeft"></h2>
      <span class="badge" id="phase"></span>
    </div>
    

    <div class="card">
      <h3>Progress</h3>
      <div class="progress-bar">
        <div id="progressFill"></div>
      </div>
      <p id="progressText"></p>
    </div>

    <div class="card">
      <h3>🔥 Streak</h3>
      <p id="streak"></p>
    </div>

    <div class="card">
      <h3>📅 Today Plan</h3>
      <div id="todayPlan"></div>
      <button onclick="markDayComplete()">Mark Done</button>
    </div>

    <div class="card">
      <h3>🧠 MCQ</h3>
      <input id="mcqTotal" placeholder="Total">
      <input id="mcqCorrect" placeholder="Correct">
      <button onclick="saveMCQ()">Save</button>
      <p id="mcqAccuracy"></p>
    </div>
    
    <div class="card">
        <h3>📘 Topics</h3>
       <div id="topicList"></div>
    </div>
  `;
}
function loadAnalytics() {
  document.getElementById("analytics").innerHTML = `
    <div class="card">
      <h3>📊 Accuracy Trend</h3>
      <canvas id="accuracyChart"></canvas>
    </div>

    <div class="card">
      <h3>📘 Subject Progress</h3>
      <canvas id="subjectChart"></canvas>
    </div>
  `;
}
function renderCharts() {
  loadAnalytics();

  // ===== ACCURACY TREND =====
  const accLabels = mcqData.map((_, i) => "Test " + (i + 1));
  const accValues = mcqData.map(d => (d.correct / d.total) * 100);

  new Chart(document.getElementById("accuracyChart"), {
    type: "line",
    data: {
      labels: accLabels,
      datasets: [{
        label: "Accuracy %",
        data: accValues,
        borderColor: "lime",
        tension: 0.3
      }]
    }
  });

  // ===== SUBJECT CHART =====
  const subjects = Object.keys(progressData);
  const values = Object.values(progressData);

  new Chart(document.getElementById("subjectChart"), {
    type: "bar",
    data: {
      labels: subjects,
      datasets: [{
        label: "Progress",
        data: values,
        backgroundColor: "blue"
      }]
    }
  });
}
generatePlan();
handleBacklog();
loadDashboard();
updateUI();
// ===== WEAK SUBJECT DETECTION (ADVANCED) =====
function getWeakSubjects() {
  let weak = [];

  for (let sub in progressData) {
    if (progressData[sub] < 3) {
      weak.push(sub);
    }
  }

  return weak;
}
function getWeakByAccuracy() {
  let weak = [];

  mcqData.forEach((d, i) => {
    let acc = (d.correct / d.total) * 100;
    if (acc < 50) {
      weak.push("Test " + (i + 1));
    }
  });

  return weak;
}
function adaptTodayPlan() {
  const index = getTodayIndex();
  if (index === -1) return;

  let weakSubjects = getWeakSubjects();

  if (weakSubjects.length > 0) {
    let extra = weakSubjects[0];

    plan[index].tasks.push(extra + " Revision (Weak Focus)");
    
    
  }
}
function addRevisionCycle() {
  const index = getTodayIndex();
  if (index < 3) return;

  let prevSubjects = [
    plan[index - 1]?.subject,
    plan[index - 2]?.subject
  ];

  prevSubjects.forEach(sub => {
    if (sub) {
      plan[index].tasks.push(sub + " Quick Revision");
    }
  });
}
function limitTasks() {
  const index = getTodayIndex();
  if (index === -1) return;

  if (plan[index].tasks.length > 6) {
    plan[index].tasks = plan[index].tasks.slice(0, 6);
  }
}
<div class="card">
  <h3>⚠ Weak Focus</h3>
  <p id="weakFocus"></p>
</div>
function showWeakFocus() {
  let weak = getWeakSubjects();

  document.getElementById("weakFocus").innerText =
    weak.length > 0 ? weak.join(", ") : "None";
}
generatePlan();
handleBacklog();
adaptTodayPlan();
addRevisionCycle();
limitTasks();
loadDashboard();
updateUI();
showWeakFocus();
updateMCQ();
// ===== TOPIC DATABASE =====
let topicData = JSON.parse(localStorage.getItem("topicData")) || {
  "Medicine": ["Diabetes", "Hypertension", "MI"],
  "Surgery": ["Hernia", "Thyroid", "Breast"],
  "OBG": ["PPH", "Eclampsia", "Placenta Previa"]
};
let topicProgress = JSON.parse(localStorage.getItem("topicProgress")) || {};

function toggleTopic(subject, topic) {
  let key = subject + "_" + topic;

  topicProgress[key] = !topicProgress[key];
  localStorage.setItem("topicProgress", JSON.stringify(topicProgress));

  renderTopics();
}
function renderTopics() {
  let html = "";

  for (let subject in topicData) {
    html += "<b>" + subject + "</b><br>";

    topicData[subject].forEach(topic => {
      let key = subject + "_" + topic;
      let checked = topicProgress[key] ? "checked" : "";

      html += `
        <div>
          <input type="checkbox" ${checked}
          onclick="toggleTopic('${subject}','${topic}')">
          ${topic} <span class="badge">${pyqData[topic] || ""}</span>
        </div>
      `;
    });

    html += "<br>";
  }

  document.getElementById("topicList").innerHTML = html;
}

// ===== PYQ DATA =====
let pyqData = JSON.parse(localStorage.getItem("pyqData")) || {
  "Diabetes": "NEET + INICET",
  "Hypertension": "NEET",
  "MI": "INICET",
  "Hernia": "NEET",
  "PPH": "BOTH"
};

function getWeakTopics() {
  let weak = [];

  for (let subject in topicData) {
    topicData[subject].forEach(topic => {
      let key = subject + "_" + topic;
      if (!topicProgress[key]) {
        weak.push(topic);
      }
    });
  }

  return weak.slice(0, 3); // limit
}
// ===== DAILY REMINDER =====
function setReminder() {
  if (!("Notification" in window)) return;

  Notification.requestPermission().then(permission => {
    if (permission === "granted") {
      setTimeout(() => {
        new Notification("Study Reminder", {
          body: "Complete today's plan now"
        });
      }, 5000);
    }
  });
}

setReminder();

generatePlan();
handleBacklog();
adaptTodayPlan();
addRevisionCycle();
limitTasks();
loadDashboard();
updateUI();
showWeakFocus();
renderTopics();
updateMCQ();
setReminder();
