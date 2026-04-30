const questions = [
    {
        question: "1. Segundo a Unidade 1, a Governança Corporativa de I&T (EGIT) visa equilibrar quais três pilares?",
        options: ["Hardware, Software e Redes", "Realização de Benefícios, Otimização de Risco e de Recursos", "Vendas, Lucro e Marketing", "Custo, Prazo e Qualidade de Código"],
        answer: 1
    },
    {
        question: "2. Na Unidade 2, qual sigla define as responsabilidades da Governança?",
        options: ["PBRM (Planejar, Construir, Executar, Monitorar)", "RACI (Responsável, Consultado, Informado)", "EDM (Avaliar, Dirigir e Monitorar)", "SWOT (Forças, Fraquezas, Oportunidades)"],
        answer: 2
    },
    {
        question: "3. Qual princípio do COBIT 2019 afirma que a governança deve cobrir a empresa de ponta a ponta?",
        options: ["Sistema Dinâmico", "Abordagem Holística", "Customizado", "Ponta a Ponta (End-to-End)"],
        answer: 3
    },
    {
        question: "4. De acordo com a Unidade 3, a implementação do COBIT deve ser tratada como:",
        options: ["Um projeto com data de início e fim", "Um software a ser instalado", "Um programa de ciclo de vida contínuo", "Uma tarefa exclusiva do RH"],
        answer: 2
    },
    {
        question: "5. Na Unidade 4, o que são as 'Vitórias Rápidas' (Quick Wins)?",
        options: ["Bônus salariais", "Pequenas melhorias de valor imediato para ganhar credibilidade", "Terminar o projeto antes do prazo", "Ganhar uma licitação"],
        answer: 1
    },
    {
        question: "6. A Unidade 5 utiliza qual modelo de 8 passos para gerenciar a transição humana?",
        options: ["Modelo de Kotter", "Ciclo PDCA", "Metodologia Scrum", "Matriz BCG"],
        answer: 0
    },
    {
        question: "7. No ciclo de vida de 7 fases, o que deve ser identificado na Fase 1?",
        options: ["O estado atual dos processos", "Os motivadores e gatilhos para a mudança", "O plano de treinamento", "A ferramenta de automação"],
        answer: 1
    },
    {
        question: "8. Qual o objetivo principal da Fase 3 (Onde queremos estar?) na Unidade 6?",
        options: ["Contratar novos estagiários", "Definir o Road Map e as metas de capacidade dos processos", "Instalar os servidores", "Realizar a auditoria final"],
        answer: 1
    },
    {
        question: "9. O que ocorre na Fase 5 do Ciclo de Vida (Como chegamos lá?)?",
        options: ["Definição da visão", "Ajuste da estratégia", "Implementação real das práticas e melhorias", "Extinção do departamento de TI"],
        answer: 2
    },
    {
        question: "10. Qual a função da Fase 7 para a sustentabilidade da Governança?",
        options: ["Encerrar o contrato com a ISACA", "Manter o impulso e institucionalizar as mudanças na cultura", "Vender os ativos de TI", "Trocar a diretoria da empresa"],
        answer: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;

function updateUI() {
    const total = questions.length;
    const current = currentQuestionIndex + 1;
    
    // Atualiza Contador
    document.getElementById("question-counter").innerText = `Pergunta ${current}/${total}`;
    
    // Atualiza Barra de Progresso
    const progressPercent = (current / total) * 100;
    document.getElementById("progress-bar").style.width = `${progressPercent}%`;
}

function loadQuestion() {
    updateUI();
    const currentQuestion = questions[currentQuestionIndex];
    document.getElementById("question-text").innerText = currentQuestion.question;
    
    const container = document.getElementById("options-container");
    container.innerHTML = "";
    document.getElementById("next-btn").classList.add("hidden");

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.onclick = () => selectOption(index);
        container.appendChild(button);
    });
}

function selectOption(index) {
    const correctIndex = questions[currentQuestionIndex].answer;
    const buttons = document.querySelectorAll(".options-stack button");

    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === correctIndex) btn.classList.add("correct");
        else if (i === index) btn.classList.add("wrong");
    });

    if (index === correctIndex) score++;
    document.getElementById("next-btn").classList.remove("hidden");
}

document.getElementById("next-btn").onclick = () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
};

function showResults() {
    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");
    document.getElementById("score-text").innerText = `Você acertou ${score} de ${questions.length} questões sobre o framework COBIT 2019.`;
}

// Inicia o quiz
loadQuestion();