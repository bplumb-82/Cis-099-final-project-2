const messageButton = document.getElementById("messageButton");
const welcomeMessage = document.getElementById("welcomeMessage");

if (messageButton && welcomeMessage) {
    messageButton.addEventListener("click", function () {
        welcomeMessage.textContent =
        "Thanks for visiting! Welcome to Brandon's website.";
 });
}
 const mailingForm = document.getElementById("mailing-list-form");
 const mailingStatus = document.getElementById("mailing-list-status");

 if (mailingForm && mailingStatus) {
    mailingForm.addEventListener("submit",  (event) => {
        event.preventDefault();
        mailingStatus.textContent = "Thanks for joing the mailing list!";
        mailingForm.requestFullscreen();
    });
 }

 const registrationForm = document.getElementById("event-registration-form");
 const registrationStatus = document.getElementById("registration-status");

 if (registrationForm && registrationStatus) {
    registrationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        registrationStatus.textContent = "Your registration has been recieved!";
        registrationForm.requestFullscreen();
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
