// Estado do jogo
let gameState = {
    currentScreen: 'menu',
    playerName: '',
    currentLevel: 'easy',
    score: 0,
    multiplier: 1,
    streak: 0,
    currentQuestionIndex: 0,
    timeLeft: 15,
    selectedAnswer: null,
    showResult: false,
    questionsAnswered: 0,
    timerInterval: null,
    rankings: []
};

// Carregar ranking do localStorage
function loadRankings() {
    const saved = localStorage.getItem('quizRankings');
    if (saved) {
        gameState.rankings = JSON.parse(saved);
    }
}

// Salvar ranking no localStorage
function saveRankings() {
    localStorage.setItem('quizRankings', JSON.stringify(gameState.rankings));
}

// Inicializar ao carregar a página
window.onload = function() {
    loadRankings();
    showScreen('menu');
};

// Mostrar tela específica
function showScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screen + 'Screen').classList.add('active');
    gameState.currentScreen = screen;
}

// Mostrar menu
function showMenu() {
    showScreen('menu');
    document.getElementById('playerName').value = '';
}

// Iniciar jogo
function startGame() {
    const nameInput = document.getElementById('playerName');
    const name = nameInput.value.trim();
    
    if (!name) {
        alert('Por favor, digite seu nome!');
        return;
    }
    
    // Resetar estado do jogo
    gameState.playerName = name;
    gameState.currentLevel = 'easy';
    gameState.score = 0;
    gameState.multiplier = 1;
    gameState.streak = 0;
    gameState.currentQuestionIndex = 0;
    gameState.questionsAnswered = 0;
    gameState.selectedAnswer = null;
    gameState.showResult = false;
    
    showScreen('game');
    loadQuestion();
    startTimer();
}

// Carregar pergunta atual
function loadQuestion() {
    const question = getCurrentQuestion();
    if (!question) {
        endGame();
        return;
    }
    
    // Atualizar texto da pergunta
    document.getElementById('questionText').textContent = question.question;
    
    // Atualizar respostas
    const answersGrid = document.getElementById('answersGrid');
    answersGrid.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.className = 'answer-btn';
        button.textContent = answer;
        button.onclick = () => handleAnswer(index);
        answersGrid.appendChild(button);
    });
    
    // Atualizar interface
    updateUI();
    
    // Resetar timer
    gameState.timeLeft = question.time;
    gameState.selectedAnswer = null;
    gameState.showResult = false;
}

// Obter pergunta atual
function getCurrentQuestion() {
    const levelQuestions = questions[gameState.currentLevel];
    if (gameState.currentQuestionIndex >= levelQuestions.length) {
        return null;
    }
    return levelQuestions[gameState.currentQuestionIndex];
}

// Iniciar temporizador
function startTimer() {
    clearInterval(gameState.timerInterval);
    
    gameState.timerInterval = setInterval(() => {
        if (gameState.showResult) return;
        
        gameState.timeLeft--;
        updateTimerDisplay();
        
        if (gameState.timeLeft <= 0) {
            handleTimeout();
        }
    }, 1000);
}

// Atualizar display do timer
function updateTimerDisplay() {
    const timerDisplay = document.getElementById('timerDisplay');
    const timerIcon = document.getElementById('timerIcon');
    
    timerDisplay.textContent = gameState.timeLeft + 's';
    
    if (gameState.timeLeft <= 5) {
        timerDisplay.classList.add('danger');
        timerIcon.classList.add('danger');
    } else {
        timerDisplay.classList.remove('danger');
        timerIcon.classList.remove('danger');
    }
}

// Timeout do temporizador
function handleTimeout() {
    gameState.showResult = true;
    gameState.streak = 0;
    gameState.multiplier = 1;
    
    clearInterval(gameState.timerInterval);
    
    // Mostrar resposta correta
    highlightCorrectAnswer();
    
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// Lidar com resposta do usuário
function handleAnswer(index) {
    if (gameState.showResult) return;
    
    gameState.selectedAnswer = index;
    gameState.showResult = true;
    clearInterval(gameState.timerInterval);
    
    const question = getCurrentQuestion();
    const isCorrect = index === question.correct;
    
    // Atualizar pontuação
    if (isCorrect) {
        const points = levelPoints[gameState.currentLevel] * gameState.multiplier;
        gameState.score += points;
        gameState.streak++;
        gameState.multiplier = Math.min(
            gameState.multiplier + gameConfig.multiplierIncrement,
            gameConfig.maxMultiplier
        );
    } else {
        gameState.score = Math.max(0, gameState.score - gameConfig.penaltyPoints);
        gameState.streak = 0;
        gameState.multiplier = 1;
    }
    
    // Mostrar resultado visual
    highlightAnswer(index, isCorrect);
    highlightCorrectAnswer();
    
    updateUI();
    
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// Destacar resposta selecionada
function highlightAnswer(index, isCorrect) {
    const buttons = document.querySelectorAll('.answer-btn');
    buttons[index].classList.add(isCorrect ? 'correct' : 'wrong');
    buttons.forEach(btn => btn.disabled = true);
}

// Destacar resposta correta
function highlightCorrectAnswer() {
    const question = getCurrentQuestion();
    const buttons = document.querySelectorAll('.answer-btn');
    buttons[question.correct].classList.add('correct');
}

// Próxima pergunta
function nextQuestion() {
    gameState.currentQuestionIndex++;
    gameState.questionsAnswered++;
    
    const levelQuestions = questions[gameState.currentLevel];
    
    // Verificar se completou todas as perguntas do nível
    if (gameState.currentQuestionIndex >= levelQuestions.length) {
        // Verificar se pode avançar de nível
        if (gameState.currentLevel === 'easy' && gameState.streak >= gameConfig.streakToAdvance) {
            gameState.currentLevel = 'medium';
            gameState.currentQuestionIndex = 0;
            loadQuestion();
            startTimer();
        } else if (gameState.currentLevel === 'medium' && gameState.streak >= gameConfig.streakToAdvance) {
            gameState.currentLevel = 'hard';
            gameState.currentQuestionIndex = 0;
            loadQuestion();
            startTimer();
        } else {
            endGame();
        }
    } else {
        loadQuestion();
        startTimer();
    }
}

// Atualizar interface do usuário
function updateUI() {
    // Atualizar pontuação
    document.getElementById('scoreDisplay').textContent = gameState.score + ' pts';
    
    // Atualizar multiplicador
    document.getElementById('multiplierDisplay').textContent = 'x' + gameState.multiplier.toFixed(1);
    
    // Atualizar streak
    document.getElementById('streakDisplay').textContent = gameState.streak + ' seguidas';
    
    // Atualizar nível
    const levelBadge = document.getElementById('currentLevel');
    levelBadge.textContent = getLevelName(gameState.currentLevel);
    
    // Atualizar barra de progresso
    const levelQuestions = questions[gameState.currentLevel];
    const progress = ((gameState.currentQuestionIndex + 1) / levelQuestions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

// Obter nome do nível em português
function getLevelName(level) {
    const names = {
        easy: 'Fácil',
        medium: 'Médio',
        hard: 'Difícil'
    };
    return names[level] || level;
}

// Finalizar jogo
function endGame() {
    clearInterval(gameState.timerInterval);
    
    // Adicionar ao ranking
    const newRanking = {
        name: gameState.playerName,
        score: gameState.score,
        level: gameState.currentLevel,
        date: new Date().toLocaleString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    };
    
    gameState.rankings.push(newRanking);
    gameState.rankings.sort((a, b) => b.score - a.score);
    gameState.rankings = gameState.rankings.slice(0, 10); // Manter apenas top 10
    
    saveRankings();
    
    // Mostrar tela de game over
    document.getElementById('finalPlayerName').textContent = gameState.playerName;
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('questionsAnswered').textContent = gameState.questionsAnswered;
    document.getElementById('finalLevel').textContent = getLevelName(gameState.currentLevel);
    
    showScreen('gameOver');
}

// Resetar jogo
function resetGame() {
    showMenu();
}

// Mostrar ranking
function showRanking() {
    const rankingList = document.getElementById('rankingList');
    rankingList.innerHTML = '';
    
    if (gameState.rankings.length === 0) {
        rankingList.innerHTML = '<p class="empty-ranking">Nenhuma pontuação ainda</p>';
    } else {
        gameState.rankings.forEach((rank, index) => {
            const item = document.createElement('div');
            item.className = 'ranking-item';
            
            const positionClass = index === 0 ? 'gold' : 
                                 index === 1 ? 'silver' : 
                                 index === 2 ? 'bronze' : 'other';
            
            item.innerHTML = `
                <div class="rank-left">
                    <div class="rank-position ${positionClass}">${index + 1}</div>
                    <div class="rank-info">
                        <div class="rank-name">${rank.name}</div>
                        <div class="rank-details">${getLevelName(rank.level)} • ${rank.date}</div>
                    </div>
                </div>
                <div class="rank-score">${rank.score}</div>
            `;
            
            rankingList.appendChild(item);
        });
    }
    
    showScreen('ranking');
}

// Permitir Enter para iniciar o jogo
document.addEventListener('DOMContentLoaded', function() {
    const nameInput = document.getElementById('playerName');
    if (nameInput) {
        nameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                startGame();
            }
        });
    }
});