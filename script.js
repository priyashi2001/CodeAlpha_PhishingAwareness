
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close the menu after clicking a navigation link
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});


const quizQuestions = [
    {
        question: "You receive an email claiming your bank account will be blocked unless you verify it immediately. What should you do?",
        options: [
            "Click the link immediately",
            "Reply with your account details",
            "Contact the bank through its official website or number",
            "Forward the email to friends"
        ],
        answer: 2,
        explanation: "Correct! Verify unexpected account warnings through an official channel instead of using links in suspicious emails."
    },
    {
        question: "A website has HTTPS and a padlock symbol. Does this guarantee that it is safe?",
        options: [
            "Yes, every HTTPS website is genuine",
            "No, HTTPS does not prove that a website is legitimate",
            "Yes, if the website looks professional",
            "Only if it has images"
        ],
        answer: 1,
        explanation: "HTTPS encrypts the connection, but scammers can also use HTTPS. Always check the actual domain."
    },
    {
        question: "What is smishing?",
        options: [
            "Phishing through text messages",
            "Phishing through phone calls",
            "Phishing through social media images",
            "Phishing through fake software"
        ],
        answer: 0,
        explanation: "Smishing combines SMS and phishing. Attackers use text messages to trick people into clicking links or sharing information."
    },
    {
        question: "An attacker sends a fake email pretending to be your college principal. Which tactic is this?",
        options: [
            "Whaling only",
            "Authority impersonation",
            "Software updating",
            "Encryption"
        ],
        answer: 1,
        explanation: "Attackers impersonate trusted authority figures to make victims obey their instructions."
    },
    {
        question: "What is spear phishing?",
        options: [
            "Sending random advertisements",
            "A targeted phishing attack against a specific person or group",
            "A type of antivirus software",
            "A method of securing passwords"
        ],
        answer: 1,
        explanation: "Spear phishing uses personal or organizational details to create convincing, targeted messages."
    },
    {
        question: "Someone claiming to be technical support asks you to share your OTP. What should you do?",
        options: [
            "Share it if they sound trustworthy",
            "Share only the first few digits",
            "Never share it",
            "Send it through email instead"
        ],
        answer: 2,
        explanation: "Never share OTPs, passwords, or authentication codes. Genuine support staff should not ask you to disclose them."
    },
    {
        question: "You receive a job offer, but the recruiter asks you to pay a registration fee before the interview. What is the safest response?",
        options: [
            "Pay immediately",
            "Share your bank details",
            "Verify the employer independently and treat the request as suspicious",
            "Send your password to confirm your identity"
        ],
        answer: 2,
        explanation: "Unexpected payment requests in job offers are a warning sign. Verify the company using independently obtained contact details."
    },
    {
        question: "You clicked a suspicious link and entered your password. What should you do first?",
        options: [
            "Ignore it",
            "Change the password through the official website and secure the account",
            "Share the link with others",
            "Turn off your monitor"
        ],
        answer: 1,
        explanation: "Change the compromised password using the genuine website or app, change it anywhere else it was reused, enable MFA, and report the incident."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz-start").style.display = "none";
    document.getElementById("quiz-result").style.display = "none";
    document.getElementById("quiz-game").style.display = "block";

    loadQuestion();
}

function loadQuestion() {
    answered = false;

    const question = quizQuestions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    document.getElementById("question-text").textContent =
        question.question;

    document.getElementById("quiz-progress").style.width =
        `${(currentQuestion / quizQuestions.length) * 100}%`;

    const optionsContainer = document.getElementById("answer-options");
    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", () => selectAnswer(index));

        optionsContainer.appendChild(button);
    });

    const feedback = document.getElementById("quiz-feedback");
    feedback.textContent = "";
    feedback.className = "";

    document.getElementById("next-question").style.display = "none";
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = quizQuestions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("incorrect");
        }
    });

    const feedback = document.getElementById("quiz-feedback");

    if (selectedIndex === question.answer) {
        score++;
        feedback.textContent = "Correct! " + question.explanation;
        feedback.classList.add("correct-feedback");
    } else {
        feedback.textContent = "Not quite. " + question.explanation;
        feedback.classList.add("incorrect-feedback");
    }

    const nextButton = document.getElementById("next-question");
    nextButton.textContent =
        currentQuestion === quizQuestions.length - 1
            ? "See Results"
            : "Next Question";

    nextButton.style.display = "inline-block";
}

function nextQuestion() {
    if (currentQuestion < quizQuestions.length - 1) {
        currentQuestion++;
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById("quiz-game").style.display = "none";
    document.getElementById("quiz-result").style.display = "block";

    document.getElementById("quiz-progress").style.width = "100%";

    document.getElementById("quiz-score").textContent =
        `Your Score: ${score} / ${quizQuestions.length}`;

    let message;

    if (score === 8) {
        message = "Excellent! You are a phishing awareness champion!";
    } else if (score >= 5) {
        message = "Good job! You understand the basics. Keep learning!";
    } else {
        message = "Keep practising! Review the modules and try again.";
    }

    document.getElementById("quiz-message").textContent = message;
}

function restartQuiz() {
    document.getElementById("quiz-start").style.display = "block";
    document.getElementById("quiz-result").style.display = "none";
    document.getElementById("quiz-game").style.display = "none";

    startQuiz();
}

function revealExample(id) {
    const answer = document.getElementById(id);
    answer.classList.toggle("show");
}

