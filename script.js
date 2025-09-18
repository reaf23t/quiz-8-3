function checkAnswers() {
    const correctAnswers = {
        q1: 'b',
        q2: 'c',
        q3: 'b',
        q4: 'c',
        q5: 'b',
        q6: 'd',
        q7: 'b',
        q8: 'a'
    };

    let score = 0;
    const questions = document.querySelectorAll('.question');
    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = '';

    questions.forEach((question, index) => {
        const questionNumber = `q${index + 1}`;
        const radioButtons = question.querySelectorAll(`input[name="${questionNumber}"]`);

        if (radioButtons.length > 0) {
            let userAnswer = null;
            radioButtons.forEach(radio => {
                if (radio.checked) {
                    userAnswer = radio.value;
                }
            });

            const questionText = question.querySelector('p');
            const feedbackDiv = document.createElement('div');
            feedbackDiv.classList.add('feedback');

            if (userAnswer === correctAnswers[questionNumber]) {
                score++;
                questionText.classList.remove('incorrect');
                questionText.classList.add('correct');
                feedbackDiv.textContent = 'Correto!';
                feedbackDiv.classList.add('correct');
            } else {
                questionText.classList.remove('correct');
                questionText.classList.add('incorrect');
                const correctAnswerValue = correctAnswers[questionNumber];
                const correctAnswerLabel = question.querySelector(`input[value="${correctAnswerValue}"]`).parentElement.textContent;
                feedbackDiv.innerHTML = `Incorreto. A resposta correta é: <strong>${correctAnswerLabel}</strong>`;
                feedbackDiv.classList.add('incorrect');
            }
            // remove previous feedback before adding new one
            const oldFeedback = question.querySelector('.feedback');
            if (oldFeedback) {
                oldFeedback.remove();
            }
            question.appendChild(feedbackDiv);
        }
    });

    const totalMultipleChoice = Object.keys(correctAnswers).length;
    resultsDiv.innerHTML = `<h2>Resultados</h2><p>Você acertou ${score} de ${totalMultipleChoice} questões de múltipla escolha.</p><p>As questões dissertativas devem ser corrigidas manualmente.</p>`;
}
