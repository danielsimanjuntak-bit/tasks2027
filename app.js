const goalsData = [
  { name: "Menguasai JavaScript", icon: "📚", tag: "Pendidikan", tagClass: "tag-edu", grad: "linear-gradient(90deg,#6366f1,#a855f7)", desc: "Belajar fundamental hingga project nyata frontend & async." },
  { name: "Mengembangkan usaha digital", icon: "🚀", tag: "Bisnis", tagClass: "tag-biz", grad: "linear-gradient(90deg,#f59e0b,#fb7185)", desc: "Validasi ide, riset pengguna, dan rilis MVP pertama." },
  { name: "Membangun kebiasaan sehat", icon: "🌿", tag: "Kesehatan", tagClass: "tag-health", grad: "linear-gradient(90deg,#10b981,#2dd4bf)", desc: "Olahraga rutin 3x seminggu dan pola tidur teratur." },
  { name: "Meningkatkan tabungan", icon: "💰", tag: "Keuangan", tagClass: "tag-money", grad: "linear-gradient(90deg,#0ea5e9,#38bdf8)", desc: "Catat pengeluaran harian dan alokasikan dana darurat." }
];

const defaultTasks = [
  { id: 1, title: "Riset masalah calon pengguna", goal: "Mengembangkan usaha digital", date: "15 Jan 2027", prio: "HIGH", status: "todo" },
  { id: 2, title: "Susun jadwal olahraga mingguan", goal: "Membangun kebiasaan sehat", date: "14 Jan 2027", prio: "MEDIUM", status: "doing" },
  { id: 3, title: "Catat pengeluaran bulan ini", goal: "Meningkatkan tabungan", date: "10 Jan 2027", prio: "MEDIUM", status: "todo" },
  { id: 4, title: "Latihan function dasar", goal: "Menguasai JavaScript", date: "22 Des 2026", prio: "LOW", status: "done" },
  { id: 5, title: "Setup workspace MY GOALS 2027", goal: "Menguasai JavaScript", date: "22 Des 2026", prio: "LOW", status: "done" }
];

let tasks = JSON.parse(localStorage.getItem("mygoals_2027_v2")) || defaultTasks;

function saveTasks() {
  localStorage.setItem("mygoals_2027_v2", JSON.stringify(tasks));
}

// Navigation / View Switching
const viewTitles = {
  overview: "Overview",
  goals: "Annual goals",
  kanban: "Kanban board"
};

function switchView(viewName) {
      document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
      const target = document.getElementById(`view-${viewName}`);
      if (target) target.classList.add("active");

      document.querySelectorAll(".nav-item[data-view], .bnav-item[data-view]").forEach(item => {
        item.classList.toggle("active", item.dataset.view === viewName);
      });

      document.getElementById("breadcrumb-current").textContent = viewTitles[viewName] || "Overview";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    
// Dark Mode Toggle
function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  document.getElementById("theme-toggle-btn").textContent = isDark ? "☀️" : "🌙";
  document.getElementById("theme-label").textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  document.getElementById("theme-state").textContent = isDark ? "ON" : "OFF";
}

let isDarkMode = localStorage.getItem("mygoals_theme") === "dark";
applyTheme(isDarkMode);

function toggleTheme() {
  isDarkMode = !isDarkMode;
  localStorage.setItem("mygoals_theme", isDarkMode ? "dark" : "light");
  applyTheme(isDarkMode);
}

document.getElementById("theme-toggle-btn").addEventListener("click", toggleTheme);
document.getElementById("theme-toggle-nav").addEventListener("click", toggleTheme);

// Goal Progress Helper
function getGoalProgress(goalName) {
  const goalTasks = tasks.filter(t => t.goal === goalName);
  if (!goalTasks.length) return { pct: 0, done: 0, total: 0 };
  const done = goalTasks.filter(t => t.status === "done").length;
  return { pct: Math.round((done / goalTasks.length) * 100), done, total: goalTasks.length };
}

// Render All
function render() {
  const listEl = document.getElementById("task-list");
  listEl.innerHTML = "";
  tasks.forEach(task => {
    const isDone = task.status === "done";
    const div = document.createElement("div");
    div.className = "task-item" + (isDone ? " done" : "");
    div.innerHTML = `
      <div class="task-left">
        <input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleDone(${task.id})" />
        <div>
          <div class="task-title">${task.title}</div>
          <div class="task-meta">${task.goal} · ${task.date}</div>
        </div>
      </div>
      <span class="prio prio-${task.prio}">${task.prio}</span>
    `;
    listEl.appendChild(div);
  });

  const doneCount = tasks.filter(t => t.status === "done").length;
  const pendingCount = tasks.length - doneCount;
  const pct = tasks.length ? Math.round((doneCount / tasks.length) * 100) : 0;

  document.getElementById("stat-done").textContent = doneCount;
  document.getElementById("stat-pending").textContent = pendingCount;
  document.getElementById("stat-pct").textContent = pct + "%";
  document.getElementById("hero-remaining").textContent = pendingCount + " tasks";

  const overviewGoals = document.getElementById("overview-goals-list");
  const annualGrid = document.getElementById("annual-goals-grid");
  overviewGoals.innerHTML = "";
  annualGrid.innerHTML = "";

  goalsData.forEach(g => {
    const prog = getGoalProgress(g.name);

    overviewGoals.innerHTML += `
      <div class="goal-item">
        <div class="goal-top">
          <span>${g.icon} ${g.name}</span>
          <span class="tag ${g.tagClass}">${g.tag}</span>
        </div>
        <div class="bar-wrap">
          <div class="bar-bg"><div class="bar-fill" style="width:${prog.pct}%;background:${g.grad};"></div></div>
          <span class="bar-pct">${prog.pct}%</span>
        </div>
      </div>
    `;

    annualGrid.innerHTML += `
      <div class="goal-card-lg">
        <span class="tag ${g.tagClass}">${g.tag}</span>
        <h3>${g.icon} ${g.name}</h3>
        <p>${g.desc}</p>
        <div class="bar-wrap">
          <div class="bar-bg"><div class="bar-fill" style="width:${prog.pct}%;background:${g.grad};"></div></div>
          <span class="bar-pct">${prog.pct}%</span>
        </div>
        <p style="margin:10px 0 0;font-size:12px;">${prog.done} dari ${prog.total} tugas selesai</p>
      </div>
    `;
  });

  const cols = { todo: [], doing: [], done: [] };
  tasks.forEach(t => cols[t.status]?.push(t));

  ["todo", "doing", "done"].forEach(status => {
    const el = document.getElementById(`kanban-${status}`);
    document.getElementById(`count-${status}`).textContent = cols[status].length;
    el.innerHTML = "";

    cols[status].forEach(t => {
      let actions = "";
      if (status !== "todo") actions += `<button class="k-btn" onclick="moveTask(${t.id}, '${status === "done" ? "doing" : "todo"}')">← Geser</button>`;
      if (status !== "done") actions += `<button class="k-btn" onclick="moveTask(${t.id}, '${status === "todo" ? "doing" : "done"}')">Geser →</button>`;

      el.innerHTML += `
        <div class="k-card">
          <div class="k-card-top">
            <span class="prio prio-${t.prio}">${t.prio}</span>
            <small style="color:var(--text-muted);font-size:11px;">${t.date}</small>
          </div>
          <h4>${t.title}</h4>
          <p>${t.goal}</p>
          <div class="k-actions">${actions}</div>
        </div>
      `;
    });
  });
}

function toggleDone(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, status: t.status === "done" ? "todo" : "done" } : t);
  saveTasks();
  render();
}

function moveTask(id, newStatus) {
  tasks = tasks.map(t => t.id === id ? { ...t, status: newStatus } : t);
  saveTasks();
  render();
}

function openModal() {
  document.getElementById("modal-overlay").classList.add("open");
  document.getElementById("input-title").focus();
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
}

function addTask() {
  const titleInput = document.getElementById("input-title");
  const title = titleInput.value.trim();
  if (!title) return;

  tasks.unshift({
    id: Date.now(),
    title,
    goal: document.getElementById("input-goal").value,
    date: "Hari ini",
    prio: document.getElementById("input-prio").value,
    status: "todo"
  });

  titleInput.value = "";
  saveTasks();
  closeModal();
  render();
}

render();