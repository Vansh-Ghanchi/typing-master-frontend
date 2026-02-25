// Text databases mapped by Subject and Difficulty
const textPools = {
    english: {
        easy: [
            "the melancholy protagonist wandered aimlessly throughout desolate moors contemplating serendipitous encounters wherein ethereal apparitions whispered incomprehensible prophecies precipitating profound existential ruminations whilst simultaneously illuminating clandestine truths concerning multifarious human emotions invariably circumventing rational paradigms",
            "an extraordinarily magnanimous poet orchestrated magnificent verses ameliorating systemic melancholy experienced by marginalized souls through strategic deployment of multifaceted linguistic metaphors designed explicitly to cultivate sustainable psychological paradigms fostering unprecedented emotional catharsis",
            "the loquacious narrator articulated serendipitous chronicles demonstrating quintessential literary prowess thereby mesmerizing obstreperous audiences whilst concurrently elucidating incomprehensible philosophical allegories through ostentatious vocabulary designed intentionally to obfuscate superficial interpretations"
        ],
        medium: [
            "The careful author wrote beautiful stories that captured the imaginative minds of readers from all around the world. Novels allow us to experience different lives, discover exciting new places, and understand the deep emotions of fictional characters. Reading a wonderful book is like taking a quiet journey into another person's dreams and thoughts.",
            "Understanding dramatic irony requires paying close attention to the subtle clues placed throughout the narrative. When the audience knows something important that the main character does not, it creates incredible suspense and anticipation. The playwright cleverly uses this technique to keep everyone engaged until the final emotional scene.",
            "Through the dark forest walked a lonely traveler seeking shelter from the approaching storm. Lightning flashed brilliantly across the midnight sky, revealing the twisted branches of ancient trees. Every sudden noise caused his heart to beat faster, but he continued pressing forward with unwavering determination and hope."
        ],
        hard: [
            "In Chapter 4 of 'The Great Gatsby' (published 1925), F. Scott Fitzgerald masterfully captures the extravagant Zeitgeist of the Roaring Twenties! Jay Gatsby's ostentatious yellow Rolls-Royce—costing a veritable fortune—symbolizes the corrupted American Dream. However, does materialism equate to genuine happiness? Absolutely not.",
            "Did William Shakespeare (1564-1616) inherently utilize iambic pentameter in exactly 100% of his 154 sonnets? \"To be, or not to be: that is the question\" (Hamlet, Act 3, Scene 1). The juxtaposition of rhetorical devices—metaphors, similes, and hyperbole—solidifies his irrefutable stature as the 16th century's preeminent playwright!",
            "Syntax and morphology are quintessential sub-disciplines of linguistics! A morpheme is the smallest meaningful grammatical unit; for instance, the word \"unbelievably\" contains 3 distinct morphemes. Can one precisely analyze the phonetic transcription of 1,250 vernacular dialects without sophisticated computational assistance?"
        ]
    },
    history: {
        easy: [
            "the perspicacious scholars investigated prehistoric civilizations discovering monumental megaliths displaying extraordinary anthropological significance while documenting labyrinthine architectural formations reflecting sophisticated societal stratifications prevalent throughout archaic dynasties yielding profound epistemological revelations",
            "an indispensable historiographical methodology necessitates circumventing ubiquitous anachronisms thereby elucidating incomprehensible sociocultural trajectories characterizing antediluvian empires demonstrating irrefutable chronological methodologies requiring immediate corroboration concerning idiosyncratic geopolitical boundaries",
            "the recalcitrant monarchs vehemently repudiated supercilious diplomatic overtures delivered by authoritarian adversaries displaying unfathomable propensities for obstreperous insubordination continually exacerbating underlying tensions permeating contemporary legislative frameworks without precipitating disastrous consequences"
        ],
        medium: [
            "During the late eighteenth century, the industrial revolution changed the way people worked and lived across the entire continent. Factories replaced manual labor, and people moved from small rural farms to large crowded cities seeking better opportunities. This massive shift created new social classes and fundamentally altered human history forever.",
            "The ancient trade routes connecting the East and the West allowed merchants to exchange not only valuable silk and spices, but also culture, religion, and philosophy. Travelers endured harsh deserts and dangerous mountain passes during their journeys. These interactions transformed isolated kingdoms into interconnected global economies.",
            "When the great empires began expanding their territories, they often encountered fierce resistance from native populations. Battles were fought using primitive weapons and innovative military strategies. Over many generations, the borders shifted constantly as different leaders rose to power and eventually fell to ruin."
        ],
        hard: [
            "On July 14, 1789, the French Revolution began with the storming of the Bastille! King Louis XVI (1754-1793) faced insurmountable, exorbitant debts—totaling over 2 billion livres. Consequently, the ensuing Reign of Terror (1793-1794) resulted in 16,594 official death sentences across the fractured, chaotic nation.",
            "In 323 BC, Alexander the Great died in Babylon at age 32. Did his vast empire—spanning from Greece to northwestern India (approx. 2,000,000 sq miles)—immediately collapse? Indeed, his generals (the Diadochi) engaged in 40 years of brutal warfare to partition the legendary monarch's unprecedented conquests!",
            "During World War II (1939-1945), Operation Overlord commenced on June 6, 1944 (D-Day). Approximately 156,000 Allied troops landed on 5 heavily fortified beaches in Normandy, France! This logistical masterpiece required 5,000 ships, 11,000 airplanes, and meticulous deception tactics (Operation Bodyguard)."
        ]
    },
    sociology: {
        easy: [
            "the egalitarian sociologists meticulously analyzed institutionalized subjugation revealing clandestine interpersonal dynamics inextricably linked to systemic marginalization highlighting idiosyncratic behavioral manifestations predominantly observed within disenfranchised communities demonstrating irrefutable paradigms",
            "an idiosyncratic demographer crossreferenced longitudinal datasets elucidating incomprehensible population fluctuations characterizing postindustrial metropolises yielding profound epistemological advancements concerning ubiquitous socioeconomic disparities prevalent throughout archaic municipal infrastructures",
            "the proletarian demographics vehemently repudiated supercilious bureaucratic admonitions delivered by authoritarian conglomerates displaying unfathomable propensities for obstreperous insubordination continually exacerbating underlying tensions permeating contemporary neoliberal legislative frameworks"
        ],
        medium: [
            "To understand human behavior, we must look at the rules, beliefs, and values that guide our daily interactions. Families, schools, and workplaces teach us how to behave and what is considered acceptable in our culture. Through these social networks, individuals form their basic identity and learn exactly how to participate faithfully.",
            "When examining urban poverty, researchers often discover a cycle of disadvantage that passes from one generation to the next. Limited access to quality education and unstable employment makes upward mobility incredibly difficult. Changing these outcomes requires coordinated community support and structural policy changes.",
            "Social media platforms have drastically changed the way people communicate and form relationships today. While finding friends online has never been easier, many individuals report feeling increasingly isolated and anxious. We must carefully study these modern digital behaviors to understand their true impact on societal well-being."
        ],
        hard: [
            "In Émile Durkheim's seminal work (1897), 'Suicide', he analyzed statistical data across 5+ European demographics! Was anomie the primary catalyst? The study reported a staggering 40% variance in rates between Catholic and Protestant populations (p < 0.05). Thus, macro-sociological paradigms proved absolutely critical.",
            "Analyzing the Gini coefficient (0.0 means perfect equality, 1.0 means maximal inequality), sociologists observed a 22.5% increase in wealth disparity over 3 decades. Have globalization and automation disproportionately marginalized the working-class proletariat? The empirical data (Table 4.B) unequivocally suggests structural stratification!",
            "Max Weber's 'The Protestant Ethic' (1905) argued that Calvinist doctrines (e.g., predestination) directly fueled bourgeois asceticism! By reinvesting profits rather than squandering them, 17th-century entrepreneurs catalyzed unprecedented capital accumulation. Is this controversial hypothesis still 100% applicable to modern capitalism?"
        ]
    },
    science: {
        easy: [
            "the prodigious biochemist synthesized an efficacious pharmaceutical derivative mitigating mitochondrial dysfunction demonstrating unprecedented pharmacological potential whilst simultaneously revolutionizing orthodox physiological methodologies surrounding intracellular pathogenesis yielding monumental advancements",
            "an indispensable entomological investigation necessitated circumventing ubiquitous methodological fallacies thereby elucidating incomprehensible evolutionary trajectories characterizing bioluminescent invertebrates demonstrating irrefutable taxonomic classifications requiring immediate corroboration by laboratory personnel",
            "the perspicacious astrophysicist postulated an incomprehensible hypothesis regarding gravitational singularities permeating intergalactic vacuums resolving intractable cosmological conundrums circumventing ubiquitous theoretical limitations thereby establishing groundbreaking celestial paradigms"
        ],
        medium: [
            "When animals adapt to their local environment over thousands of years, they develop traits that help them survive longer and reproduce faster. Some birds grow longer beaks to reach hidden insects, while certain mammals develop thicker fur to withstand freezing winter temperatures. This fascinating process is natural selection happening right before our eyes.",
            "Photosynthesis is a miraculous process where green plants capture sunlight to create their own food. The leaves absorb carbon dioxide from the air and water from the ground, converting them into sweet glucose and releasing fresh oxygen. Without this continuous cycle, life on our planet would be completely impossible.",
            "Scientists regularly conduct experiments using the scientific method to prove or disprove their educated guesses. They carefully measure liquids in test tubes, record observations in detailed notebooks, and analyze the resulting data. This organized approach ensures that human knowledge continues to expand accurately and reliably."
        ],
        hard: [
            "At standard temperature and pressure (STP: 273.15 K, 1 atm), 1 mole of an ideal gas occupies precisely 22.414 liters. Using the equation P*V = n*R*T (where R = 0.08206 L*atm/mol*K), can we determine the pressure of 3.5 moles at 350.5 K? The exothermic reaction yielded 87.5% efficiency (error margin: +/- 2.3%).",
            "The human genome contains approximately 3 billion DNA base pairs (A-T, C-G), packaged into 23 pairs of chromosomes! Did you know that CRISPR-Cas9 (discovered in 2012) allows geneticists to cleave specific polynucleotide sequences? The implications for eradicating hereditary pathologies are unequivocally monumental.",
            "According to the Standard Model of particle physics, there are 17 fundamental particles: 6 quarks, 6 leptons, 4 gauge bosons, and 1 scalar boson (the Higgs boson, confirmed in 2012 at CERN). Will the Large Hadron Collider (at 13 TeV) eventually detect elusive dark matter candidates, such as WIMPs, before 2030?"
        ]
    },
    maths: {
        easy: [
            "the perspicacious mathematician formulated complex algebraic expressions stating x + y = z whilst concurrently evaluating multifaceted geometric parameters calculating area = length * width validating unpredictable computational algorithms determining probability substituting variables isolating unfamiliar coefficients dividing hypotenuses / opposites yielding corresponding trigonometric percentages % throughout rigorous academic investigations",
            "an idiosyncratic statistician evaluated polynomial configurations discovering optimal probability distributions calculating mean = sum / total ascertaining standard deviations utilizing variables a - b = c determining derivatives multiplying integers returning absolute values representing unknown parameters within ( x + y ) parenthesis combinations validating symmetrical transversals equating abstract proportional representations",
            "evaluating multidimensional coordinates necessitates comprehending exponential configurations equating x * y = constant determining unfamiliar vectors subtracting intersecting variables determining hypothetical permutations adding numerical components discovering inverse relationships substituting coefficients minus corresponding integers validating absolute values utilizing ( a + b ) / c = percentage % demonstrating unparalleled precision"
        ],
        medium: [
            "If a farmer harvests apples from five orchards and each orchard produces fifty baskets, the total is calculated as 5 * 50 = 250 baskets. To find the average yield, simply divide the total by the number of orchards: 250 / 5 = 50. It is easy to use basic formulas (length * width) to also measure the exact area of the farming fields.",
            "Solving everyday financial problems requires knowing simple addition and subtraction. For example, if your monthly budget is $500, and you spend $150 on groceries, the remaining amount is 500 - 150 = 350 dollars. You can also calculate sale discounts using percentages, such as saving 20% on a new jacket by multiplying the original price * 0.20 to find your savings.",
            "When building a wooden deck, carpenters often use geometry to find the correct angles and measurements. The perimeter of a rectangle is found using the formula P = 2 * (length + width). If the length is 10 and the width is 8, the total perimeter equals 2 * (10 + 8) = 36. This helpful equation ensures you purchase the exact amount of building materials needed."
        ],
        hard: [
            "Solve the polynomial expression: 3x^2 - 14.5x + 7 = 0! Using the quadratic formula, x = [-b ± √(b^2 - 4ac)] / 2a. If a = 3, b = -14.5, and c = 7, the discriminant evaluates to 210.25 - 84 = 126.25. Therefore, calculating (45 * 2) / 10 % 3 = ? yields 0. Are these eigenvalues applicable to a complex 4x4 matrix vector space?",
            "Euler's remarkable identity is widely considered the most beautiful theorem in abstract mathematics: e^(i * π) + 1 = 0. It elegantly combines 5 fundamental constants! How does a transcendental number, raised to an imaginary power, produce a negative integer? Furthermore, testing the limits: lim (x -> ∞) of (1 + 1/x)^x equals e (approx. 2.71828).",
            "In differential calculus, finding the derivative (dy/dx) of a function f(x) = 4x^3 - 7x^(1/2) + 9 yields f'(x) = 12x^2 - 3.5(x^(-1/2)). If we evaluate the integral of f'(x) dx, do we recover the original expression? Yes, provided we add the constant of integration (C). Let us verify: 120 / 5 + 7 = 31, while simply evaluating (8 * 9) % 5 = 2."
        ]
    }
};

// DOM Elements
const textDisplay = document.getElementById('text-display');
const hiddenInput = document.getElementById('hidden-input');
const timeDisplay = document.getElementById('time-left');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const errorsDisplay = document.getElementById('errors');
const restartBtn = document.getElementById('restart-btn');

// Setting Buttons and Selectors
const timeButtons = document.querySelectorAll('.time-btn');
const diffButtons = document.querySelectorAll('.diff-btn');
const subjectSelect = document.getElementById('subject-select');

// Results Screen DOM Elements
const resultsScreen = document.getElementById('results-screen');
const finalWpm = document.getElementById('final-wpm');
const finalAccuracy = document.getElementById('final-accuracy');
const finalErrors = document.getElementById('final-errors');
const tryAgainBtn = document.getElementById('try-again-btn');

// App State Variables
let maxTime = 30;                 // Default time limit in seconds
let currentDifficulty = 'easy';   // Default difficulty
let currentSubject = 'mix';       // Default subject
let timeLeft = maxTime;           // Current time countdown
let charIndex = 0;                // Keeps track of the current typed character index
let errors = 0;                   // Total mistakes made
let totalTyped = 0;               // Total characters typed (for accuracy calculation)
let isTyping = false;             // Checks if the timer has started
let timer = null;                 // Reference to the setInterval timer
let hasEnded = false;             // Single source of truth for test completion flag

// 1. Initialize the game when page loads
function initGame() {
    // Reset all state variables
    charIndex = 0;
    errors = 0;
    totalTyped = 0;
    timeLeft = maxTime;
    isTyping = false;
    hasEnded = false;
    clearInterval(timer);

    // Update UI text
    timeDisplay.innerText = timeLeft;
    wpmDisplay.innerText = '0';
    accuracyDisplay.innerText = '100';
    errorsDisplay.innerText = '0';
    hiddenInput.value = '';

    // Load random paragraph based on subject & difficulty
    loadParagraph();

    // Ensure input is focused
    focusInput();
}

// 2. Select a random paragraph and inject it into the DOM as individual <span> tags
function loadParagraph() {
    let activeSubject = currentSubject;

    // Handle the "mix" subject selection
    if (activeSubject === 'mix') {
        const subjects = Object.keys(textPools);
        activeSubject = subjects[Math.floor(Math.random() * subjects.length)];
    }

    const activePool = textPools[activeSubject][currentDifficulty];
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
    if (hasEnded) return;

    const characters = textDisplay.querySelectorAll('.char');
    const typedChar = hiddenInput.value.split('')[charIndex];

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
            characters.forEach(span => span.classList.remove('active'));
            characters[charIndex].classList.add('active');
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

        // Update the visual cursor (active class) unless it's the end of text
        if (charIndex < characters.length) {
            characters.forEach(span => span.classList.remove('active'));
            characters[charIndex].classList.add('active');
        }
    }

    // Update live statistics
    updateMetrics();

    // End test immediately if paragraph was completed
    if (charIndex >= characters.length) {
        // Remove active cursor indication from the last letter
        if (characters.length > 0) {
            characters[characters.length - 1].classList.remove('active');
        }
        finishTest();
    }
}

// 4. Update Time every second
function updateTimer() {
    if (hasEnded) return;

    if (timeLeft > 0) {
        timeLeft--;
        timeDisplay.innerText = timeLeft;
        updateMetrics(); // Continuously update WPM as time ticks down
    }

    if (timeLeft <= 0) {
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
    if (hasEnded) return;
    hasEnded = true;

    clearInterval(timer);
    hiddenInput.value = '';

    // One final update to ensure perfectly synchronized metrics
    updateMetrics();

    // Show results screen
    resultsScreen.classList.remove('hidden');

    // Populate final metrics
    finalWpm.innerText = wpmDisplay.innerText;
    finalAccuracy.innerText = accuracyDisplay.innerText + '%';
    finalErrors.innerText = errors;
}

// 7. Focus the hidden input so the user can type seamlessly
function focusInput() {
    if (!hasEnded) {
        hiddenInput.focus();
        textDisplay.classList.add('focused');
    }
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

// Handle Subject setting changes
subjectSelect.addEventListener('change', (e) => {
    currentSubject = e.target.value;
    initGame(); // Reset and generate new text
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
    if (!textDisplay.contains(e.target) && e.target !== restartBtn && !e.target.classList.contains('time-btn') && !e.target.classList.contains('diff-btn') && e.target !== subjectSelect) {
        textDisplay.classList.remove('focused');
    }
});

// Start game on initial page load
initGame();
