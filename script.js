const messageButton = document.getElementById("messageButton");
const welcomeMessage = document.getElementById("welcomeMessage");

if (messageButton && welcomeMessage) {
    messageButton.addEventListener("click", function () {
        welcomeMessage.textContent =
        "Thanks for visiting! Welcome to Brandon's website.";
 });
}
  



const quizForm = document.getElementById("steelers-quiz");
const resultsBox = document.getElementById("quiz-results");

const correctAnswers = {
 q1: "b",
 q2: "a",
 q3: "b"
};

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let score = 0;
    const totalQuestions = 3;

    for (let question in correctAnswers) {
        const selectedOption = document.querySelector(`input[name="${question}"]:checked`);
        if (selectedOption && selectedOption.value === correctAnswers[question]) {
            score++;
        }
    }

    resultsBox.innerHTML = `<p><strong>You scored ${score} out of ${totalQuestions}!</strong></p>`;
});
