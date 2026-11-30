
# 🏡 GHAR SAARTHI
### Your Family's Voice-First Household Assistant

**Making everyday household management smarter, simpler, and easier through voice.**

🌐 **Live Demo:** [GHAR SAARTHI – Try Now](https://dishalij12-stack.github.io/ghar-saarthi/)

---

## 💡 About the Project

GHAR SAARTHI is a voice-first family task manager designed to help Indian families organise and manage their everyday household responsibilities.

From paying bills and buying groceries to remembering appointments and daily chores, household tasks are often shared through conversations and can easily be forgotten.

GHAR SAARTHI provides a simple solution by converting spoken or typed reminders into organised family tasks, helping households stay coordinated and organised.

## 🎯 Problem Statement

Managing household responsibilities can become challenging when multiple family members share everyday tasks.

- Important household reminders can be forgotten.
- Responsibilities are often not clearly assigned.
- Keeping track of daily chores can be difficult.
- Language barriers can make digital tools less accessible.

## 💚 Our Solution

GHAR SAARTHI makes household task management easier through voice-based interaction.

Users can speak or type reminders, assign tasks to family members, set due dates, track completed activities, and listen to a spoken morning briefing in their preferred language.

## ✨ Key Features

- 🎙️ **Voice-Based Task Entry** – Add household reminders using your voice.
- 🌍 **Multilingual Support** – Available in English, हिन्दी, and मराठी.
- 📝 **Task Management** – Add, complete, and delete household tasks.
- 📅 **Due Date Management** – Organise tasks with reminders and due dates.
- 👨‍👩‍👧‍👦 **Family Task Assignment** – Assign responsibilities to different family members.
- 🔊 **Morning Voice Briefing** – Listen to today's and overdue tasks.
- 💾 **Automatic Data Saving** – Tasks are saved using browser LocalStorage.
- 📱 **Responsive Interface** – Designed to work on desktop and mobile screens.

## 🌐 Live Demo

Try the application here:

👉 [**Launch GHAR SAARTHI**](https://dishalij12-stack.github.io/ghar-saarthi/)

Select your preferred language, load the demo tasks, or start adding your own household reminders!

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Web Speech API | Voice recognition and spoken briefing |
| LocalStorage | Saving tasks in the browser |

## 🚀 Getting Started

Follow these steps to run GHAR SAARTHI on your local machine.

### Prerequisites

- A computer with Windows, macOS, or Linux.
- Python installed (for running without Docker).
- A modern web browser such as Google Chrome or Microsoft Edge.

### 1. Clone the Repository

```bash
git clone https://github.com/dishalij12-stack/ghar-saarthi.git
```

Alternatively, download the repository as a ZIP file from GitHub and extract it.

### 2. Open the Project

Open the extracted `ghar-saarthi` folder in Visual Studio Code.

### 3. Run Without Docker

Open the VS Code terminal and execute:

```bash
python -m http.server 5500
```

Alternatively, on Windows:

```bash
py -m http.server 5500
```

### 4. Open in Your Browser

Visit:

```text
http://localhost:5500
```

GHAR SAARTHI should now be running locally!

## 🐳 Run with Docker

If Docker is installed, you can also run the application using Docker Compose.

From the project directory, execute:

```bash
docker compose up
```

Open the application at:

```text
http://localhost:3000
```

To stop the application, press `Ctrl + C`.

To stop and remove the container, run:

```bash
docker compose down
```

## 🎤 How to Use GHAR SAARTHI

1. Open the application.
2. Select English, हिन्दी, or मराठी.
3. Choose **Load demo** to explore example household tasks, or add your own.
4. Enter a household reminder using voice or text.
5. Set the due date and assign the responsible family member.
6. Review the task details before adding the task.
7. Mark tasks as completed when finished.
8. Play the morning briefing to hear today's and overdue reminders.

## 📌 Important Notes

- Voice input requires browser support for the Web Speech API and microphone permission.
- Speech recognition availability depends on browser support and its speech service.
- Typed task entry is available as an alternative to voice input.
- Common relative date phrases such as today, tomorrow, and next week are supported in English, Hindi, Marathi, and common Romanized Hindi/Marathi.
- Tasks are stored in the browser's LocalStorage on the current device.
- Tasks are not synchronised across different devices or family members.
- The application does not require AI services or third-party API keys.

**Note:** This project is a demonstration application and should not be used as a secure backup for important information.

## 📂 Project Structure

```text
ghar-saarthi/
│
├── index.html          # Main application interface and styles
├── script.js           # Application logic and functionality
├── Dockerfile          # Docker configuration
├── docker-compose.yml  # Docker Compose configuration
└── README.md           # Project documentation
```

## 🚀 Future Improvements

- Cloud-based family task synchronisation.
- Shared task management across multiple devices.
- Push notifications for upcoming household reminders.
- More Indian language support.
- Advanced recurring task management.

## ❤️ Our Vision

Our vision is to make everyday household management more organised, accessible, and convenient for every Indian family.

**GHAR SAARTHI – A Smarter Way to Manage Your Home! 🏡**

---

*Developed with ❤️ to make family life easier.*
>>>>>>> 5dabf612c81d97289b62b26230cfbaf744cc3284
