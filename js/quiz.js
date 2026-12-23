
/* =========================================
   BELAJARPAS — QUIZ APPLICATION
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* -------------------------------------
       1. DOM ELEMENTS
    ------------------------------------- */

    // Screens
    const introScreen = document.getElementById("intro-screen");
    const questionScreen = document.getElementById("question-screen");
    const formScreen = document.getElementById("form-screen");
    const resultScreen = document.getElementById("result-screen");

    // Quiz buttons
    const startQuizButton = document.getElementById("start-quiz-button");
    const previousQuestionButton = document.getElementById("previous-question-button");
    const nextQuestionButton = document.getElementById("next-question-button");
    const retakeQuizButton = document.getElementById("retake-quiz-button");

    // Question elements
    const currentQuestionElement = document.getElementById("current-question");
    const totalQuestionsElement = document.getElementById("total-questions");
    const questionTextElement = document.getElementById("question-text");
    const answerOptionsElement = document.getElementById("answer-options");

    // Progress elements
    const progressPercentageElement = document.getElementById("progress-percentage");
    const progressBarElement = document.getElementById("progress-bar");
    const progressFillElement = document.getElementById("progress-fill");

    // Form elements
    const userInformationForm = document.getElementById("user-information-form");
    const userNameInput = document.getElementById("user-name");
    const userEmailInput = document.getElementById("user-email");
    const nameErrorElement = document.getElementById("name-error");
    const emailErrorElement = document.getElementById("email-error");

    // Result elements
    const resultUserNameElement = document.getElementById("result-user-name");
    const resultCategoryElement = document.getElementById("result-category");
    const resultDescriptionElement = document.getElementById("result-description");
    const learningTipsListElement = document.getElementById("learning-tips-list");

    // Score elements
    const scoreElements = {
        visual: {
            score: document.getElementById("visual-score"),
            bar: document.getElementById("visual-score-bar")
        },

        auditory: {
            score: document.getElementById("auditory-score"),
            bar: document.getElementById("auditory-score-bar")
        },

        kinesthetic: {
            score: document.getElementById("kinesthetic-score"),
            bar: document.getElementById("kinesthetic-score-bar")
        }
    };

    // Footer
    const currentYearElement = document.getElementById("quiz-current-year");


    /* -------------------------------------
       2. QUIZ CONFIGURATION
    ------------------------------------- */

    const categories = [
        "visual",
        "auditory",
        "kinesthetic"
    ];

    const categoryInformation = {

        visual: {
            name: "Visual",

            description:
                "Kamu cenderung terbantu oleh gambar, diagram, dan informasi visual ketika mempelajari sesuatu.",

            tips: [
                "Gunakan mind map untuk menghubungkan berbagai konsep.",
                "Buat diagram dan catatan menggunakan warna yang berbeda.",
                "Manfaatkan video pembelajaran dan ilustrasi untuk memahami materi.",
                "Susun informasi penting dalam bentuk tabel atau infografis."
            ]
        },

        auditory: {
            name: "Auditori",

            description:
                "Kamu cenderung terbantu oleh suara, diskusi, dan penjelasan verbal ketika mempelajari sesuatu.",

            tips: [
                "Dengarkan podcast edukasi atau rekaman materi pembelajaran.",
                "Berdiskusi dengan teman untuk memahami konsep yang sulit.",
                "Coba jelaskan kembali materi menggunakan suara keras.",
                "Gunakan metode tanya jawab untuk menguji pemahaman."
            ]
        },

        kinesthetic: {
            name: "Kinestetik",

            description:
                "Kamu cenderung terbantu oleh praktik, eksperimen, dan aktivitas langsung ketika mempelajari sesuatu.",

            tips: [
                "Kerjakan latihan soal untuk menerapkan materi yang dipelajari.",
                "Lakukan eksperimen atau simulasi sederhana.",
                "Coba praktik langsung daripada hanya membaca teori.",
                "Bagi sesi belajar menjadi aktivitas singkat yang melibatkan praktik."
            ]
        }

    };

    const totalQuestions = quizQuestions.length;

    let currentQuestionIndex = 0;

    let userAnswers = Array(totalQuestions).fill(null);

    let selectionCounter = 0;

    // Temporary user information.
    // This data is not sent to a server or stored in a database.

    let userInformation = null;


    /* -------------------------------------
       3. VALIDATE QUESTION DATA
    ------------------------------------- */

    function validateQuestionData() {

        if (!Array.isArray(quizQuestions) || totalQuestions !== 8) {

            console.error("Data kuis harus memiliki delapan pertanyaan.");

            return false;

        }

        for (const question of quizQuestions) {

            if (
                !question.question ||
                !Array.isArray(question.options) ||
                question.options.length !== 3
            ) {

                console.error("Struktur pertanyaan tidak valid.");

                return false;

            }

            const optionCategories = question.options.map(
                option => option.category
            );

            const hasAllCategories = categories.every(
                category => optionCategories.includes(category)
            );

            if (!hasAllCategories) {

                console.error("Kategori pilihan jawaban tidak lengkap.");

                return false;

            }

        }

        return true;

    }


    /* -------------------------------------
       4. SCREEN NAVIGATION
    ------------------------------------- */

    function showScreen(screenToShow) {

        const screens = [
            introScreen,
            questionScreen,
            formScreen,
            resultScreen
        ];

        screens.forEach(screen => {

            screen.hidden = screen !== screenToShow;

        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    /* -------------------------------------
       5. START QUIZ
    ------------------------------------- */

    function startQuiz() {

        currentQuestionIndex = 0;

        userAnswers = Array(totalQuestions).fill(null);

        selectionCounter = 0;

        userInformation = null;

        showScreen(questionScreen);

        renderQuestion();

    }


    /* -------------------------------------
       6. RENDER QUESTION
    ------------------------------------- */

    function renderQuestion() {

        const currentQuestion = quizQuestions[currentQuestionIndex];

        if (!currentQuestion) {

            console.error("Pertanyaan tidak ditemukan.");

            return;

        }

        currentQuestionElement.textContent = currentQuestionIndex + 1;

        totalQuestionsElement.textContent = totalQuestions;

        questionTextElement.textContent = currentQuestion.question;

        answerOptionsElement.innerHTML = "";

        currentQuestion.options.forEach(option => {

            const answerButton = document.createElement("button");

            answerButton.type = "button";

            answerButton.className = "answer-option";

            const indicator = document.createElement("span");

            indicator.className = "answer-option-indicator";

            const answerText = document.createElement("span");

            answerText.textContent = option.text;

            const savedAnswer = userAnswers[currentQuestionIndex];

            const isSelected = savedAnswer?.category === option.category;

            if (isSelected) {

                answerButton.classList.add("selected");

            }

            answerButton.setAttribute(
                "aria-pressed",
                String(isSelected)
            );

            answerButton.addEventListener("click", () => {

                selectAnswer(option.category);

            });

            answerButton.appendChild(indicator);

            answerButton.appendChild(answerText);

            answerOptionsElement.appendChild(answerButton);

        });

        updateProgress();

        updateNavigationButtons();

    }


    /* -------------------------------------
       7. SELECT ANSWER
    ------------------------------------- */

    function selectAnswer(selectedCategory) {

        if (!categories.includes(selectedCategory)) {

            console.error("Kategori jawaban tidak valid.");

            return;

        }

        selectionCounter++;

        userAnswers[currentQuestionIndex] = {

            category: selectedCategory,

            selectionOrder: selectionCounter

        };

        const answerButtons = answerOptionsElement.querySelectorAll(
            ".answer-option"
        );

        answerButtons.forEach((button, index) => {

            const option = quizQuestions[currentQuestionIndex].options[index];

            const isSelected = option.category === selectedCategory;

            button.classList.toggle("selected", isSelected);

            button.setAttribute(
                "aria-pressed",
                String(isSelected)
            );

        });

        updateProgress();

        updateNavigationButtons();

    }


    /* -------------------------------------
       8. UPDATE PROGRESS
    ------------------------------------- */

    function updateProgress() {

        const answeredQuestions = userAnswers.filter(
            answer => answer !== null
        ).length;

        const percentage = Math.round(
            (answeredQuestions / totalQuestions) * 100
        );

        progressPercentageElement.textContent = `${percentage}%`;

        progressFillElement.style.width = `${percentage}%`;

        progressBarElement.setAttribute(
            "aria-valuenow",
            answeredQuestions
        );

        progressBarElement.setAttribute(
            "aria-valuemax",
            totalQuestions
        );

    }


    /* -------------------------------------
       9. UPDATE NAVIGATION BUTTONS
    ------------------------------------- */

    function updateNavigationButtons() {

        const currentAnswer = userAnswers[currentQuestionIndex];

        previousQuestionButton.disabled = currentQuestionIndex === 0;

        nextQuestionButton.disabled = currentAnswer === null;

        nextQuestionButton.textContent =
            currentQuestionIndex === totalQuestions - 1
                ? "Selesai"
                : "Selanjutnya";

    }


    /* -------------------------------------
       10. PREVIOUS QUESTION
    ------------------------------------- */

    function goToPreviousQuestion() {

        if (currentQuestionIndex <= 0) {

            return;

        }

        currentQuestionIndex--;

        renderQuestion();

    }


    /* -------------------------------------
       11. NEXT QUESTION
    ------------------------------------- */

    function goToNextQuestion() {

        if (userAnswers[currentQuestionIndex] === null) {

            return;

        }

        if (currentQuestionIndex < totalQuestions - 1) {

            currentQuestionIndex++;

            renderQuestion();

            return;

        }

        /*
         * All questions have been answered.
         * Show the user information form.
         */

        const allQuestionsAnswered = userAnswers.every(
            answer => answer !== null
        );

        if (allQuestionsAnswered) {

            showScreen(formScreen);

        }

    }


    /* -------------------------------------
       12. CALCULATE CATEGORY SCORES
    ------------------------------------- */

    function calculateScores() {

        const scores = {

            visual: 0,

            auditory: 0,

            kinesthetic: 0

        };

        userAnswers.forEach(answer => {

            if (answer !== null) {

                scores[answer.category]++;

            }

        });

        return scores;

    }


    /* -------------------------------------
       13. DETERMINE PRIMARY CATEGORY
    ------------------------------------- */

    function calculateQuizResult() {

        const scores = calculateScores();

        const highestScore = Math.max(
            ...Object.values(scores)
        );

        const tiedCategories = categories.filter(
            category => scores[category] === highestScore
        );

        let primaryCategory;

        if (tiedCategories.length === 1) {

            primaryCategory = tiedCategories[0];

        } else {

            const latestSelection = userAnswers
                .filter(answer =>
                    answer !== null &&
                    tiedCategories.includes(answer.category)
                )
                .sort((a, b) =>
                    b.selectionOrder - a.selectionOrder
                )[0];

            primaryCategory = latestSelection.category;

        }

        return {

            scores,

            highestScore,

            tiedCategories,

            primaryCategory

        };

    }


    /* -------------------------------------
       14. VALIDATE USER INFORMATION
    ------------------------------------- */

    function validateUserInformation() {

        let isValid = true;

        const name = userNameInput.value.trim();

        const email = userEmailInput.value.trim();

        // Reset previous errors.

        nameErrorElement.textContent = "";

        emailErrorElement.textContent = "";

        userNameInput.removeAttribute("aria-invalid");

        userEmailInput.removeAttribute("aria-invalid");

        /*
         * Validate name.
         */

        if (name.length === 0) {

            nameErrorElement.textContent = "Nama wajib diisi.";

            userNameInput.setAttribute("aria-invalid", "true");

            isValid = false;

        }

        /*
         * Validate email.
         */

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (email.length === 0) {

            emailErrorElement.textContent = "Email wajib diisi.";

            userEmailInput.setAttribute("aria-invalid", "true");

            isValid = false;

        } else if (!emailPattern.test(email)) {

            emailErrorElement.textContent =
                "Masukkan alamat email dengan format yang valid.";

            userEmailInput.setAttribute("aria-invalid", "true");

            isValid = false;

        }

        return {

            isValid,

            name,

            email

        };

    }


    /* -------------------------------------
       15. HANDLE FORM SUBMISSION
    ------------------------------------- */

    function handleFormSubmission(event) {

        event.preventDefault();

        const validation = validateUserInformation();

        if (!validation.isValid) {

            if (userNameInput.getAttribute("aria-invalid") === "true") {

                userNameInput.focus();

            } else {

                userEmailInput.focus();

            }

            return;

        }

        /*
         * Store user information temporarily
         * in JavaScript memory.
         *
         * No API request.
         * No database.
         * No localStorage.
         */

        userInformation = {

            name: validation.name,

            email: validation.email

        };

        /*
         * Calculate quiz result.
         */

        const quizResult = calculateQuizResult();

        /*
         * Render result screen.
         */

        renderResult(quizResult);

        /*
         * Display result.
         */

        showScreen(resultScreen);

    }


    /* -------------------------------------
       16. RENDER QUIZ RESULT
    ------------------------------------- */

    function renderResult(quizResult) {

        const primaryCategory = quizResult.primaryCategory;

        const categoryData = categoryInformation[primaryCategory];

        /*
         * Display user name.
         */

        resultUserNameElement.textContent = userInformation.name;

        /*
         * Display primary category.
         */

        resultCategoryElement.textContent = categoryData.name;

        /*
         * Display category description.
         */

        resultDescriptionElement.textContent = categoryData.description;

        /*
         * Display category scores.
         */

        categories.forEach(category => {

            const score = quizResult.scores[category];

            const percentage = (score / totalQuestions) * 100;

            scoreElements[category].score.textContent = score;

            scoreElements[category].bar.style.width = `${percentage}%`;

        });

        /*
         * Display learning tips.
         */

        learningTipsListElement.innerHTML = "";

        categoryData.tips.forEach(tip => {

            const listItem = document.createElement("li");

            listItem.textContent = tip;

            learningTipsListElement.appendChild(listItem);

        });

    }


    /* -------------------------------------
       17. RESET FORM
    ------------------------------------- */

    function resetUserForm() {

        userInformationForm.reset();

        nameErrorElement.textContent = "";

        emailErrorElement.textContent = "";

        userNameInput.removeAttribute("aria-invalid");

        userEmailInput.removeAttribute("aria-invalid");

    }


    /* -------------------------------------
       18. RESET QUIZ
    ------------------------------------- */

    function resetQuiz() {

        currentQuestionIndex = 0;

        userAnswers = Array(totalQuestions).fill(null);

        selectionCounter = 0;

        userInformation = null;

        resetUserForm();

        /*
         * Reset progress display.
         */

        progressPercentageElement.textContent = "0%";

        progressFillElement.style.width = "0%";

        progressBarElement.setAttribute("aria-valuenow", "0");

        /*
         * Reset score display.
         */

        categories.forEach(category => {

            scoreElements[category].score.textContent = "0";

            scoreElements[category].bar.style.width = "0%";

        });

        /*
         * Return to introduction screen.
         */

        showScreen(introScreen);

    }


    /* -------------------------------------
       19. UPDATE FOOTER YEAR
    ------------------------------------- */

    function updateFooterYear() {

        if (currentYearElement) {

            currentYearElement.textContent = new Date().getFullYear();

        }

    }


    /* -------------------------------------
       20. EVENT LISTENERS
    ------------------------------------- */

    startQuizButton.addEventListener(
        "click",
        startQuiz
    );

    previousQuestionButton.addEventListener(
        "click",
        goToPreviousQuestion
    );

    nextQuestionButton.addEventListener(
        "click",
        goToNextQuestion
    );

    userInformationForm.addEventListener(
        "submit",
        handleFormSubmission
    );

    retakeQuizButton.addEventListener(
        "click",
        resetQuiz
    );


    /* -------------------------------------
       21. INITIALIZE APPLICATION
    ------------------------------------- */

    updateFooterYear();

    if (validateQuestionData()) {

        totalQuestionsElement.textContent = totalQuestions;

        showScreen(introScreen);

        console.log("BelajarPas Quiz berhasil diinisialisasi.");

    } else {

        startQuizButton.disabled = true;

        console.error("Quiz tidak dapat dijalankan.");

    }

});
