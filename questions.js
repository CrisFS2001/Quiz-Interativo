// Base de dados de perguntas organizadas por nível
const questions = {
    easy: [
        {
            question: "Qual é a capital do Brasil?",
            answers: ["São Paulo", "Rio de Janeiro", "Brasília", "Salvador"],
            correct: 2,
            time: 15
        },
        {
            question: "Quanto é 2 + 2?",
            answers: ["3", "4", "5", "6"],
            correct: 1,
            time: 10
        },
        {
            question: "Qual é a cor do céu em um dia claro?",
            answers: ["Verde", "Azul", "Vermelho", "Amarelo"],
            correct: 1,
            time: 10
        },
        {
            question: "Quantos dias tem uma semana?",
            answers: ["5", "6", "7", "8"],
            correct: 2,
            time: 10
        },
        {
            question: "Qual animal late?",
            answers: ["Gato", "Cachorro", "Pássaro", "Vaca"],
            correct: 1,
            time: 10
        },
        {
            question: "Quantas patas tem um cachorro?",
            answers: ["2", "3", "4", "5"],
            correct: 2,
            time: 10
        },
        {
            question: "Qual é a cor do sol?",
            answers: ["Azul", "Verde", "Amarelo", "Roxo"],
            correct: 2,
            time: 10
        },
        {
            question: "Quantos meses tem um ano?",
            answers: ["10", "11", "12", "13"],
            correct: 2,
            time: 10
        }
    ],
    medium: [
        {
            question: "Qual é o maior planeta do Sistema Solar?",
            answers: ["Terra", "Marte", "Júpiter", "Saturno"],
            correct: 2,
            time: 20
        },
        {
            question: "Em que ano o Brasil foi descoberto?",
            answers: ["1492", "1500", "1808", "1822"],
            correct: 1,
            time: 20
        },
        {
            question: "Qual é a fórmula química da água?",
            answers: ["H2O", "CO2", "O2", "NaCl"],
            correct: 0,
            time: 15
        },
        {
            question: "Quem pintou a Mona Lisa?",
            answers: ["Michelangelo", "Leonardo da Vinci", "Picasso", "Van Gogh"],
            correct: 1,
            time: 20
        },
        {
            question: "Quantos continentes existem?",
            answers: ["5", "6", "7", "8"],
            correct: 2,
            time: 15
        },
        {
            question: "Qual é o menor país do mundo?",
            answers: ["Mônaco", "Vaticano", "San Marino", "Liechtenstein"],
            correct: 1,
            time: 20
        },
        {
            question: "Quantos ossos tem o corpo humano adulto?",
            answers: ["186", "206", "226", "246"],
            correct: 1,
            time: 20
        },
        {
            question: "Qual é o oceano mais profundo?",
            answers: ["Atlântico", "Índico", "Ártico", "Pacífico"],
            correct: 3,
            time: 20
        }
    ],
    hard: [
        {
            question: "Qual é a velocidade da luz no vácuo?",
            answers: ["300.000 km/s", "150.000 km/s", "450.000 km/s", "600.000 km/s"],
            correct: 0,
            time: 25
        },
        {
            question: "Quem escreveu 'Dom Casmurro'?",
            answers: ["José de Alencar", "Machado de Assis", "Carlos Drummond", "Clarice Lispector"],
            correct: 1,
            time: 25
        },
        {
            question: "Qual é o elemento químico com símbolo 'Au'?",
            answers: ["Prata", "Ouro", "Alumínio", "Cobre"],
            correct: 1,
            time: 20
        },
        {
            question: "Em que ano caiu o Muro de Berlim?",
            answers: ["1985", "1987", "1989", "1991"],
            correct: 2,
            time: 25
        },
        {
            question: "Qual é a menor partícula de um elemento químico?",
            answers: ["Molécula", "Átomo", "Próton", "Elétron"],
            correct: 1,
            time: 20
        },
        {
            question: "Quem desenvolveu a teoria da relatividade?",
            answers: ["Isaac Newton", "Albert Einstein", "Galileu Galilei", "Stephen Hawking"],
            correct: 1,
            time: 25
        },
        {
            question: "Qual é a capital da Austrália?",
            answers: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
            correct: 2,
            time: 25
        },
        {
            question: "Quantos planetas existem no Sistema Solar?",
            answers: ["7", "8", "9", "10"],
            correct: 1,
            time: 20
        }
    ]
};

// Pontos por nível de dificuldade
const levelPoints = {
    easy: 10,
    medium: 20,
    hard: 30
};

// Configurações do jogo
const gameConfig = {
    streakToAdvance: 3, // Quantos acertos seguidos para subir de nível
    penaltyPoints: 5,   // Pontos perdidos ao errar
    maxMultiplier: 3,   // Multiplicador máximo
    multiplierIncrement: 0.5 // Incremento do multiplicador por acerto
};