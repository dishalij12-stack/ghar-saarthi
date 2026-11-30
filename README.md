<<<<<<< HEAD
# GHAR SAARTHI

**A voice-first family task manager for everyday household reminders.**

GHAR SAARTHI helps a household turn spoken or typed reminders into an organised family list. Add a due date and the person responsible, check off completed work, and play a spoken morning briefing in English, Hindi, or Marathi.

## Run with Docker

From the project folder, run:

```sh
docker compose up
```

Then open [http://localhost:3000](http://localhost:3000). Stop the app with `Ctrl+C`; use `docker compose down` to stop and remove the container.

## Try the demo

1. Select English, हिन्दी, or मराठी.
2. Choose **Load demo** to add example family tasks, or add your own.
3. Set a due date and choose who will do each task.
4. Select the microphone, say a reminder, then review the task, date, and person before adding it.
5. Play the morning briefing to hear today’s and overdue reminders.

For voice input, use a browser that supports the Web Speech API and allow microphone access. Voice recognition depends on browser support and its speech service; typed entry remains available. The app does not use AI or third-party API keys.

## Data and scope

Tasks are stored in the browser’s local storage on the current device. They are not synced with other family members or devices. Do not use this demo as a secure backup for important information.

Relative voice dates currently recognise common phrases for today, tomorrow, the day after tomorrow, and next week in English, Hindi, Marathi, and common Romanized Hindi/Marathi (such as “kal”, “aaj”, and “udya”). Check the confirmation dialog before adding; you can edit the task, date, and assignee in the form.

## Run without Docker

You can also serve the static files with Python:

```sh
python -m http.server 5500
```

Open [http://localhost:5500](http://localhost:5500).

## Project files

- `index.html` — responsive interface and styles
- `script.js` — voice input, task management, translations, local storage, and spoken briefing
- `Dockerfile` and `docker-compose.yml` — container build and port mapping
=======
# 🏡 GHAR SAARTHI
### Your Family's Voice-First Household Assistant

GHAR SAARTHI helps Indian families organise everyday household responsibilities through voice.

## 💡 The Problem
Household tasks such as paying bills, buying groceries and remembering appointments are often shared through conversations and can easily be forgotten.

## 💚 Our Solution
GHAR SAARTHI converts spoken household reminders into organised tasks and provides a spoken daily briefing.

### 🌐 Live Demo

**[Click here to open GHAR SAARTHI](https://dishalij12-stack.github.io/ghar-saarthi/)**

Try the live voice-first household assistant!

## About
GHAR SAARTHI is a voice-first household task manager designed to help Indian families organise daily household responsibilities easily.

Users can speak or type tasks, manage reminders and listen to a morning briefing.

## Features
- 🎙️ Voice-based task entry
- 🌍 English, Hindi and Marathi support
- 📝 Add, complete and delete tasks
- 🔊 Morning voice briefing
- 💾 Automatic saving in the browser
- 📱 Mobile-friendly interface

## Technologies Used
- HTML
- CSS
- JavaScript
- Web Speech API
- LocalStorage

## Run Locally
1. Download or clone this repository.
2. Open the folder in VS Code.
3. Run `python -m http.server 5500` in the terminal.
4. Open `http://localhost:5500` in your browser.

## Note
Tasks are currently saved in the same browser and are not synchronised across devices. Speech recognition depends on browser support and network availability.

---
>>>>>>> 5dabf612c81d97289b62b26230cfbaf744cc3284
