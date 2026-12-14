"use strict";

const STORAGE_KEY = "core-tracker-tasks";
const TASK_LIMIT = 3;
const TITLE_LIMIT = 160;
const view = document.body.dataset.view;
const byId = (id) => document.getElementById(id);
const fullDate = new Intl.DateTimeFormat("pl-PL", { dateStyle: "full" });
const historyDate = new Intl.DateTimeFormat("pl-PL", { dateStyle: "long" });
const monthName = new Intl.DateTimeFormat("pl-PL", { month: "long", year: "numeric" });

let today = dateKey(new Date());
let selectedDate = today;
let displayedMonth = firstDayOfMonth(fromDateKey(today));
let days = {};
let editedTask = null;
let dialogDate = null;

// Klucz opisuje dzień lokalny. UTC mogłoby zapisać zadanie pod sąsiednią datą.
function dateKey(date) {
  const year = String(date.getFullYear()).padStart(4, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function fromDateKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date();
  date.setFullYear(year, month - 1, day);
  date.setHours(12, 0, 0, 0);
  return date;
}

function firstDayOfMonth(date) {
  const first = new Date(date);
  first.setDate(1);
  return first;
}

function setDateLabel(element, key, formatter = fullDate) {
  element.dateTime = key;
  const label = formatter.format(fromDateKey(key));
  element.textContent = label[0].toUpperCase() + label.slice(1);
}

// Jeden wpis LocalStorage przechowuje listy zadań według dat.
function readDays() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return {};
  const data = JSON.parse(saved);
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Nieprawidłowy zapis");
  }
  for (const [key, tasks] of Object.entries(data)) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(key) || dateKey(fromDateKey(key)) !== key ||
        !Array.isArray(tasks) || tasks.length > TASK_LIMIT ||
        tasks.some((task) => !task || typeof task.id !== "string" ||
          typeof task.title !== "string" || typeof task.done !== "boolean") ||
        new Set(tasks.map((task) => task.id)).size !== tasks.length) {
      throw new Error("Nieprawidłowa lista zadań");
    }
  }
  return data;
}

function tasksFor(key) {
  return days[key] ?? [];
}

function isComplete(tasks) {
  return tasks.length > 0 && tasks.every((task) => task.done);
}

function saveTasks(key, change) {
  // Ponownie odczytujemy dane, żeby zachować wcześniejsze zmiany z drugiej karty.
  const latest = readDays();
  const tasks = latest[key] ?? [];
  change(tasks);
  if (tasks.length) {
    latest[key] = tasks;
  } else {
    delete latest[key];
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(latest));
  days = latest;
  byId("page-error").textContent = "";
}

function storageError() {
  byId("page-error").textContent =
    "Nie udało się odczytać lub zapisać danych. Sprawdź dostęp przeglądarki do pamięci lokalnej.";
}

function changeTask(key, id, change) {
  saveTasks(key, (tasks) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index >= 0) change(tasks, index);
  });
}

function renderTaskList(key) {
  const list = byId("task-list");
  const tasks = tasksFor(key);
  const focused = document.activeElement;
  const focusedRow = focused.closest(".task[data-id]");
  const focusIndex = focusedRow ? [...list.children].indexOf(focusedRow) : -1;
  const focusSelector = focused.matches(".form-check-input") ? ".form-check-input" :
    focused.matches(".delete-task") ? ".delete-task" : ".edit-task";

  list.replaceChildren();
  tasks.forEach((task, index) => {
    const row = byId("task-template").content.firstElementChild.cloneNode(true);
    row.dataset.id = task.id;
    const checkbox = row.querySelector("input");
    const label = row.querySelector("label");
    const edit = row.querySelector(".edit-task");
    const remove = row.querySelector(".delete-task");

    checkbox.id = `task-${index}`;
    checkbox.checked = task.done;
    checkbox.disabled = view === "planner";
    label.htmlFor = checkbox.id;
    // Dane użytkownika są tekstem, więc przeglądarka nie interpretuje ich jako HTML.
    label.textContent = task.title;
    edit.setAttribute("aria-label", `Edytuj zadanie: ${task.title}`);
    remove.setAttribute("aria-label", `Usuń zadanie: ${task.title}`);
    edit.addEventListener("click", () => openTaskDialog(key, task));
    remove.addEventListener("click", () => removeTask(key, task));
    checkbox.addEventListener("change", () => toggleTask(key, task, checkbox));
    list.append(row);
  });
  for (let index = tasks.length; index < TASK_LIMIT; index++) {
    const empty = document.createElement("li");
    empty.className = "task task-empty";
    empty.textContent = "Wolne miejsce";
    list.append(empty);
  }

  byId("task-count").textContent = `${tasks.length} z ${TASK_LIMIT} miejsc`;
  byId("add-task").disabled = tasks.length >= TASK_LIMIT;

  if (focusIndex >= 0) {
    const rows = [...list.querySelectorAll("[data-id]")];
    const row = rows.find((item) => item.dataset.id === focusedRow.dataset.id) ??
      rows[Math.min(focusIndex, rows.length - 1)];
    (row?.querySelector(focusSelector) ?? byId("add-task")).focus();
  }
}

function openTaskDialog(key, task = null) {
  dialogDate = key;
  editedTask = task;
  byId("dialog-heading").textContent = task ? "Edytuj zadanie" : "Dodaj zadanie";
  const input = byId("task-title");
  input.value = task?.title ?? "";
  input.removeAttribute("aria-invalid");
  byId("task-error").textContent = "";
  byId("task-dialog").showModal();
  input.select();
}

function showTaskError(message, invalidTitle = false) {
  byId("task-error").textContent = message;
  if (invalidTitle) {
    byId("task-title").setAttribute("aria-invalid", "true");
    byId("task-title").focus();
  }
}

function submitTask(event) {
  event.preventDefault();
  const title = byId("task-title").value.trim();
  if (!title || title.length > TITLE_LIMIT) {
    showTaskError(`Wpisz nazwę zadania (od 1 do ${TITLE_LIMIT} znaków).`, true);
    return;
  }

  let conflict = "";
  try {
    saveTasks(dialogDate, (tasks) => {
      if (editedTask) {
        const task = tasks.find((item) => item.id === editedTask.id);
        if (task) task.title = title;
        else conflict = "To zadanie zostało już usunięte. Zamknij formularz i odśwież listę.";
      } else if (tasks.length >= TASK_LIMIT) {
        conflict = "Na ten dzień zapisano już trzy zadania.";
      } else {
        const random = crypto.getRandomValues(new Uint32Array(2));
        tasks.push({ id: random.join("-"), title, done: false });
      }
    });
  } catch {
    showTaskError("Nie udało się zapisać zadania. Sprawdź dostęp do pamięci lokalnej.");
    return;
  }
  if (conflict) {
    showTaskError(conflict);
    renderView();
    return;
  }

  const wasAdding = !editedTask;
  byId("task-dialog").close();
  renderView();
  if (wasAdding && byId("add-task").disabled) {
    byId("task-list").querySelector(".task:last-child .edit-task")?.focus();
  }
}

function toggleTask(key, task, checkbox) {
  const checked = checkbox.checked;
  try {
    changeTask(key, task.id, (tasks, index) => { tasks[index].done = checked; });
  } catch {
    checkbox.checked = !checked;
    storageError();
    return;
  }
  renderView();
}

function removeTask(key, task) {
  if (!window.confirm(`Usunąć zadanie „${task.title}”?`)) return;
  try {
    changeTask(key, task.id, (tasks, index) => tasks.splice(index, 1));
  } catch {
    storageError();
    return;
  }
  renderView();
}

function renderDashboard() {
  setDateLabel(byId("today-date"), today);
  renderTaskList(today);
  const tasks = tasksFor(today);
  const done = tasks.filter((task) => task.done).length;
  const percent = tasks.length ? Math.round(100 * done / tasks.length) : 0;
  byId("completed-count").textContent = `${done} z ${tasks.length} wykonanych`;
  byId("percent").textContent = `${percent}%`;
  byId("progress-meter").setAttribute("aria-valuenow", percent);
  byId("progress-bar").style.width = `${percent}%`;
  byId("day-completion").textContent = isComplete(tasks) ? "Dzień zaliczony" : "";
}

// Kalendarz ma zwykłe przyciski, dostępne przez Tab, Enter i Spację.
function renderCalendar() {
  const month = monthName.format(displayedMonth);
  byId("calendar-heading").textContent = month[0].toUpperCase() + month.slice(1);
  const table = byId("calendar-days");
  table.replaceChildren();
  const date = new Date(displayedMonth);
  const firstColumn = (date.getDay() + 6) % 7;
  const monthIndex = date.getMonth();

  for (let week = 0; date.getMonth() === monthIndex; week++) {
    const row = table.insertRow();
    for (let column = 0; column < 7; column++) {
      const cell = row.insertCell();
      if ((week === 0 && column < firstColumn) || date.getMonth() !== monthIndex) continue;

      const key = dateKey(date);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "calendar-day";
      button.textContent = date.getDate();
      button.dataset.date = key;
      button.setAttribute("aria-label", fullDate.format(date));
      button.setAttribute("aria-pressed", String(key === selectedDate));
      if (key === today) button.setAttribute("aria-current", "date");
      button.addEventListener("click", () => {
        selectedDate = key;
        table.querySelector('[aria-pressed="true"]')?.setAttribute("aria-pressed", "false");
        button.setAttribute("aria-pressed", "true");
        renderPlannedTasks();
      });
      cell.append(button);
      date.setDate(date.getDate() + 1);
    }
  }
}

function renderPlannedTasks() {
  setDateLabel(byId("selected-date"), selectedDate);
  renderTaskList(selectedDate);
}

function moveMonth(offset) {
  displayedMonth.setMonth(displayedMonth.getMonth() + offset);
  renderCalendar();
}

// Gdy dziś jeszcze trwa, seria może kończyć się wczoraj.
function currentStreak() {
  const date = fromDateKey(today);
  if (!isComplete(tasksFor(today))) date.setDate(date.getDate() - 1);
  let streak = 0;
  while (isComplete(tasksFor(dateKey(date)))) {
    streak++;
    date.setDate(date.getDate() - 1);
  }
  return streak;
}

function createHistoryDay(key, completed, allComplete) {
  const article = document.createElement("article");
  article.className = "history-day";
  const header = document.createElement("header");
  header.className = "panel-heading";
  const heading = document.createElement("h3");
  const time = document.createElement("time");
  setDateLabel(time, key, historyDate);
  heading.append(time);
  header.append(heading);
  if (allComplete) {
    const badge = document.createElement("span");
    badge.className = "completion";
    badge.textContent = "Dzień zaliczony";
    header.append(badge);
  }
  const list = document.createElement("ul");
  list.className = "task-list";
  for (const task of completed) {
    const item = document.createElement("li");
    item.className = "task history-task";
    const check = document.createElement("span");
    check.className = "history-check";
    check.setAttribute("aria-hidden", "true");
    item.append(check, task.title);
    list.append(item);
  }
  article.append(header, list);
  return article;
}

function renderProgress() {
  const history = byId("history-list");
  history.replaceChildren();
  let completedDays = 0;
  let completedTasks = 0;

  for (const key of Object.keys(days).sort().reverse()) {
    if (key > today) continue;
    const tasks = tasksFor(key);
    const completed = tasks.filter((task) => task.done);
    if (!completed.length) continue;
    const allComplete = isComplete(tasks);
    completedDays += Number(allComplete);
    completedTasks += completed.length;
    history.append(createHistoryDay(key, completed, allComplete));
  }
  if (!completedTasks) {
    const empty = document.createElement("p");
    empty.className = "muted empty-history";
    empty.textContent = "Brak wykonanych zadań. Oznacz zadanie jako wykonane w widoku Dzisiaj, aby pojawiło się w historii.";
    history.append(empty);
  }
  const streak = currentStreak();
  byId("streak").textContent = streak === 1 ? "1 dzień" : `${streak} dni`;
  byId("completed-days").textContent = completedDays;
  byId("total-completed").textContent = completedTasks;
}

function renderView() {
  if (view === "dashboard") renderDashboard();
  if (view === "planner") renderPlannedTasks();
  if (view === "progress") renderProgress();
}

function refresh() {
  const date = dateKey(new Date());
  if (date !== today) {
    today = date;
    if (view === "planner") renderCalendar();
  }
  try {
    days = readDays();
    byId("page-error").textContent = "";
  } catch {
    storageError();
  }
  renderView();
}

if (view !== "progress") {
  byId("add-task").addEventListener("click", () => openTaskDialog(view === "dashboard" ? today : selectedDate));
  byId("task-form").addEventListener("submit", submitTask);
  byId("task-title").addEventListener("input", () => {
    byId("task-title").removeAttribute("aria-invalid");
    byId("task-error").textContent = "";
  });
  byId("cancel-task").addEventListener("click", () => byId("task-dialog").close());
}
if (view === "planner") {
  byId("previous-month").addEventListener("click", () => moveMonth(-1));
  byId("next-month").addEventListener("click", () => moveMonth(1));
  renderCalendar();
}
refresh();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) refresh();
});
window.addEventListener("storage", (event) => {
  if (event.key === STORAGE_KEY || event.key === null) refresh();
});
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refresh();
});
window.setInterval(() => {
  if (dateKey(new Date()) !== today) refresh();
}, 15000);
