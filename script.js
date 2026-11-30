<<<<<<< HEAD
"use strict";

// GHAR SAARTHI keeps this family demo on one browser and device.
const STORAGE_KEY = "gharSaarthiTasks";
const taskInput = document.getElementById("taskInput");
const dialogTask = document.getElementById("dialogTask");
const dialogDate = document.getElementById("dialogDate");
const dialogAssignee = document.getElementById("dialogAssignee");
const reviewForm = document.getElementById("reviewForm");
const taskList = document.getElementById("taskList");
const language = document.getElementById("language");
const filterInput = document.getElementById("taskFilter");
const reviewCard = document.getElementById("reviewCard");
const reviewWarning = document.getElementById("reviewWarning");
const voiceStatus = document.getElementById("voiceStatus");
const briefingStatus = document.getElementById("briefingStatus");
const today = new Date();
const todayKey = dateKey(today);

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function shiftDate(days) {
  const result = new Date();
  result.setDate(result.getDate() + days);
  return dateKey(result);
}

const messages = {
  "en-IN": {
    tagline: "A little more in sync, every day", familyLabel: "My family", eyebrow: "HOME, IN HARMONY",
    greeting: "Good morning, family", subtitle: "Little reminders make a smoother day for everyone.",
    voiceTitle: "🎙 Say it, we’ll sort it", voiceTag: "EN · HI · MR", voiceDescription: "Add a family reminder while your hands are busy. Check the details before it joins your list.",
    voiceHint: "Tap the microphone and say a task.", trySaying: "Try saying:", reviewTitle: "Check before adding", voiceHeard: "I heard",
    editButton: "Edit details", confirmButton: "Add to family list", addTitle: "Add a household task", quickAdd: "Quick add",
    taskLabel: "WHAT NEEDS DOING?", dateLabel: "WHEN?", assignLabel: "WHO WILL DO IT?", formHelp: "Tasks stay saved in this browser on this device.",
    everyone: "Everyone", addButton: "＋ Add to family list", overview: "At a glance", pending: "TO DO", todayTasks: "DUE TODAY", completed: "DONE",
    familyProgress: "Family progress", briefing: "☀ Morning check-in", briefingDescription: "Hear what’s due today and what’s still waiting from earlier.",
    briefingButton: "▶ Play today’s briefing", howItWorks: "Made for real homes", privacyNote: "Voice is optional. Your tasks stay in this browser, and you can type any reminder instead.",
    taskList: "Your family’s list", everything: "Everything", toDo: "To do", done: "Done", demoButton: "Load demo", savedLocally: "Saved on this device",
    footer: "Small reminders. Shared care. A happier home.", todayLabel: "Today", dueToday: "Due today", overdue: "Overdue", noDate: "No due date", empty: "Your family list is clear. Add the first reminder, or load a demo.",
    taskCount: count => `${count} task${count === 1 ? "" : "s"}`,
    noDateReview: "No date was detected. Choose a date above, or confirm to save without one.",
    datedReview: "Check the task, date, and person. You can edit any detail before saving.",
    added: "Added to your family list.", emptyInput: "Please enter a task first.",
    recognitionUnsupported: "Voice recognition isn’t available in this browser. You can type the task below.", listening: "Listening… say your reminder.",
    noSpeech: "I didn’t catch that. Please try again, or type the reminder.", denied: "Microphone access was blocked. Allow it in browser settings, or type the reminder.",
    network: "The browser’s voice service is unavailable. Please try again or type the reminder.",
    genericError: "I couldn’t understand that. Please try again or type the reminder.",
    briefingEmpty: "Good morning! Nothing is waiting today. Have a lovely day!", briefingStart: "Good morning!",
    dueLine: count => `${count} task${count === 1 ? " is" : "s are"} due today.`, overdueLine: count => `${count} earlier task${count === 1 ? " is" : "s are"} still waiting.`,
    assignedTo: name => `Assigned to ${name}.`, sampleAdded: "Demo reminders added. You can complete or delete them anytime.", noTasks: "No tasks match this filter."
  },
  "hi-IN": {
    tagline: "हर दिन थोड़ा बेहतर तालमेल", familyLabel: "मेरा परिवार", eyebrow: "घर, साथ-साथ",
    greeting: "सुप्रभात, परिवार", subtitle: "छोटी याद दिलाने वाली बातें दिन आसान बनाती हैं।",
    voiceTitle: "🎙 बोलिए, हम लिखेंगे", voiceTag: "EN · HI · MR", voiceDescription: "काम करते हुए घर की बात बोलें। सूची में जोड़ने से पहले विवरण देख लें।",
    voiceHint: "माइक दबाकर अपना काम बोलें।", trySaying: "ऐसे बोलकर देखें:", reviewTitle: "जोड़ने से पहले जाँचें", voiceHeard: "मैंने सुना",
    editButton: "विवरण बदलें", confirmButton: "परिवार की सूची में जोड़ें", addTitle: "घर का काम जोड़ें", quickAdd: "जल्दी जोड़ें",
    taskLabel: "क्या करना है?", dateLabel: "कब?", assignLabel: "कौन करेगा?", formHelp: "काम इसी डिवाइस के ब्राउज़र में सेव रहते हैं।",
    everyone: "सब लोग", addButton: "＋ परिवार की सूची में जोड़ें", overview: "एक नज़र में", pending: "बाकी", todayTasks: "आज", completed: "पूरे",
    familyProgress: "परिवार की प्रगति", briefing: "☀ सुबह की जानकारी", briefingDescription: "आज के काम और पहले से बाकी काम सुनें।",
    briefingButton: "▶ आज की जानकारी सुनें", howItWorks: "हर घर के लिए", privacyNote: "आवाज़ का इस्तेमाल ज़रूरी नहीं। काम इसी ब्राउज़र में रहते हैं; आप लिख भी सकते हैं।",
    taskList: "परिवार के काम", everything: "सभी", toDo: "बाकी", done: "पूरे", demoButton: "डेमो दिखाएँ", savedLocally: "इस डिवाइस पर सेव",
    footer: "छोटी यादें। साझा ज़िम्मेदारी। खुशहाल घर।", todayLabel: "आज", dueToday: "आज करना है", overdue: "समय निकल गया", noDate: "तारीख नहीं", empty: "परिवार की सूची खाली है। पहला काम जोड़ें या डेमो देखें।",
    taskCount: count => `${count} काम`, noDateReview: "तारीख सुनाई नहीं दी। ऊपर तारीख चुनें या बिना तारीख के जोड़ने की पुष्टि करें।",
    datedReview: "काम, तारीख और व्यक्ति जाँचें। सेव करने से पहले विवरण बदल सकते हैं।", added: "परिवार की सूची में जोड़ दिया।", emptyInput: "पहले कोई काम लिखें।",
    recognitionUnsupported: "इस ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है। नीचे काम लिख सकते हैं।", listening: "सुन रहे हैं… अपना काम बोलें।",
    noSpeech: "आवाज़ समझ नहीं आई। फिर से बोलें या काम लिखें।", denied: "माइक की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें या काम लिखें।",
    network: "ब्राउज़र की आवाज़ सेवा उपलब्ध नहीं है। फिर कोशिश करें या काम लिखें।", genericError: "समझ नहीं आया। फिर कोशिश करें या काम लिखें।",
    briefingEmpty: "सुप्रभात! आज कोई काम बाकी नहीं है। आपका दिन शुभ हो!", briefingStart: "सुप्रभात!",
    dueLine: count => `आज ${count} काम ${count === 1 ? "है" : "हैं"}।`, overdueLine: count => `पहले के ${count} काम अभी बाकी ${count === 1 ? "है" : "हैं"}।`,
    assignedTo: name => `${name} को दिया गया।`, sampleAdded: "डेमो काम जोड़ दिए। आप इन्हें कभी भी पूरा या हटा सकते हैं।", noTasks: "इस फ़िल्टर में कोई काम नहीं है।"
  },
  "mr-IN": {
    tagline: "दररोज थोडा अधिक समन्वय", familyLabel: "माझे कुटुंब", eyebrow: "घर, एकत्र",
    greeting: "शुभ सकाळ, कुटुंबा", subtitle: "छोट्या आठवणींमुळे प्रत्येकाचा दिवस सोपा होतो.",
    voiceTitle: "🎙 सांगा, आम्ही लिहितो", voiceTag: "EN · HI · MR", voiceDescription: "काम करता करता घरची आठवण सांगा. यादीत जोडण्यापूर्वी तपशील तपासा.",
    voiceHint: "माइक दाबून काम सांगा.", trySaying: "असे बोलून पाहा:", reviewTitle: "जोडण्यापूर्वी तपासा", voiceHeard: "मला असे ऐकू आले",
    editButton: "तपशील बदला", confirmButton: "कुटुंबाच्या यादीत जोडा", addTitle: "घरचे काम जोडा", quickAdd: "लगेच जोडा",
    taskLabel: "काय करायचे आहे?", dateLabel: "कधी?", assignLabel: "कोण करणार?", formHelp: "कामे या डिव्हाइसच्या ब्राउझरमध्ये जतन होतात.",
    everyone: "सगळे", addButton: "＋ कुटुंबाच्या यादीत जोडा", overview: "एका नजरेत", pending: "बाकी", todayTasks: "आज", completed: "पूर्ण",
    familyProgress: "कुटुंबाची प्रगती", briefing: "☀ सकाळचा आढावा", briefingDescription: "आजची आणि आधीपासून बाकी असलेली कामे ऐका.",
    briefingButton: "▶ आजचा आढावा ऐका", howItWorks: "प्रत्येक घरासाठी", privacyNote: "आवाज वापरणे ऐच्छिक आहे. कामे या ब्राउझरमध्ये राहतात; तुम्ही ती टाइपही करू शकता.",
    taskList: "कुटुंबाची कामांची यादी", everything: "सर्व", toDo: "बाकी", done: "पूर्ण", demoButton: "डेमो दाखवा", savedLocally: "या डिव्हाइसवर जतन",
    footer: "छोट्या आठवणी. सामायिक जबाबदारी. आनंदी घर.", todayLabel: "आज", dueToday: "आज करायचे", overdue: "मुदत संपली", noDate: "तारीख नाही", empty: "कुटुंबाची यादी रिकामी आहे. पहिले काम जोडा किंवा डेमो पाहा.",
    taskCount: count => `${count} कामे`, noDateReview: "तारीख समजली नाही. वर तारीख निवडा किंवा तारखेशिवाय जोडण्याची पुष्टी करा.",
    datedReview: "काम, तारीख आणि व्यक्ती तपासा. जतन करण्यापूर्वी तपशील बदलू शकता.", added: "कुटुंबाच्या यादीत जोडले.", emptyInput: "आधी एखादे काम लिहा.",
    recognitionUnsupported: "या ब्राउझरमध्ये आवाज ओळख उपलब्ध नाही. खाली काम टाइप करा.", listening: "ऐकत आहे… तुमचे काम सांगा.",
    noSpeech: "आवाज समजला नाही. पुन्हा बोला किंवा काम टाइप करा.", denied: "माइकची परवानगी मिळाली नाही. ब्राउझर सेटिंगमध्ये परवानगी द्या किंवा काम टाइप करा.",
    network: "ब्राउझरची आवाज सेवा उपलब्ध नाही. पुन्हा प्रयत्न करा किंवा काम टाइप करा.", genericError: "समजले नाही. पुन्हा प्रयत्न करा किंवा काम टाइप करा.",
    briefingEmpty: "शुभ सकाळ! आज कोणतेही काम बाकी नाही. तुमचा दिवस छान जावो!", briefingStart: "शुभ सकाळ!",
    dueLine: `आजची कामे यादीत आहेत.`, overdueLine: `आधीची काही कामे अजून बाकी आहेत.`, assignedTo: name => `${name} यांना दिले आहे.`,
    sampleAdded: "डेमोची कामे जोडली आहेत. ती कधीही पूर्ण करा किंवा हटवा.", noTasks: "या फिल्टरमध्ये कोणतेही काम नाही."
  }
};

Object.assign(messages["en-IN"], { reviewTitle: "Add this task?", reviewCheck: "Please confirm", cancelButton: "Cancel", confirmButton: "Add task" });
Object.assign(messages["hi-IN"], { reviewTitle: "यह काम जोड़ें?", reviewCheck: "कृपया पुष्टि करें", cancelButton: "रद्द करें", confirmButton: "काम जोड़ें" });
Object.assign(messages["mr-IN"], { reviewTitle: "हे काम जोडायचे?", reviewCheck: "कृपया पुष्टी करा", cancelButton: "रद्द करा", confirmButton: "काम जोडा" });

function t() { return messages[language.value] || messages["en-IN"]; }
function todayDisplay() {
  return new Intl.DateTimeFormat(language.value, { weekday: "long", month: "long", day: "numeric" }).format(new Date());
}
document.getElementById("todayLabel").textContent = todayDisplay();
document.getElementById("year").textContent = String(new Date().getFullYear());

let tasks = [];
try {
  const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (Array.isArray(stored)) {
    tasks = stored.filter(item => item && typeof item.name === "string").map(item => ({
      id: String(item.id || `${Date.now()}-${Math.random()}`), name: item.name.slice(0, 140),
      dueDate: typeof item.dueDate === "string" ? item.dueDate : "",
      assignee: typeof item.assignee === "string" ? item.assignee : "Family",
      completed: Boolean(item.completed), createdAt: item.createdAt || new Date().toISOString()
    }));
  }
} catch (error) { console.warn("Could not load saved family tasks.", error); }

function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch (error) { console.error("Could not save tasks.", error); voiceStatus.textContent = "Browser storage is full or unavailable. Your changes may not persist."; }
}

function formatDate(value) {
  if (!value) return t().noDate;
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(language.value, { month: "short", day: "numeric" }).format(new Date(year, month - 1, day));
}

function makeTask(name, dueDate, assignee) {
  return { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name: name.trim().slice(0, 140), dueDate, assignee, completed: false, createdAt: new Date().toISOString() };
}

function updateCounts() {
  const pending = tasks.filter(task => !task.completed);
  const completed = tasks.length - pending.length;
  const dueToday = pending.filter(task => task.dueDate === todayKey).length;
  const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  document.getElementById("pendingCount").textContent = String(pending.length);
  document.getElementById("todayCount").textContent = String(dueToday);
  document.getElementById("completedCount").textContent = String(completed);
  document.getElementById("progressBar").style.width = `${percent}%`;
  document.getElementById("progressText").textContent = `${percent}%`;
}

function renderTasks() {
  taskList.replaceChildren();
  const currentFilter = filterInput.value;
  const visible = tasks.filter(task => currentFilter === "all" || (currentFilter === "pending" ? !task.completed : task.completed));
  visible.sort((a, b) => Number(a.completed) - Number(b.completed) || (a.dueDate || "9999").localeCompare(b.dueDate || "9999") || a.name.localeCompare(b.name));
  if (!visible.length) {
    const empty = document.createElement("div"); empty.className = "empty";
    const icon = document.createElement("div"); icon.className = "empty-icon"; icon.textContent = tasks.length ? "🧺" : "🌿";
    const copy = document.createElement("div"); copy.textContent = tasks.length ? t().noTasks : t().empty;
    empty.append(icon, copy); taskList.append(empty);
  }
  visible.forEach(task => {
    const row = document.createElement("article"); row.className = `task${task.completed ? " completed" : ""}`;
    const check = document.createElement("input"); check.type = "checkbox"; check.className = "task-check"; check.checked = task.completed;
    check.setAttribute("aria-label", `${task.completed ? "Mark pending" : "Mark complete"}: ${task.name}`);
    check.addEventListener("change", () => { task.completed = check.checked; saveTasks(); renderTasks(); });
    const main = document.createElement("div"); main.className = "task-main";
    const title = document.createElement("div"); title.className = "task-title"; title.textContent = task.name;
    const meta = document.createElement("div"); meta.className = "task-meta";
    const date = document.createElement("span"); date.className = "meta-chip";
    if (task.dueDate && task.dueDate < todayKey && !task.completed) { date.classList.add("overdue"); date.textContent = `${t().overdue} · ${formatDate(task.dueDate)}`; }
    else if (task.dueDate === todayKey) { date.classList.add("due-today"); date.textContent = t().dueToday; }
    else date.textContent = formatDate(task.dueDate);
    const owner = document.createElement("span"); owner.className = "meta-chip"; owner.textContent = `👤 ${task.assignee || "Family"}`;
    meta.append(date, owner); main.append(title, meta);
    const remove = document.createElement("button"); remove.type = "button"; remove.className = "task-delete"; remove.textContent = "×"; remove.setAttribute("aria-label", `Delete ${task.name}`);
    remove.addEventListener("click", () => { tasks = tasks.filter(item => item.id !== task.id); saveTasks(); renderTasks(); });
    row.append(check, main, remove); taskList.append(row);
  });
  document.getElementById("listCount").textContent = t().taskCount(visible.length);
  updateCounts();
}

function addTask(name, dueDate, assignee) {
  const cleanName = name.trim();
  if (!cleanName) return false;
  tasks.push(makeTask(cleanName, dueDate, assignee || "Family")); saveTasks(); renderTasks();
  return true;
}

document.getElementById("addTaskButton").addEventListener("click", () => openReview(taskInput.value));
taskInput.addEventListener("keydown", event => { if (event.key === "Enter") { event.preventDefault(); openReview(taskInput.value); } });
filterInput.addEventListener("change", renderTasks);

function applyTranslations() {
  const dict = t();
  document.documentElement.lang = language.value.slice(0, 2);
  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (typeof dict[key] === "string") element.textContent = dict[key];
  });
  document.getElementById("greeting").textContent = dict.greeting;
  document.getElementById("subtitle").textContent = dict.subtitle;
  document.getElementById("todayLabel").textContent = todayDisplay();
  taskInput.placeholder = language.value === "hi-IN" ? "जैसे: बिजली का बिल भरना" : language.value === "mr-IN" ? "उदा. वीज बिल भरणे" : "e.g. Pay the electricity bill";
  const filterOptions = filterInput.options;
  filterOptions[0].textContent = dict.everything; filterOptions[1].textContent = dict.toDo; filterOptions[2].textContent = dict.done;
  initAssigneeOptions();
  if (reviewCard.open) updateReviewWarning();
  renderTasks();
  if (!recognition) voiceStatus.textContent = dict.recognitionUnsupported;
}
language.addEventListener("change", applyTranslations);

function normalizeVoiceTranscript(raw) {
  let text = raw.trim().replace(/[.!?।]+$/u, "").replace(/\s+/g, " ");
  let dueDate = "";
  let datePattern = null;
  const patterns = [
    { re: /\bday after tomorrow\b|\bparso\b|\bparva\b|परसों|परवा/iu, days: 2 },
    { re: /\btomorrow\b|\bkal\b|\budya\b|कल|उद्या/iu, days: 1 },
    { re: /\btoday\b|\baaj\b|आज/iu, days: 0 },
    { re: /\bnext week\b|\bpudhchya aathavdyat\b|पुढच्या आठवड्यात|अगले हफ़्ते/iu, days: 7 }
  ];
  for (const candidate of patterns) {
    const match = text.match(candidate.re);
    if (match) { dueDate = shiftDate(candidate.days); datePattern = match[0]; break; }
  }
  if (datePattern) text = text.replace(new RegExp(datePattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "iu"), " ");
  text = text.replace(/\b(remind everyone to|remind me to|please|remind us to|add to (?:the )?(?:shopping|grocery) list|remind everyone|remind me)\b/giu, " ")
    .replace(/^(?:कल|उद्या|आज|परसों|परवा)\s*/u, "").replace(/\s+/g, " ").trim();

  // Never infer an owner just because a task mentions a family member.
  // Only accept an explicit assignment phrase; otherwise keep it shared.
  let assignee = "Family";
  const assignment = text.match(/\b(?:assign(?: it)? to|assigned to|give (?:this )?to)\s+(aai|baba|meera|rohan)\b/iu);
  if (assignment) {
    const spokenName = assignment[1].toLowerCase();
    assignee = spokenName === "aai" ? "Aai" : spokenName === "baba" ? "Baba" : spokenName === "meera" ? "Meera" : "Rohan";
    text = text.replace(assignment[0], " ").replace(/\s+/g, " ").trim();
  }
  return { name: text || raw.trim(), dueDate, assignee };
}

function updateReviewWarning() {
  reviewWarning.textContent = dialogDate.value ? t().datedReview : t().noDateReview;
}

// Single confirmation flow for typed and spoken tasks. Nothing is saved here:
// the dialog is prefilled, and only "Add task" saves.
function openReview(sourceText) {
  if (!sourceText.trim()) {
    taskInput.setCustomValidity(t().emptyInput);
    taskInput.reportValidity();
    taskInput.setCustomValidity("");
    taskInput.focus();
    return;
  }
  const parsed = normalizeVoiceTranscript(sourceText);
  dialogTask.value = parsed.name;
  dialogDate.value = parsed.dueDate;
  dialogAssignee.value = parsed.assignee; // "Family" unless explicitly assigned
  updateReviewWarning();
  if (!reviewCard.open) reviewCard.showModal();
  dialogTask.focus();
}

dialogDate.addEventListener("change", updateReviewWarning);
reviewForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!dialogTask.value.trim()) {
    dialogTask.setCustomValidity(t().emptyInput);
    dialogTask.reportValidity();
    dialogTask.setCustomValidity("");
    return;
  }
  if (addTask(dialogTask.value, dialogDate.value, dialogAssignee.value)) {
    taskInput.value = "";
    reviewCard.close();
    voiceStatus.textContent = t().added;
  }
});
document.getElementById("cancelReview").addEventListener("click", () => reviewCard.close());
reviewCard.addEventListener("close", () => taskInput.focus());

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let listening = false;
const micButton = document.getElementById("micButton");
function resetMic() {
  listening = false;
  micButton.disabled = false;
  micButton.classList.remove("is-listening");
  micButton.setAttribute("aria-label", language.value === "en-IN" ? "Start voice input" : language.value === "hi-IN" ? "बोलकर काम जोड़ें" : "बोलून काम जोडा");
}
if (SpeechRecognition) {
  recognition = new SpeechRecognition(); recognition.continuous = false; recognition.interimResults = false; recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    listening = true;
    micButton.disabled = true;
    micButton.classList.add("is-listening");
    micButton.setAttribute("aria-label", language.value === "en-IN" ? "Listening" : language.value === "hi-IN" ? "सुन रहे हैं" : "ऐकत आहे");
    voiceStatus.textContent = t().listening;
  };
  recognition.onresult = event => {
    const transcript = Array.from(event.results).map(result => result[0].transcript).join(" ").trim();
    if (!transcript) { voiceStatus.textContent = t().noSpeech; return; }
    openReview(transcript);
    voiceStatus.textContent = language.value === "en-IN" ? "Check the task in the confirmation dialog." : language.value === "hi-IN" ? "पुष्टि वाले संवाद में काम की जानकारी जाँचें।" : "पुष्टीच्या संवादात कामाचा तपशील तपासा.";
  };
  recognition.onerror = event => {
    const errors = { "not-allowed": t().denied, "service-not-allowed": t().denied, "no-speech": t().noSpeech, network: t().network, "audio-capture": t().denied };
    voiceStatus.textContent = errors[event.error] || t().genericError;
  };
  recognition.onend = resetMic;
  micButton.addEventListener("click", () => {
    if (listening) return;
    try { recognition.lang = language.value; recognition.start(); }
    catch (error) { console.warn("Could not start voice recognition.", error); voiceStatus.textContent = t().genericError; resetMic(); }
  });
} else {
  micButton.addEventListener("click", () => { voiceStatus.textContent = t().recognitionUnsupported; taskInput.focus(); });
}

function speak(message) {
  if (!("speechSynthesis" in window)) { briefingStatus.textContent = language.value === "en-IN" ? "Speech playback isn’t available in this browser. Read the task list below." : "या ब्राउझरमध्ये आवाज उपलब्ध नाही. खालील कामांची यादी पाहा."; return; }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(message); utterance.lang = language.value; utterance.rate = 0.9; utterance.pitch = 1;
  utterance.onstart = () => { briefingStatus.textContent = language.value === "en-IN" ? "Playing your family briefing…" : language.value === "hi-IN" ? "परिवार की जानकारी सुनाई जा रही है…" : "कुटुंबाचा आढावा सुरू आहे…"; };
  utterance.onend = () => { briefingStatus.textContent = ""; };
  window.speechSynthesis.speak(utterance);
}

document.getElementById("briefingButton").addEventListener("click", () => {
  const pending = tasks.filter(task => !task.completed);
  const due = pending.filter(task => task.dueDate === todayKey);
  const overdue = pending.filter(task => task.dueDate && task.dueDate < todayKey);
  let lines;
  if (!pending.length) lines = [t().briefingEmpty];
  else {
    lines = [t().briefingStart, t().dueLine(due.length)];
    due.forEach(task => lines.push(`${task.name}. ${t().assignedTo(task.assignee)} `));
    if (overdue.length) lines.push(t().overdueLine(overdue.length));
    overdue.forEach(task => lines.push(`${task.name}. ${t().assignedTo(task.assignee)} `));
    const later = pending.filter(task => task.dueDate && task.dueDate > todayKey);
    if (later.length) lines.push(`${later.length} more task${later.length === 1 ? "" : "s"} coming up.`);
    const unplanned = pending.filter(task => !task.dueDate);
    if (unplanned.length) lines.push(`${unplanned.length} task${unplanned.length === 1 ? "" : "s"} without a due date.`);
  }
  speak(lines.join(" "));
});

document.getElementById("demoButton").addEventListener("click", () => {
  if (tasks.some(task => task.name.toLowerCase().includes("electricity bill") || task.name.includes("दूध"))) return;
  tasks.push(makeTask("Pay the electricity bill", todayKey, "Baba"));
  tasks.push(makeTask("Buy milk and vegetables", shiftDate(1), "Aai"));
  tasks.push(makeTask("Water the balcony plants", "", "Meera"));
  saveTasks(); renderTasks();
  voiceStatus.textContent = t().sampleAdded;
});

function initAssigneeOptions() {
  const labels = language.value === "hi-IN" ? ["सब लोग", "आई", "बाबा", "मीरा", "रोहन"] : language.value === "mr-IN" ? ["सगळे", "आई", "बाबा", "मीरा", "रोहन"] : ["Everyone", "Aai", "Baba", "Meera", "Rohan"];
  Array.from(dialogAssignee.options).forEach((option, index) => { option.textContent = labels[index] || option.value; });
}
applyTranslations();
=======

"use strict";

// ==========================================
// GHAR SAARTHI - MAIN JAVASCRIPT
// ==========================================

// 1. GET HTML ELEMENTS

const taskInput = document.getElementById("taskInput");
const addTaskButton = document.getElementById("addTaskButton");
const micButton = document.getElementById("micButton");
const voiceStatus = document.getElementById("voiceStatus");
const taskList = document.getElementById("taskList");
const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");
const language = document.getElementById("language");
const briefingButton = document.getElementById("briefingButton");
const greeting = document.getElementById("greeting");

// 2. TRANSLATIONS

const translations = {
    "en-IN": {
        tagline: "Your family's voice-first household assistant",
        greeting: "Welcome to GHAR SAARTHI!",
        subtitle: "One family. One organised home. Everything remembered.",
        voiceTitle: "🎙️ Speak Your Task",
        voiceDescription: "Simply speak and let GHAR SAARTHI organise your tasks.",
        voiceHint: "Tap the microphone to start speaking.",
        taskTitle: "📝 Add a Household Task",
        taskPlaceholder: "Example: Pay electricity bill",
        addButton: "+ Add Task",
        overview: "📊 Household Overview",
        pending: "Pending Tasks",
        completed: "Completed Tasks",
        briefing: "☀️ Morning Briefing",
        briefingDescription: "Listen to your family's daily task summary.",
        briefingButton: "▶ Play Morning Briefing",
        taskList: "🏡 Family Task List",
        empty: "No tasks yet. Add your first family task!",
        done: "Done",
        undo: "Undo",
        delete: "Delete",
        confirm: "Should I add this task?",
        added: "Task added successfully!",
        cancelled: "You can edit the task and add it manually.",
        listening: "Listening... Speak your task now.",
        unsupported: "Speech recognition is not supported in this browser. Please type your task.",
        network: "Chrome's speech recognition service is unavailable. Your internet may still be working. Please try again or type your task.",
        denied: "Microphone permission denied. Allow microphone access in browser settings.",
        noSpeech: "No speech detected. Please try speaking again.",
        audio: "No microphone detected. Check your microphone connection.",
        service: "Speech recognition service is unavailable. Please try again later.",
        genericError: "Voice recognition failed. Please try again or type your task.",
        startError: "Could not start the microphone. Refresh the page and try again.",
        briefingEmpty: "You have no pending tasks. Have a wonderful day!",
        briefingStart: "Good morning! You have",
        briefingMiddle: "pending tasks and",
        briefingEnd: "completed tasks. Your pending tasks are:",
        deleteConfirm: "Are you sure you want to delete this task?",
        emptyInput: "Please enter a task first!"
    },

    "hi-IN": {
        tagline: "आपके परिवार का वॉइस असिस्टेंट",
        greeting: "GHAR SAARTHI में आपका स्वागत है!",
        subtitle: "एक परिवार। एक व्यवस्थित घर। हर काम याद रहेगा।",
        voiceTitle: "🎙️ अपना काम बोलें",
        voiceDescription: "बोलकर अपने घर के काम आसानी से व्यवस्थित करें।",
        voiceHint: "बोलने के लिए माइक्रोफ़ोन दबाएँ।",
        taskTitle: "📝 घर का काम जोड़ें",
        taskPlaceholder: "उदाहरण: बिजली का बिल भरना",
        addButton: "+ काम जोड़ें",
        overview: "📊 घर का विवरण",
        pending: "बाकी काम",
        completed: "पूरे हुए काम",
        briefing: "☀️ सुबह की जानकारी",
        briefingDescription: "परिवार के रोज़ के काम सुनें।",
        briefingButton: "▶ सुबह की जानकारी सुनें",
        taskList: "🏡 परिवार के काम",
        empty: "अभी कोई काम नहीं है। अपना पहला काम जोड़ें!",
        done: "पूरा",
        undo: "वापस",
        delete: "हटाएँ",
        confirm: "क्या मैं यह काम जोड़ दूँ?",
        added: "काम सफलतापूर्वक जोड़ दिया गया!",
        cancelled: "आप काम में बदलाव करके खुद जोड़ सकते हैं।",
        listening: "सुन रहा हूँ... अपना काम बोलें।",
        unsupported: "इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। कृपया काम टाइप करें।",
        network: "ब्राउज़र की वॉइस सेवा उपलब्ध नहीं है। इंटरनेट चलने पर भी ऐसा हो सकता है। दोबारा कोशिश करें या काम टाइप करें।",
        denied: "माइक्रोफ़ोन की अनुमति नहीं है। ब्राउज़र सेटिंग में अनुमति दें।",
        noSpeech: "आवाज़ नहीं मिली। कृपया दोबारा बोलें।",
        audio: "माइक्रोफ़ोन नहीं मिला। अपना माइक्रोफ़ोन जाँचें।",
        service: "वॉइस सेवा उपलब्ध नहीं है। बाद में कोशिश करें।",
        genericError: "आवाज़ पहचानने में समस्या हुई। दोबारा कोशिश करें या टाइप करें।",
        startError: "माइक्रोफ़ोन शुरू नहीं हुआ। पेज रीफ्रेश करके कोशिश करें।",
        briefingEmpty: "आपका कोई काम बाकी नहीं है। आपका दिन शुभ हो!",
        briefingStart: "सुप्रभात! आपके",
        briefingMiddle: "काम बाकी हैं और",
        briefingEnd: "काम पूरे हो चुके हैं। बाकी काम हैं:",
        deleteConfirm: "क्या आप यह काम हटाना चाहते हैं?",
        emptyInput: "कृपया पहले कोई काम लिखें!"
    },

    "mr-IN": {
        tagline: "तुमच्या कुटुंबासाठी व्हॉइस असिस्टंट",
        greeting: "GHAR SAARTHI मध्ये तुमचे स्वागत आहे!",
        subtitle: "एक कुटुंब. एक व्यवस्थित घर. प्रत्येक काम लक्षात राहील.",
        voiceTitle: "🎙️ तुमचे काम सांगा",
        voiceDescription: "बोलून घरातील कामे सहजपणे व्यवस्थित करा.",
        voiceHint: "बोलण्यासाठी मायक्रोफोन दाबा.",
        taskTitle: "📝 घरातील काम जोडा",
        taskPlaceholder: "उदाहरण: वीज बिल भरणे",
        addButton: "+ काम जोडा",
        overview: "📊 घराचा आढावा",
        pending: "बाकी कामे",
        completed: "पूर्ण झालेली कामे",
        briefing: "☀️ सकाळचा आढावा",
        briefingDescription: "कुटुंबातील रोजची कामे ऐका.",
        briefingButton: "▶ सकाळचा आढावा ऐका",
        taskList: "🏡 कुटुंबातील कामे",
        empty: "अजून कोणतेही काम नाही. पहिले काम जोडा!",
        done: "पूर्ण",
        undo: "पूर्ववत",
        delete: "हटवा",
        confirm: "हे काम जोडू का?",
        added: "काम यशस्वीरित्या जोडले!",
        cancelled: "तुम्ही कामात बदल करून स्वतः जोडू शकता.",
        listening: "ऐकत आहे... तुमचे काम सांगा.",
        unsupported: "या ब्राउझरमध्ये आवाज ओळखण्याची सुविधा नाही. कृपया काम टाइप करा.",
        network: "ब्राउझरची आवाज सेवा उपलब्ध नाही. इंटरनेट सुरू असतानाही असे होऊ शकते. पुन्हा प्रयत्न करा किंवा काम टाइप करा.",
        denied: "मायक्रोफोनची परवानगी नाही. ब्राउझर सेटिंगमध्ये परवानगी द्या.",
        noSpeech: "आवाज ऐकू आला नाही. कृपया पुन्हा बोला.",
        audio: "मायक्रोफोन सापडला नाही. मायक्रोफोन तपासा.",
        service: "आवाज सेवा उपलब्ध नाही. नंतर प्रयत्न करा.",
        genericError: "आवाज ओळखता आला नाही. पुन्हा प्रयत्न करा किंवा टाइप करा.",
        startError: "मायक्रोफोन सुरू झाला नाही. पेज रिफ्रेश करून पुन्हा प्रयत्न करा.",
        briefingEmpty: "आज कोणतेही काम बाकी नाही. तुमचा दिवस शुभ जावो!",
        briefingStart: "शुभ सकाळ! तुमची",
        briefingMiddle: "कामे बाकी आहेत आणि",
        briefingEnd: "कामे पूर्ण झाली आहेत. बाकी कामे:",
        deleteConfirm: "तुम्हाला हे काम हटवायचे आहे का?",
        emptyInput: "कृपया आधी काम लिहा!"
    }
};

// Current selected translations
function getText() {
    return translations[language.value] || translations["en-IN"];
}

// 3. LOAD SAVED TASKS

let tasks = [];

try {
    const savedTasks = localStorage.getItem("gharSaarthiTasks");
    tasks = savedTasks ? JSON.parse(savedTasks) : [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }
} catch (error) {
    console.error("Could not load saved tasks:", error);
    tasks = [];
}

// 4. SAVE TASKS

function saveTasks() {
    try {
        localStorage.setItem(
            "gharSaarthiTasks",
            JSON.stringify(tasks)
        );
    } catch (error) {
        console.error("Could not save tasks:", error);
        alert("Could not save tasks in this browser.");
    }
}

// 5. RENDER TASKS

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const item = document.createElement("div");

        item.className = "task-item";

        if (task.completed) {
            item.classList.add("completed");
        }

        const title = document.createElement("strong");
        title.textContent = task.name;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const completeButton = document.createElement("button");

        completeButton.type = "button";
        completeButton.textContent =
            task.completed ? getText().undo : getText().done;

        completeButton.addEventListener("click", () => {
            toggleTask(index);
        });

        const deleteButton = document.createElement("button");

        deleteButton.type = "button";
        deleteButton.textContent = getText().delete;
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", () => {
            deleteTask(index);
        });

        actions.append(completeButton, deleteButton);
        item.append(title, actions);
        taskList.appendChild(item);
    });

    pendingCount.textContent =
        tasks.filter(task => !task.completed).length;

    completedCount.textContent =
        tasks.filter(task => task.completed).length;

    if (tasks.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-message";
        empty.textContent = getText().empty;
        taskList.appendChild(empty);
    }
}

// 6. ADD TASK

function addTask(name) {
    const cleanName = name.trim();

    if (!cleanName) {
        alert(getText().emptyInput);
        return false;
    }

    tasks.push({
        id: Date.now(),
        name: cleanName,
        completed: false,
        createdAt: new Date().toISOString()
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    return true;
}

addTaskButton.addEventListener("click", () => {
    addTask(taskInput.value);
});

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask(taskInput.value);
    }
});

// 7. COMPLETE OR UNDO TASK

function toggleTask(index) {
    if (!tasks[index]) return;

    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    renderTasks();
}

// 8. DELETE TASK

function deleteTask(index) {
    if (!tasks[index]) return;

    if (!confirm(getText().deleteConfirm)) return;

    tasks.splice(index, 1);

    saveTasks();
    renderTasks();
}

// 9. CHANGE LANGUAGE

function changeLanguage() {
    const selected = language.value;
    const t = getText();

    document.documentElement.lang =
        selected.slice(0, 2);

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;

        if (t[key]) {
            element.textContent = t[key];
        }
    });

    greeting.textContent = t.greeting;
    document.getElementById("subtitle").textContent = t.subtitle;
    taskInput.placeholder = t.taskPlaceholder;

    // Update greeting and task list in selected language
    renderTasks();

    voiceStatus.textContent = t.voiceHint;
}

language.addEventListener("change", () => {
    changeLanguage();
});

// 10. VOICE RECOGNITION

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;

function resetMic() {
    isListening = false;
    micButton.disabled = false;
    micButton.textContent = "🎙️";
}

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
        isListening = true;
        micButton.disabled = true;
        micButton.textContent = "🔴";
        voiceStatus.textContent = getText().listening;
    };

    
recognition.onresult = event => {
    let spokenText = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
        spokenText += event.results[i][0].transcript;
    }

    taskInput.value = spokenText.trim();

    // Keep the latest recognised words visible
    if (event.results[event.results.length - 1].isFinal) {
        const finalText = spokenText.trim();

        if (!finalText) {
            voiceStatus.textContent = getText().noSpeech;
            return;
        }

        const confirmed = confirm(
            getText().confirm + "\n\n" + finalText
        );

        if (confirmed) {
            const added = addTask(finalText);

            if (added) {
                voiceStatus.textContent = getText().added;
            }
        } else {
            voiceStatus.textContent = getText().cancelled;
        }
    }
};

    recognition.onerror = event => {
        const errorMessages = {
            "network": "network",
            "not-allowed": "denied",
            "service-not-allowed": "service",
            "no-speech": "noSpeech",
            "audio-capture": "audio"
        };

        const messageKey = errorMessages[event.error];

        voiceStatus.textContent = messageKey
            ? getText()[messageKey]
            : getText().genericError;

        console.error("Speech recognition error:", event.error);

        resetMic();
    };

    recognition.onend = () => {
        resetMic();
    };

    micButton.addEventListener("click", () => {

        if (isListening) return;

        try {
            recognition.lang = language.value;
            recognition.start();
        } catch (error) {
            console.error("Could not start recognition:", error);
            voiceStatus.textContent = getText().startError;
            resetMic();
        }
    });

} else {

    micButton.addEventListener("click", () => {
        voiceStatus.textContent = getText().unsupported;
    });

}

// 11. TEXT TO SPEECH

function speak(message) {
    if (!("speechSynthesis" in window)) {
        alert(message);
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);

    utterance.lang = language.value;
    utterance.rate = 0.9;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

// 12. MORNING BRIEFING

briefingButton.addEventListener("click", () => {

    const t = getText();

    const pending =
        tasks.filter(task => !task.completed);

    const completed =
        tasks.filter(task => task.completed);

    let message;

    if (pending.length === 0) {
        message = t.briefingEmpty;
    } else {
        message =
            `${t.briefingStart} ${pending.length} ` +
            `${t.briefingMiddle} ${completed.length} ` +
            `${t.briefingEnd} ` +
            pending.map(task => task.name).join(". ");
    }

    speak(message);
});

// 13. GREETING

function setGreeting() {
    greeting.textContent = getText().greeting;
}

// 14. START THE APP

setGreeting();
changeLanguage();
renderTasks();

console.log("GHAR SAARTHI is ready!");
>>>>>>> 5dabf612c81d97289b62b26230cfbaf744cc3284
