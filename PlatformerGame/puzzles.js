const puzzles = [
    {
        question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
        answer: "a map"
    },
    // Gelecekteki bulmacalar buraya eklenebilir
];

function showPuzzle(puzzleIndex) {
    const puzzle = puzzles[puzzleIndex];
    if (!puzzle) {
        console.error("Bulmaca bulunamadı:", puzzleIndex);
        return;
    }

    const puzzleContainer = document.getElementById('puzzle-container');
    const questionEl = document.getElementById('puzzle-question');
    const answerEl = document.getElementById('puzzle-answer');
    const submitBtn = document.getElementById('puzzle-submit');

    questionEl.textContent = puzzle.question;
    answerEl.value = '';
    puzzleContainer.style.display = 'flex';

    // Var olan event listener'ları temizle
    const newSubmitBtn = submitBtn.cloneNode(true);
    submitBtn.parentNode.replaceChild(newSubmitBtn, submitBtn);

    newSubmitBtn.addEventListener('click', () => {
        const userAnswer = answerEl.value.trim().toLowerCase();
        if (userAnswer === puzzle.answer) {
            puzzleContainer.style.display = 'none';
            if (typeof onPuzzleSolved === 'function') {
                onPuzzleSolved();
            }
        } else {
            alert("Yanlış cevap! Tekrar dene.");
            answerEl.focus();
        }
    });
}