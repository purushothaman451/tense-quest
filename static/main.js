let currentLevel = 1;
let currentRound = 0; // Index for rounds
let isRoundSolved = false; // Track rounds solved in current level
let score = 0; // Track total score across levels
let canearnpoints = true; // Flag to prevent multiple points for same round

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

    document.getElementById('level-title').innerText = levelData.title;
    document.getElementById('level-desc').innerHTML = roundData.desc;
    document.getElementById('lab').innerHTML = roundData.content;
    
    document.getElementById('feedback').innerText = "";
    document.getElementById('next-btn').classList.add('hidden');

    // RESET the solved state for the new round
    isRoundSolved = false; 

    // addding the score and verify the score update
    canearnpoints = true;
    document.getElementById('score-display').innerText = "Score:" + score;
    
    // Update progress bar
    const levelKeys = Object.keys(levels).map(Number);
    const progress = ((levelKeys.indexOf(currentLevel)) / levelKeys.length) * 100;
    document.getElementById('progress-fill').style.width = progress + "%";
    
    
    // Show/Hide Back button
    const prevBtn = document.getElementById('prev-btn');
    (currentLevel === 1 && currentRound === 0) ? prevBtn.classList.add('hidden') : prevBtn.classList.remove('hidden');
}

function validate(isCorrect, msg) {
    const feedback = document.getElementById('feedback');
    feedback.innerText = msg;
    feedback.style.color = isCorrect ? "#2ecc71" : "#e74c3c";
   
    if(isCorrect){
            isRoundSolved = true;
            feedback.style.color = "#2ecc71";

            //sound effect for correct answer
            document.getElementById('success-sound').play();

            document.getElementById('next-btn').classList.remove('hidden');

            // Only increase score if they haven't made a mistake yet
        if (canearnpoints) {
            score+=10;
            document.getElementById('score-display').innerText = "Score: " + score;
            canearnpoints = false; // Prevent double-scoring if they click the correct icon again
        }
    } 
    else{
        isRoundSolved = false; // Block progress
        document.getElementById('next-btn').classList.add('hidden');

        feedback.style.color = "#e74c3c";

         //sound effect for wrong answer
        document.getElementById('wrong-sound').play();
        // They clicked the wrong thing! 
        // They can no longer earn a point for this specific round.
        canearnpoints = false;
    }
}

function nextStep() {
    // SECURITY CHECK: If the round isn't solved, don't let them move forward
    if (!isRoundSolved) {
        alert("You need to find the correct answer first!");
        return;
    }

    const levelData = levels[currentLevel];
    if (currentRound < levelData.rounds.length - 1) {
        currentRound++; // Next round in same level
        console.log("moving to next round:", currentRound);
    } else {
        // Move to next available level index
        const levelKeys = Object.keys(levels).map(Number);
        const currentIndex = levelKeys.indexOf(currentLevel);
        if (currentIndex < levelKeys.length - 1) {
            currentLevel = levelKeys[currentIndex + 1];
            currentRound = 0;
        } else {
            alert("Game Completed! You are a Junior Chemist.");
            return;
        }
    }
    loadGameStep();
}

function prevStep() {
    if (currentRound > 0) {
        currentRound--;
    } else {
        const levelKeys = Object.keys(levels).map(Number);
        const currentIndex = levelKeys.indexOf(currentLevel);
        if (currentIndex > 0) {
            currentLevel = levelKeys[currentIndex - 1];
            currentRound = levels[currentLevel].rounds.length - 1;
        }
    }
    loadGameStep();
    //When going back, we should treat the round as ALREADY solved
    // so they can't cheat the score system.
    loadGameStep();
    isRoundSolved = true; 
    canearnpoints = false; // Prevent them from getting points for a round they already did
}

window.onload = loadGameStep;