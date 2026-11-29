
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
