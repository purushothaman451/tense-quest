let currentLevel = 1;
let currentRound = 0; // Index for rounds
let isRoundSolved = false; // Track rounds solved in current level
let score = 0; // Track total score across levels
//let canearnpoints = true; // Flag to prevent multiple points for same round
let solvedRounds = [];
const levels = {
    1: {
        title: "Level 1: Matter Observation",
        rounds: [
            { desc: "Find the <b>Stone</b> (Solid).", content: `<div class="chem-obj" onclick="validate(true, 'Correct! stone is Solid')">🪨</div><div class="chem-obj" onclick="validate(false, 'Water is Liquid')">💧</div> <div class="chem-obj" onclick="validate(false, 'Air is a gas.')">☁️</div>`, target: "Solid" },
            { desc: "Find the <b>Balloon</b> (Gas).", content: `<div class="chem-obj" onclick="validate(false, 'Water is Liquid')">💧</div><div class="chem-obj" onclick="validate(true, 'Correct! Balloon have Gas')">🎈</div><div class="chem-obj" onclick="validate(false, 'Solid')">🧱</div>`, target: "Gas" },
            { desc: "Find the <b>Water</b> (Liquid).",content: `<div class="chem-obj" onclick="validate(false, 'Stones are solids.')">🪨</div><div class="chem-obj" onclick="validate(true, 'Correct! Water is a liquid.')">💧</div><div class="chem-obj" onclick="validate(false, 'Air is a gas.')">☁️</div>`,target:"Liquid" }
        ]
    },
    2: {
        title: "Level 2: Solubility",
        rounds: [
            { desc: "Does <b>Sugar</b> dissolve in water?", content: `<button class="element-btn" onclick="validate(true, 'Yes! Sugar is soluble.')">Dissolves</button><button class="element-btn" onclick="validate(false, 'Try again')">Stays Solid</button>` },
            { desc: "Does <b>Sand</b> dissolve in water?", content: `<button class="element-btn" onclick="validate(false, 'Sand is insoluble.')">Dissolves</button><button class="element-btn" onclick="validate(true, 'Correct! Sand stays at the bottom.')">Stays Solid</button>` }
        ]
    },
    3: {
        title: "Level 3: States of Matter",
        rounds: [
            { desc: "Is <b>Steam</b> a solid, liquid, or gas?", content: `<button class="element-btn" onclick="validate(false, 'It is not a solid.')">Solid</button><button class="element-btn" onclick="validate(false, 'It is not a liquid.')">Liquid</button><button class="element-btn" onclick="validate(true, 'Correct! Steam is a gas.')">Gas</button>` },
            { desc: "Is <b>Ice</b> a solid, liquid, or gas?", content: `<button class="element-btn" onclick="validate(true, 'Correct! Ice is a solid.')">Solid</button><button class="element-btn" onclick="validate(false, 'It is not a liquid.')">Liquid</button><button class="element-btn" onclick="validate(false, 'It is not a gas.')">Gas</button>` },
            { desc: "Is <b>Water</b> a solid, liquid, or gas?", content: `<button class="element-btn" onclick="validate(false, 'It is not a solid.')">Solid</button><button class="element-btn" onclick="validate(true, 'Correct! Water is a liquid.')">Liquid</button><button class="element-btn" onclick="validate(false, 'It is not a gas.')">Gas</button>` }
        ]
        
    },
    4: {
        title: "Level 4: Changes",
        rounds: [
            { desc: "Is <b>Melting Ice</b> physical or chemical?", content: `<button class="element-btn" onclick="validate(true, 'Physical! It is still water.')">Physical</button><button class="element-btn" onclick="validate(false, 'No new substance is made.')">Chemical</button>` },
            { desc: "Is <b>Burning Wood</b> physical or chemical?", content: `<button class="element-btn" onclick="validate(false, 'Ash is a new substance.')">Physical</button><button class="element-btn" onclick="validate(true, 'Chemical! It creates ash and smoke.')">Chemical</button>` }
        ]
    }
};


function loadGameStep() {
    const levelData = levels[currentLevel];
    const roundData = levelData.rounds[currentRound];
    const roundKey = `${currentLevel}-${currentRound}`; // Unique ID for this round

    document.getElementById('level-title').innerText = levelData.title;
    document.getElementById('level-desc').innerHTML = roundData.desc;
    document.getElementById('lab').innerHTML = roundData.content;
    document.getElementById('feedback').innerText = "";
    document.getElementById('score-display').innerText = "Score: " + score;

    // If this specific round was already solved before, show the Next button immediately
    if (solvedRounds.includes(roundKey)) {
        isRoundSolved = true;
        document.getElementById('next-btn').classList.remove('hidden');
    } else {
        isRoundSolved = false;
        document.getElementById('next-btn').classList.add('hidden');
    }

    // Progress bar
    const levelKeys = Object.keys(levels).map(Number);
  // 1. Calculate total rounds in the entire game
    let totalRoundsInGame = 0;
    levelKeys.forEach(lvl => {
        totalRoundsInGame += levels[lvl].rounds.length;
    });

    // 2. Calculate how many rounds the player has actually completed
    let completedRounds = 0;
    for (let i = 0; i < levelKeys.indexOf(currentLevel); i++) {
        completedRounds += levels[levelKeys[i]].rounds.length;
    }
    completedRounds += currentRound;

    // 3. Convert to percentage (Level 1, Round 1 will now be 0%)
    const progressPercentage = (completedRounds / (totalRoundsInGame - 1)) * 100;

    const fillElement = document.getElementById('progress-fill');
    if (fillElement) {
        fillElement.style.width = progressPercentage + "%";
    }

    const prevBtn = document.getElementById('prev-btn');
    (currentLevel === 1 && currentRound === 0) ? prevBtn.classList.add('hidden') : prevBtn.classList.remove('hidden');
}

function validate(isCorrect, msg) {
    const feedback = document.getElementById('feedback');
    const roundKey = `${currentLevel}-${currentRound}`;
    feedback.innerText = msg;
    feedback.style.color = isCorrect ? "#2ecc71" : "#e74c3c";

    if (isCorrect) {
        // ONLY add score if this roundKey is NOT in our solved list
        if (!solvedRounds.includes(roundKey)) {
            score += 10;
            solvedRounds.push(roundKey); // Add to memory so it never scores again
            document.getElementById('score-display').innerText = "Score: " + score;
        }
        
        isRoundSolved = true;
        document.getElementById('success-sound').play();
        document.getElementById('next-btn').classList.remove('hidden');
    } else {
        document.getElementById('wrong-sound').play();
    }
}

function nextStep() {
    if (!isRoundSolved) return;
    
    const levelData = levels[currentLevel];
    if (currentRound < levelData.rounds.length - 1) {
        currentRound++;
    } else {
        const levelKeys = Object.keys(levels).map(Number);
        const currentIndex = levelKeys.indexOf(currentLevel);
        if (currentIndex < levelKeys.length - 1) {
            currentLevel = levelKeys[currentIndex + 1];
            currentRound = 0;
        } else {
            showVictory(); 
            return;
        }
    }
    loadGameStep();
}

function prevStep() {
    const levelKeys = Object.keys(levels).map(Number);
    const currentIndex = levelKeys.indexOf(currentLevel);

    if (currentRound > 0) {
        currentRound--;
    } else if (currentIndex > 0) {
        currentLevel = levelKeys[currentIndex - 1];
        currentRound = levels[currentLevel].rounds.length - 1;
    }
    loadGameStep();
}

function showVictory() {
    // 1. Hide the game board and controls
    document.getElementById('game-card').style.display = 'none';

    // 2. Show the victory screen
    const victoryScreen = document.getElementById('victory-screen');
    victoryScreen.style.display = 'block';

    // 3. Update the final score text (if you add the span below)
    const finalScoreDisplay = document.getElementById('final-score');
    if (finalScoreDisplay) {
        finalScoreDisplay.innerText = score;
    }

    // 4. Play the victory sound
    const winSound = document.getElementById('victory-sound');
    if (winSound) {
        winSound.play();
    }
    
    // 5. Fill progress bar to 100%
    document.getElementById('progress-fill').style.width = "100%";
}

window.onload = loadGameStep;