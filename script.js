// Text databases for different difficulty levels
const textPools = {
    // Easy: Long paragraph, hard/uncommon words, minimal punctuation
    easy: [
        "the perspicacious philosopher elucidated his hypothesis regarding the juxtaposition of quintessential elements within the macroscopic universe demonstrating unparalleled cognitive fortitude whilst navigating treacherous intellectual labyrinths and circumventing ubiquitous fallacies that invariably plague superficial investigations and subsequently obfuscate the indispensable empiricism necessary for substantive epistemological advancements",
        "an idiosyncratic philanthropist orchestrated a magnificent endeavor ameliorating the systemic disadvantages experienced by marginalized demographics through the strategic deployment of multifaceted initiatives designed to cultivate sustainable paradigms thereby fostering a renaissance of unprecedented civic engagement and establishing unequivocally commendable precedents for successive generations to emulate enthusiastically",
        "the recalcitrant adolescent vehemently repudiated the supercilious admonitions delivered by authoritarian figures displaying an unfathomable propensity for obstreperous behavior that continually exacerbated the underlying tensions permeating the educational institution while simultaneously perplexing the pedagogical specialists attempting to implement efficacious disciplinary methodologies without precipitating disastrous consequences"
    ],
    // Medium: Long paragraph, normal words, some punctuation
    medium: [
        "When the morning sun rises over the distant mountains, it paints the sky in beautiful shades of orange and pink. We packed our bags, eager for the long journey ahead. The path was winding and steep, but our spirits remained high throughout the day. Everyone took turns carrying the heavy equipment up the rocky slopes.",
        "Cooking a delicious meal requires patience, proper timing, and extremely fresh ingredients. First, you should gather all your vegetables on the table and chop them carefully. Then, heat the large pan with a little oil before adding the spices to release their wonderful flavors. The kitchen will immediately smell absolutely wonderful and inviting for all your hungry guests.",
        "Learning a new skill can often feel overwhelming at first, especially when you encounter unexpected challenges. However, if you dedicate a small portion of your schedule each day, the progress becomes surprisingly noticeable. You will slowly build confidence, and before you realize it, the activities that once felt impossible will become a natural part of your daily routine."
    ],
    // Hard: Long paragraph, hard words, lots of punctuation and numbers
    hard: [
        "The exorbitant cost of the expedition ($1,459,850.75) necessitated a paradigm shift! Could the consortium—comprising 87 elite scientists—ameliorate the infrastructural deficits before the Q3 deadline (October 15th)? It remains unfathomable that 42.6% of the bureaucratic echelons vehemently opposed the esoteric integration protocols.",
        "In section 4.8(b), the unequivocal directive mandates a 93.5% reduction in multifaceted redundant procedures; however, the idiosyncratic implementation strategy (revised on 2024-08-19) exacerbated intrinsic vulnerabilities by a factor of 3.14! Will the ubiquitous micro-managers, located at [37.7749 N, 122.4194 W], synthesize the diametrically opposed paradigms?",
        "Hypothesis #72-A postulates that the quantum superposition of 8,192 entangled qubits generates an imperceptible chronal discrepancy of 0.000451 milliseconds per cycle. Can the omniscient algorithmic architecture (version 19.4.0-beta) accurately quantify the subsequent repercussions? The ostentatious prognostications suggest a catastrophic 88% failure rate by the year 2029!"
    ]
};

// DOM Elements
const textDisplay = document.getElementById('text-display');
const hiddenInput = document.getElementById('hidden-input');
const timeDisplay = document.getElementById('time-left');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const errorsDisplay = document.getElementById('errors');
const restartBtn = document.getElementById('restart-btn');

// Setting Buttons
const timeButtons = document.querySelectorAll('.time-btn');
const diffButtons = document.querySelectorAll('.diff-btn');

// Results Screen DOM Elements
const resultsScreen = document.getElementById('results-screen');
const finalWpm = document.getElementById('final-wpm');
const finalAccuracy = document.getElementById('final-accuracy');
const finalErrors = document.getElementById('final-errors');
const tryAgainBtn = document.getElementById('try-again-btn');

// App State Variables
let maxTime = 30;                 // Default time limit in seconds
let currentDifficulty = 'easy';   // Default difficulty
let timeLeft = maxTime;           // Current time countdown
let charIndex = 0;                // Keeps track of the current typed character index
let errors = 0;                   // Total mistakes made
let totalTyped = 0;               // Total characters typed (for accuracy calculation)
let isTyping = false;             // Checks if the timer has started
let timer = null;                 // Reference to the setInterval timer

// 1. Initialize the game when page loads
function initGame() {
    // Reset all state variables
    charIndex = 0;
    errors = 0;
    totalTyped = 0;
    timeLeft = maxTime;
    isTyping = false;
    clearInterval(timer);

    // Update UI text
    timeDisplay.innerText = timeLeft;
    wpmDisplay.innerText = '0';
    accuracyDisplay.innerText = '100';
    errorsDisplay.innerText = '0';
    hiddenInput.value = '';

    // Load random paragraph based on difficulty
    loadParagraph();

    // Ensure input is focused
    focusInput();
}

// 2. Select a random paragraph and inject it into the DOM as individual <span> tags
function loadParagraph() {
    const activePool = textPools[currentDifficulty];
    const randomIndex = Math.floor(Math.random() * activePool.length);
    const text = activePool[randomIndex];

    // Clear the container
    textDisplay.innerHTML = '';

    // Create a <span> for every character
    text.split('').forEach((char) => {
        let span = document.createElement('span');
        span.innerText = char;
        span.classList.add('char');
        textDisplay.appendChild(span);
    });

    // Mark the first character as the active cursor
    if (textDisplay.querySelectorAll('.char').length > 0) {
        textDisplay.querySelectorAll('.char')[0].classList.add('active');
    }
}

// 3. Handle the typing logic
function handleTyping() {
    const characters = textDisplay.querySelectorAll('.char');
    const typedChar = hiddenInput.value.split('')[charIndex];

    // Edge case: if user typed all characters in the paragraph or time is up
    if (charIndex >= characters.length - 1 || timeLeft <= 0) {
        clearInterval(timer);
        hiddenInput.value = '';
        if (timeLeft > 0 && charIndex >= characters.length - 1) finishTest();
        return;
    }

    // Start timer on first keystroke
    if (!isTyping) {
        timer = setInterval(updateTimer, 1000);
        isTyping = true;
    }

    // Determine backspace vs real input
    if (typedChar == null) {
        // Handle Backspace
        if (charIndex > 0) {
            charIndex--;
            characters[charIndex].classList.remove('correct', 'incorrect');
        }
    } else {
        // Determine if correct or incorrect
        const expectedChar = characters[charIndex].innerText;
        totalTyped++;

        if (typedChar === expectedChar) {
            characters[charIndex].classList.add('correct');
        } else {
            characters[charIndex].classList.add('incorrect');
            errors++;
        }
        charIndex++;
    }

    // Update the visual cursor (active class)
    characters.forEach(span => span.classList.remove('active'));
    characters[charIndex].classList.add('active');

    // Update live statistics
    updateMetrics();
}

// 4. Update Time every second
function updateTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeDisplay.innerText = timeLeft;
        updateMetrics(); // Continuously update WPM as time ticks down
    } else {
        clearInterval(timer);
        finishTest();
    }
}

// 5. Calculate Words Per Minute (WPM) and Accuracy live
function updateMetrics() {
    errorsDisplay.innerText = errors;

    // Calculate Accuracy: ((Total Typed - Errors) / Total Typed) * 100
    let accuracy = 100;
    if (totalTyped > 0) {
        accuracy = Math.round(((totalTyped - errors) / totalTyped) * 100);
    }
    accuracyDisplay.innerText = accuracy;

    // Calculate WPM: (Correct Characters / 5) / (Time Elapsed in minutes)
    // 1 Word is globally standardized as 5 characters
    const correctChars = charIndex - errors;
    const timeElapsedInMinutes = (maxTime - timeLeft) / 60;

    let wpm = 0;
    if (timeElapsedInMinutes > 0 && correctChars > 0) {
        wpm = Math.round((correctChars / 5) / timeElapsedInMinutes);
    }

    // Don't show negative WPM
    wpmDisplay.innerText = wpm < 0 || !wpm ? 0 : wpm;
}

// 6. When the timer hits 0 or paragraph ends
function finishTest() {
    // Show results screen
    resultsScreen.classList.remove('hidden');

    // Populate final metrics
    finalWpm.innerText = wpmDisplay.innerText;
    finalAccuracy.innerText = accuracyDisplay.innerText + '%';
    finalErrors.innerText = errors;
}

// 7. Focus the hidden input so the user can type seamlessly
function focusInput() {
    hiddenInput.focus();
    textDisplay.classList.add('focused');
}

// 8. Event Listeners
// Handle user typing into the hidden input
hiddenInput.addEventListener('input', handleTyping);

// Keep focus on input when clicking the text area box
textDisplay.addEventListener('click', focusInput);

// Handle Restart button clicks
restartBtn.addEventListener('click', initGame);

// Handle Try Again button from results screen
tryAgainBtn.addEventListener('click', () => {
    resultsScreen.classList.add('hidden');
    initGame();
});

// Handle Time setting changes
timeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        timeButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        maxTime = parseInt(btn.getAttribute('data-time'));
        initGame();
    });
});

// Handle Difficulty setting changes
diffButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        diffButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentDifficulty = btn.getAttribute('data-difficulty');
        initGame(); // Changing difficulty perfectly resets timer, stats, and gets new text pool
    });
});

// Remove focus highlight if user clicks away from the test area
document.addEventListener('click', (e) => {
    if (!textDisplay.contains(e.target) && e.target !== restartBtn && !e.target.classList.contains('time-btn') && !e.target.classList.contains('diff-btn')) {
        textDisplay.classList.remove('focused');
    }
});

// Start game on initial page load
initGame();
