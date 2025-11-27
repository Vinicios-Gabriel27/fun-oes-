// 🎯 Jogo de Funções Matemáticas - Versão Avançada

let gameState = "menu";
let score = 0;
let lives = 3;
let level = 1;
let currentQuestion = 0;
let correctAnswer = "";
let canvas;
let difficulty = "facil";
let questionsAnswered = 0;
let correctAnswers = 0;
let achievements = [];
let shuffledExamples = [];

// 📚 Banco de Perguntas Expandido (30+ exemplos)
const examples = [
    // INJETORAS
    {
        type: "injetora",
        difficulty: "facil",
        draw: () => {
            stroke(0, 100, 255);
            strokeWeight(4);
            line(50, height-50, width-50, 50);
            drawLabel("f(x) = 2x + 1", "Função Linear Crescente");
        },
        explanation: "INJETORA: Cada valor de x produz um único valor de y (função crescente)"
    },
    {
        type: "injetora", 
        difficulty: "medio",
        draw: () => {
            stroke(255, 0, 100);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 3) {
                let px = map(x, 0, width, -2, 2);
                let py = px * px * px;
                let y = map(py, -8, 8, height-50, 50);
                vertex(x, y);
            }
            endShape();
            drawLabel("f(x) = x³", "Função Cúbica");
        },
        explanation: "INJETORA: x³ é sempre crescente, cada x tem um único y"
    },
    {
        type: "injetora",
        difficulty: "dificil", 
        draw: () => {
            stroke(0, 200, 100);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 20; x < width-20; x += 3) {
                let px = map(x, 20, width-20, 0.1, 5);
                let py = Math.log(px);
                let y = map(py, -2, 2, height-50, 50);
                vertex(x, y);
            }
            endShape();
            drawLabel("f(x) = ln(x)", "Função Logarítmica");
        },
        explanation: "INJETORA: ln(x) é crescente em seu domínio (x > 0)"
    },
    {
        type: "injetora",
        difficulty: "facil",
        draw: () => {
            stroke(0, 200, 0);
            strokeWeight(4);
            line(50, height-30, width-50, 70);
            drawLabel("f(x) = -x + 5", "Função Linear Decrescente");
        },
        explanation: "INJETORA: Função linear decrescente - cada x produz um único y"
    },
    {
        type: "injetora",
        difficulty: "medio",
        draw: () => {
            stroke(200, 0, 200);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 20; x < width-20; x += 2) {
                let px = map(x, 20, width-20, 0.1, 3);
                let py = Math.exp(px * 0.5);
                let y = map(py, 1, 5, height-50, 50);
                if(py < 5) vertex(x, y);
            }
            endShape();
            drawLabel("f(x) = e^(x/2)", "Função Exponencial");
        },
        explanation: "INJETORA: Função exponencial é sempre crescente"
    },
    
    // SOBREJETORAS
    {
        type: "sobrejetora",
        difficulty: "facil",
        draw: () => {
            drawMappingDiagram(
                [1, 2, 3, 4], 
                ['A', 'B', 'C'],
                {1: 'A', 2: 'B', 3: 'C', 4: 'A'}
            );
            drawLabel("Mapeamento Completo", "Todos elementos atingidos");
        },
        explanation: "SOBREJETORA: Todo elemento do contradomínio tem pelo menos um antecessor"
    },
    {
        type: "sobrejetora",
        difficulty: "medio", 
        draw: () => {
            drawMappingDiagram(
                ['x', 'y', 'z', 'w', 'v'],
                [1, 2, 3, 4],
                {'x': 1, 'y': 2, 'z': 3, 'w': 4, 'v': 2}
            );
            drawLabel("Função Onto", "Imagem = Contradomínio");
        },
        explanation: "SOBREJETORA: A imagem da função cobre todo o contradomínio"
    },
    {
        type: "sobrejetora",
        difficulty: "dificil",
        draw: () => {
            stroke(255, 100, 0);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 2) {
                let px = map(x, 0, width, -PI, PI);
                let py = Math.sin(px * 2);
                let y = map(py, -1, 1, height-80, 80);
                vertex(x, y);
            }
            endShape();
            drawLabel("f(x) = sen(2x)", "Contradomínio: [-1, 1]");
        },
        explanation: "SOBREJETORA: sen(2x) atinge todos os valores entre -1 e 1"
    },
    {
        type: "sobrejetora",
        difficulty: "facil",
        draw: () => {
            drawMappingDiagram(
                [1, 2, 3, 4, 5, 6],
                ['P', 'Q', 'R'],
                {1: 'P', 2: 'Q', 3: 'R', 4: 'P', 5: 'Q', 6: 'R'}
            );
            drawLabel("Função Sobrejetora", "Cobertura completa");
        },
        explanation: "SOBREJETORA: Cada elemento do contradomínio é imagem de algum elemento"
    },
    {
        type: "sobrejetora",
        difficulty: "medio",
        draw: () => {
            drawMappingDiagram(
                ['α', 'β', 'γ', 'δ', 'ε'],
                [1, 2, 3],
                {'α': 1, 'β': 2, 'γ': 3, 'δ': 1, 'ε': 2}
            );
            drawLabel("Mapeamento Grego", "Todos números cobertos");
        },
        explanation: "SOBREJETORA: Cada número 1, 2, 3 tem pelo menos uma letra grega"
    },
    
    // BIJETORAS
    {
        type: "bijetora",
        difficulty: "facil",
        draw: () => {
            drawMappingDiagram(
                ['X', 'Y', 'Z'],
                [1, 2, 3], 
                {'X': 1, 'Y': 2, 'Z': 3}
            );
            drawLabel("Correspondência 1-para-1", "Injetora + Sobrejetora");
        },
        explanation: "BIJETORA: Correspondência perfeita - injetora E sobrejetora"
    },
    {
        type: "bijetora",
        difficulty: "medio",
        draw: () => {
            stroke(150, 0, 255);
            strokeWeight(4);
            line(50, height-50, width-50, 50);
            
            for(let i = 0; i < 5; i++) {
                let x = 80 + i * 80;
                let y = height - 80 - i * 40;
                fill(255, 0, 0);
                circle(x, y, 8);
                fill(0);
                textAlign(CENTER);
                text(`(${i-2}, ${i-2})`, x, y-15);
            }
            drawLabel("f(x) = x", "Função Identidade");
        },
        explanation: "BIJETORA: f(x) = x é injetora e sobrejetora em ℝ"
    },
    {
        type: "bijetora", 
        difficulty: "dificil",
        draw: () => {
            drawMappingDiagram(
                ['a', 'b', 'c', 'd'],
                ['w', 'x', 'y', 'z'],
                {'a': 'w', 'b': 'x', 'c': 'y', 'd': 'z'}
            );
            drawLabel("Bijeção Perfeita", "Cada elemento tem par único");
        },
        explanation: "BIJETORA: Função invertível - cada elemento tem correspondente único"
    },
    {
        type: "bijetora",
        difficulty: "facil",
        draw: () => {
            stroke(0, 150, 0);
            strokeWeight(4);
            line(80, height-80, width-80, 80);
            
            fill(255, 0, 0);
            for(let i = 0; i < 4; i++) {
                let x = 100 + i * 100;
                let y = height - 100 - i * 50;
                circle(x, y, 10);
            }
            drawLabel("f(x) = -0.5x + 10", "Função Linear Bijetora");
        },
        explanation: "BIJETORA: Função linear não-horizontal é sempre bijetora em ℝ"
    },
    
    // INVERSAS
    {
        type: "inversa",
        difficulty: "facil",
        draw: () => {
            stroke(255, 0, 100);
            strokeWeight(3);
            line(50, height-100, width-50, 50);
            
            stroke(100, 255, 0);
            strokeWeight(3);
            line(100, height-50, width, 100);
            
            stroke(150);
            strokeWeight(1);
            line(50, height-50, width-50, 50);
            
            drawLabel("f(x) = x+2 e f⁻¹(x) = x-2", "Espelhadas por y = x");
        },
        explanation: "TEM INVERSA: Funções bijetoras podem ser 'desfeitas'"
    },
    {
        type: "inversa",
        difficulty: "medio",
        draw: () => {
            stroke(255, 0, 100);
            strokeWeight(3);
            line(50, height-50, width-50, height/4);
            
            stroke(100, 255, 0); 
            strokeWeight(3);
            line(50, height-50, width/4, 50);
            
            stroke(150);
            line(50, height-50, width-50, 50);
            
            drawLabel("f(x) = 2x e f⁻¹(x) = x/2", "Reflexão pela diagonal");
        },
        explanation: "TEM INVERSA: f e f⁻¹ são simétricas em relação à reta y = x"
    },
    {
        type: "inversa",
        difficulty: "dificil",
        draw: () => {
            stroke(255, 0, 100);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 3) {
                let px = map(x, 0, width, -1.5, 1.5);
                let py = px * px * px;
                let y = map(py, -3, 3, height-50, 50);
                vertex(x, y);
            }
            endShape();
            
            stroke(100, 255, 0);
            beginShape();
            for(let x = 0; x < width; x += 3) {
                let px = map(x, 0, width, -3, 3);
                let py = Math.sign(px) * Math.pow(Math.abs(px), 1/3);
                let y = map(py, -1.5, 1.5, height-50, 50);
                vertex(x, y);
            }
            endShape();
            
            drawLabel("f(x) = x³ e f⁻¹(x) = ∛x", "Funções inversas cúbicas");
        },
        explanation: "TEM INVERSA: x³ e ∛x são funções inversas uma da outra"
    },
    {
        type: "inversa",
        difficulty: "facil",
        draw: () => {
            stroke(255, 0, 0);
            strokeWeight(3);
            line(50, height-50, width-50, 50);
            
            stroke(0, 255, 0);
            strokeWeight(3);
            line(50, height-50, 200, 50);
            
            stroke(100);
            strokeWeight(1);
            line(50, height-50, width-50, 50);
            
            drawLabel("f(x) = 3x e f⁻¹(x) = x/3", "Funções inversas lineares");
        },
        explanation: "TEM INVERSA: f(x) = 3x e f⁻¹(x) = x/3 se desfazem mutuamente"
    },
    
    // COMPOSIÇÕES
    {
        type: "composicao",
        difficulty: "facil",
        draw: () => {
            stroke(0, 150, 255);
            strokeWeight(3);
            line(50, height-100, width-50, 50);
            
            stroke(255, 150, 0);
            strokeWeight(3);
            line(50, height-150, width-50, 0);
            
            drawLabel("g(x) = x+1, f(g(x)) = 2(x+1)", "Composição: f∘g");
        },
        explanation: "COMPOSIÇÃO: f(g(x)) - aplicar g primeiro, depois f"
    },
    {
        type: "composicao",
        difficulty: "medio",
        draw: () => {
            stroke(0, 150, 255);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 3) {
                let px = map(x, 0, width, -2, 2);
                let py = px * px;
                let y = map(py, 0, 4, height-50, height/2);
                vertex(x, y);
            }
            endShape();
            
            stroke(255, 150, 0);
            beginShape();
            for(let x = 0; x < width; x += 3) {
                let px = map(x, 0, width, -2, 2);
                let py = px * px + 1;
                let y = map(py, 0, 5, height-50, height/3);
                vertex(x, y);
            }
            endShape();
            
            drawLabel("g(x) = x², f(g(x)) = x² + 1", "Composição quadrática");
        },
        explanation: "COMPOSIÇÃO: Primeiro eleva ao quadrado, depois soma 1"
    },
    {
        type: "composicao",
        difficulty: "dificil",
        draw: () => {
            stroke(0, 150, 255);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 2) {
                let px = map(x, 0, width, 0, 4*PI);
                let py = Math.sin(px);
                let y = map(py, -1, 1, height-80, 80);
                vertex(x, y);
            }
            endShape();
            
            stroke(255, 150, 0);
            beginShape();
            for(let x = 0; x < width; x += 2) {
                let px = map(x, 0, width, 0, 4*PI);
                let py = Math.sin(px) * Math.sin(px);
                let y = map(py, 0, 1, height-50, height/2);
                vertex(x, y);
            }
            endShape();
            
            drawLabel("g(x) = sen(x), f(g(x)) = sen²(x)", "Composição trigonométrica");
        },
        explanation: "COMPOSIÇÃO: f(g(x)) = [sen(x)]² - seno ao quadrado"
    },
    {
        type: "composicao",
        difficulty: "facil",
        draw: () => {
            stroke(0, 150, 255);
            strokeWeight(3);
            line(50, height-20, width-50, 80);
            
            stroke(255, 150, 0);
            strokeWeight(3);
            line(50, height-70, width-50, 30);
            
            drawLabel("g(x) = x-3, f(g(x)) = x+2", "Composição linear");
        },
        explanation: "COMPOSIÇÃO: Subtrair 3 e depois somar 5 é o mesmo que somar 2"
    },
    
    // EXEMPLOS EXTRAS
    {
        type: "injetora",
        difficulty: "dificil",
        draw: () => {
            stroke(255, 100, 0);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 2) {
                let px = map(x, 0, width, -PI, PI);
                let py = Math.atan(px);
                let y = map(py, -PI/2, PI/2, height-50, 50);
                vertex(x, y);
            }
            endShape();
            drawLabel("f(x) = arctan(x)", "Função Arco Tangente");
        },
        explanation: "INJETORA: arctan(x) é estritamente crescente em todo domínio"
    },
    {
        type: "sobrejetora",
        difficulty: "dificil",
        draw: () => {
            stroke(100, 0, 255);
            strokeWeight(3);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 2) {
                let px = map(x, 0, width, -2*PI, 2*PI);
                let py = Math.cos(px);
                let y = map(py, -1, 1, height-80, 80);
                vertex(x, y);
            }
            endShape();
            drawLabel("f(x) = cos(x)", "Contradomínio: [-1, 1]");
        },
        explanation: "SOBREJETORA: cos(x) atinge todos os valores entre -1 e 1"
    },
    {
        type: "bijetora",
        difficulty: "dificil",
        draw: () => {
            drawMappingDiagram(
                ['🔴', '🟡', '🟢', '🔵'],
                ['A', 'B', 'C', 'D'],
                {'🔴': 'A', '🟡': 'B', '🟢': 'C', '🔵': 'D'}
            );
            drawLabel("Cores → Letras", "Bijeção com símbolos");
        },
        explanation: "BIJETORA: Cada cor tem exatamente uma letra correspondente"
    },
    {
        type: "bijetora",
        difficulty: "medio",
        draw: () => {
            stroke(200, 100, 0);
            strokeWeight(4);
            noFill();
            beginShape();
            for(let x = 0; x < width; x += 3) {
                let px = map(x, 0, width, -2, 2);
                let py = px * px * px;
                let y = map(py, -8, 8, height-50, 50);
                vertex(x, y);
            }
            endShape();
            
            fill(255, 0, 0);
            let points = [-1, 0, 1];
            points.forEach(p => {
                let x = map(p, -2, 2, 0, width);
                let y = map(p*p*p, -8, 8, height-50, 50);
                circle(x, y, 8);
            });
            
            drawLabel("f(x) = x³ em ℝ", "Cúbica bijetora");
        },
        explanation: "BIJETORA: x³ é injetora e sobrejetora quando domínio = contradomínio = ℝ"
    }
];

function setup() {
    canvas = createCanvas(600, 400);
    canvas.parent('canvas-container');
    showMenuScreen();
}

function draw() {
    if (gameState === "playing") {
        background(245);
        drawGrid();
        
        // Verificar se existe pergunta válida
        if (shuffledExamples && shuffledExamples[currentQuestion]) {
            try {
                shuffledExamples[currentQuestion].draw();
            } catch(e) {
                console.log("Erro ao desenhar:", e);
                // Tentar próxima pergunta
                nextQuestion();
            }
        } else {
            // Se não há pergunta, mostrar mensagem
            fill(255, 0, 0);
            textAlign(CENTER, CENTER);
            textSize(20);
            text("Carregando pergunta...", width/2, height/2);
        }
        
        drawParticles();
    }
}

function showMenuScreen() {
    background(245);
    fill(102, 126, 234);
    textAlign(CENTER, CENTER);
    textSize(28);
    text("🎯 Jogo de Funções", width/2, height/2 - 40);
    textSize(16);
    fill(100);
    text("Selecione a dificuldade e clique em Iniciar!", width/2, height/2 + 20);
}

function selectDifficulty(level, element) {
    difficulty = level;
    document.querySelectorAll('.difficulty-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    
    switch(level) {
        case 'facil': lives = 5; break;
        case 'medio': lives = 3; break;
        case 'dificil': lives = 1; break;
    }
}

function startGame() {
    gameState = "playing";
    score = 0;
    level = 1;
    currentQuestion = 0;
    questionsAnswered = 0;
    correctAnswers = 0;
    achievements = [];
    
    // Resetar vidas baseado na dificuldade
    switch(difficulty) {
        case 'facil': lives = 5; break;
        case 'medio': lives = 3; break;
        case 'dificil': lives = 1; break;
    }
    
    // Embaralhar perguntas da dificuldade selecionada
    shuffledExamples = examples.filter(ex => ex.difficulty === difficulty);
    shuffleArray(shuffledExamples);
    
    document.getElementById("menu").classList.add("hidden");
    document.getElementById("game").classList.remove("hidden");
    document.getElementById("gameOver").classList.add("hidden");
    
    updateUI();
    newQuestion();
}

function newQuestion() {
    if (currentQuestion >= shuffledExamples.length) {
        currentQuestion = 0;
        shuffleArray(shuffledExamples);
        level++;
    }
    
    // Garantir que existe uma pergunta válida
    if (shuffledExamples[currentQuestion]) {
        correctAnswer = shuffledExamples[currentQuestion].type;
        document.getElementById("feedback").innerHTML = "";
        document.getElementById("feedback").className = "feedback";
        updateProgress();
    } else {
        console.log("Erro: pergunta não encontrada");
        currentQuestion = 0;
        if (shuffledExamples[0]) {
            correctAnswer = shuffledExamples[0].type;
        }
    }
}

function answer(userAnswer) {
    questionsAnswered++;
    const feedback = document.getElementById("feedback");
    
    if (userAnswer === correctAnswer) {
        correctAnswers++;
        const points = 10 * level;
        score += points;
        
        feedback.innerHTML = `✅ Correto! +${points} pontos<br>${shuffledExamples[currentQuestion].explanation}`;
        feedback.className = "feedback correct";
        
        checkAchievements();
    } else {
        lives--;
        feedback.innerHTML = `❌ Errado! Resposta: <strong>${correctAnswer.toUpperCase()}</strong><br>${shuffledExamples[currentQuestion].explanation}`;
        feedback.className = "feedback wrong";
        
        if (lives <= 0) {
            endGame();
            return;
        }
    }
    
    updateUI();
    
    // Passar automaticamente para próxima pergunta após 2.5 segundos
    setTimeout(() => {
        nextQuestion();
    }, 2500);
}

function nextQuestion() {
    currentQuestion++;
    newQuestion();
}

function updateUI() {
    document.getElementById("score").textContent = score;
    document.getElementById("lives").textContent = lives;
    document.getElementById("level").textContent = level;
}

function updateProgress() {
    const progress = (currentQuestion / shuffledExamples.length) * 100;
    document.getElementById("progress").style.width = progress + "%";
}

function checkAchievements() {
    const newAchievements = [];
    
    if (score >= 100 && !achievements.includes("Centurião")) {
        newAchievements.push("Centurião");
        achievements.push("Centurião");
    }
    
    if (correctAnswers >= 5 && !achievements.includes("Sequência")) {
        newAchievements.push("Sequência");
        achievements.push("Sequência");
    }
    
    if (level >= 3 && !achievements.includes("Veterano")) {
        newAchievements.push("Veterano");
        achievements.push("Veterano");
    }
    
    if (newAchievements.length > 0) {
        displayAchievements(newAchievements);
    }
}

function displayAchievements(newAchievements) {
    const container = document.getElementById("achievements");
    newAchievements.forEach(achievement => {
        const badge = document.createElement("div");
        badge.className = "achievement";
        badge.textContent = `🏆 ${achievement}`;
        container.appendChild(badge);
    });
}

function endGame() {
    gameState = "end";
    document.getElementById("game").classList.add("hidden");
    document.getElementById("gameOver").classList.remove("hidden");
    
    const accuracy = questionsAnswered > 0 ? Math.round((correctAnswers / questionsAnswered) * 100) : 0;
    
    document.getElementById("finalScore").textContent = score;
    document.getElementById("finalLevel").textContent = level;
    document.getElementById("accuracy").textContent = accuracy + "%";
    
    const finalAchievements = document.getElementById("finalAchievements");
    finalAchievements.innerHTML = "";
    achievements.forEach(achievement => {
        const badge = document.createElement("div");
        badge.className = "achievement";
        badge.textContent = `🏆 ${achievement}`;
        finalAchievements.appendChild(badge);
    });
}

function backToMenu() {
    gameState = "menu";
    document.getElementById("menu").classList.remove("hidden");
    document.getElementById("game").classList.add("hidden");
    document.getElementById("gameOver").classList.add("hidden");
    showMenuScreen();
}

function drawLabel(title, subtitle) {
    fill(0);
    textAlign(LEFT);
    textSize(14);
    text(title, 20, 30);
    textSize(12);
    fill(100);
    text(subtitle, 20, 50);
}

function drawMappingDiagram(domain, codomain, mapping) {
    const leftX = 120, rightX = width - 120;
    
    fill(102, 126, 234);
    domain.forEach((val, i) => {
        const y = 80 + i * 50;
        circle(leftX, y, 35);
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(14);
        text(val, leftX, y);
        fill(102, 126, 234);
    });
    
    fill(255, 100, 100);
    codomain.forEach((val, i) => {
        const y = 80 + i * 60;
        circle(rightX, y, 35);
        fill(255);
        textAlign(CENTER, CENTER);
        textSize(14);
        text(val, rightX, y);
        fill(255, 100, 100);
    });
    
    stroke(0);
    strokeWeight(2);
    domain.forEach((val, i) => {
        const y1 = 80 + i * 50;
        const targetIndex = codomain.indexOf(mapping[val]);
        const y2 = 80 + targetIndex * 60;
        
        line(leftX + 18, y1, rightX - 18, y2);
        
        const angle = Math.atan2(y2 - y1, rightX - 18 - (leftX + 18));
        push();
        translate(rightX - 18, y2);
        rotate(angle);
        fill(0);
        triangle(0, 0, -10, -5, -10, 5);
        pop();
    });
}

function drawGrid() {
    stroke(220);
    strokeWeight(1);
    
    for(let x = 0; x < width; x += 40) {
        line(x, 0, x, height);
    }
    
    for(let y = 0; y < height; y += 40) {
        line(0, y, width, y);
    }
    
    stroke(180);
    strokeWeight(2);
    line(0, height/2, width, height/2);
    line(width/2, 0, width/2, height);
}

function drawParticles() {
    fill(102, 126, 234, 30);
    noStroke();
    for(let i = 0; i < 5; i++) {
        let x = (frameCount * 0.5 + i * 100) % width;
        let y = 50 + Math.sin(frameCount * 0.02 + i) * 20;
        circle(x, y, 4);
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}