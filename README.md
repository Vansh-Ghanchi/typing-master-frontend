# Typing Master (HTML, CSS, JavaScript)

Welcome to **Typing Master**! This is a fast, robust, and fully responsive typing test web application. Built completely from scratch without fully relying on any external libraries or frameworks—just pure vanilla HTML, CSS, and JavaScript.

## 🚀 Features

*   **Real-time Metrics:** Live tracking of your WPM (Words Per Minute), Accuracy percentage, and Error count while you type.
*   **Subject Selection:** Practice your typing across different genres to keep it interesting:
    *   *English:* Poems, short story excerpts, and literature-style text.
    *   *History:* Historical events, timelines, and facts about civilizations.
    *   *Sociology:* Content centered around society, culture, and human behavior.
    *   *Science:* Scientific concepts, experiments, and technological discoveries.
    *   *Maths:* A natural mix of readable sentences intertwined with math operators (`+`, `-`, `*`, `/`, `%`, `=`, `()`) for a unique challenge.
    *   *Mix:* Feeling adventurous? Randomly generates content from all subjects on each test.
*   **Adjustable Difficulty Levels:**
    *   *Easy:* Long paragraphs featuring harder or less common words, but with minimal punctuation to throw you off rhythm.
    *   *Medium:* Standard length paragraphs with normal vocabulary and some punctuation.
    *   *Hard:* Long, challenging paragraphs combining complex words, heavy punctuation, numbers, and tricky sentence structures.
*   **Customizable Timer:** Choose between 30-second and 60-second typing tests.
*   **Reliable Results Screen:** A comprehensive end-of-test overlay displaying your final WPM, Accuracy, and Total Errors.
    *   *Note:* I recently fixed a tricky bug ensuring this screen always displays perfectly, even if you finish the very last word right as the timer hits zero!
*   **Clean, Responsive UI:** A modern, dark-themed layout. The interface adapts cleanly to different screen sizes, ensuring the restart button and settings always stay perfectly aligned inside the main card without overflowing.

## 🛠️ Tech Stack

This project was built using standard web technologies:

*   **HTML5**
*   **CSS3** (Custom Properties / Variables, Flexbox, Responsive Media Queries)
*   **JavaScript** (Vanilla JS, DOM Manipulation, Event Listeners, State Management)

No React, Vue, jQuery, or build tools required!

## 📂 Folder Structure

The project is contained entirely within a single lightweight folder:

```
4githubTypingmaster/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 💻 Setup Instructions

Because this is a vanilla web application, there are no complicated installation steps or build processes.

1.  Clone or download this repository.
2.  Open the `4githubTypingmaster` folder.
3.  Double-click `index.html` to open it in your default web browser (Chrome, Firefox, Safari, Edge, etc.).
4.  That's it! The app works completely offline.

## 🎮 Usage Guide

1.  **Select a Subject:** Use the dropdown menu to choose what kind of text you want to type.
2.  **Select Level:** Choose your desired difficulty (Easy, Med, Hard).
3.  **Select Time:** Choose your test duration (30s or 60s).
4.  **Start Typing:** Click anywhere on the text area and just start typing. The timer and metrics will begin automatically on your first keystroke.
5.  **View Results:** When the timer runs out (or if you finish the entire paragraph early), a results screen will appear showing your final stats.
6.  **Try Again:** Click the "Try Again" or "Restart Test" button to refresh the paragraph and take another test.

## 🐛 Known Issues

*   None currently. A previously known race-condition bug where the results screen wouldn't show if you finished typing at the exact millisecond the timer hit zero has been resolved.

## 🔮 Future Improvements

While the core application is finished and production-ready, some future ideas include:

*   Adding a Dark/Light mode toggle (currently defaults to a dark theme).
*   Implementing LocalStorage to save your personal best high scores.
*   Adding user profiles to track progress over time.
*   Building a global leaderboard.
*   Adding an optional visual virtual keyboard.
*   Adding optional typing sound effects.

---
*Happy typing!*
