// ======================================
// MOCK TEST QUESTIONS
// ======================================

const questions = [

    {
        question: "Which keyword is used to inherit a class in Java?",

        options: [
            "implements",
            "extends",
            "inherits",
            "super"
        ],

        answer: 1
    },

    {
        question: "Which of these is not an OOP concept?",

        options: [
            "Encapsulation",
            "Inheritance",
            "Compilation",
            "Polymorphism"
        ],

        answer: 2
    },

    {
        question: "Which method is the entry point of a Java program?",

        options: [
            "start()",
            "run()",
            "main()",
            "execute()"
        ],

        answer: 2
    },

    {
        question: "Which collection does not allow duplicate elements?",

        options: [
            "List",
            "Set",
            "ArrayList",
            "LinkedList"
        ],

        answer: 1
    },

    {
        question: "Which keyword is used to create an object in Java?",

        options: [
            "class",
            "object",
            "new",
            "create"
        ],

        answer: 2
    },

    {
        question: "Which SQL command is used to retrieve data?",

        options: [
            "INSERT",
            "UPDATE",
            "SELECT",
            "DELETE"
        ],

        answer: 2
    },

    {
        question: "Which HTML tag is used to create a hyperlink?",

        options: [
            "<link>",
            "<a>",
            "<href>",
            "<url>"
        ],

        answer: 1
    },

    {
        question: "Which language is primarily used to style web pages?",

        options: [
            "Java",
            "Python",
            "CSS",
            "SQL"
        ],

        answer: 2
    },

    {
        question: "Which Spring Boot annotation marks the main application class?",

        options: [
            "@Controller",
            "@Service",
            "@SpringBootApplication",
            "@Repository"
        ],

        answer: 2
    },

    {
        question: "Which data structure follows FIFO order?",

        options: [
            "Stack",
            "Queue",
            "Tree",
            "Graph"
        ],

        answer: 1
    }

];


// ======================================
// VARIABLES
// ======================================

let currentQuestion = 0;

let score = 0;

let selectedAnswers =
    new Array(questions.length).fill(null);

let timeLeft = 600;

let timerInterval;


// ======================================
// ELEMENTS
// ======================================

const testSelection =
    document.getElementById("testSelection");

const questionSection =
    document.getElementById("questionSection");

const resultSection =
    document.getElementById("resultSection");

const questionText =
    document.getElementById("questionText");

const questionNumber =
    document.getElementById("questionNumber");

const questionTitle =
    document.getElementById("questionTitle");

const optionsContainer =
    document.getElementById("optionsContainer");

const progressBar =
    document.getElementById("progressBar");

const timer =
    document.getElementById("timer");

const previousBtn =
    document.getElementById("previousBtn");

const nextBtn =
    document.getElementById("nextBtn");

const testTopic =
    document.getElementById("testTopic");


// ======================================
// START TEST
// ======================================

const startButtons =
    document.querySelectorAll(".start-btn");

startButtons.forEach(button => {

    button.addEventListener("click", function () {

        const topic =
            this.dataset.topic;

        startTest(topic);

    });

});


function startTest(topic) {

    testSelection.classList.add("hidden");

    resultSection.classList.add("hidden");

    questionSection.classList.remove("hidden");

    testTopic.innerText =
        topic.toUpperCase();

    currentQuestion = 0;

    score = 0;

    selectedAnswers =
        new Array(questions.length).fill(null);

    timeLeft = 600;

    startTimer();

    showQuestion();

}


// ======================================
// SHOW QUESTION
// ======================================

function showQuestion() {

    const question =
        questions[currentQuestion];

    questionNumber.innerText =
        currentQuestion + 1;

    questionTitle.innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.innerText =
        question.question;

    optionsContainer.innerHTML = "";


    question.options.forEach((option, index) => {

        const optionDiv =
            document.createElement("div");

        optionDiv.className = "option";

        optionDiv.innerText =
            option;


        if (selectedAnswers[currentQuestion] === index) {

            optionDiv.classList.add("selected");

        }


        optionDiv.addEventListener("click", function () {

            selectedAnswers[currentQuestion] =
                index;

            document
                .querySelectorAll(".option")
                .forEach(item =>
                    item.classList.remove("selected")
                );

            this.classList.add("selected");

        });


        optionsContainer.appendChild(optionDiv);

    });


    const progress =
        ((currentQuestion + 1) /
            questions.length) * 100;

    progressBar.style.width =
        progress + "%";


    previousBtn.disabled =
        currentQuestion === 0;


    if (currentQuestion === questions.length - 1) {

        nextBtn.innerText =
            "Submit Test ✓";

    } else {

        nextBtn.innerText =
            "Next →";

    }

}


// ======================================
// NEXT
// ======================================

nextBtn.addEventListener("click", function () {

    if (selectedAnswers[currentQuestion] === null) {

        alert("Please select an answer first.");

        return;

    }


    if (currentQuestion <
        questions.length - 1) {

        currentQuestion++;

        showQuestion();

    } else {

        finishTest();

    }

});


// ======================================
// PREVIOUS
// ======================================

previousBtn.addEventListener("click", function () {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();

    }

});


// ======================================
// FINISH TEST
// ======================================

function finishTest() {

    clearInterval(timerInterval);

    score = 0;


    questions.forEach((question, index) => {

        if (
            selectedAnswers[index] ===
            question.answer
        ) {

            score++;

        }

    });


    const percentage =
        Math.round(
            (score / questions.length) * 100
        );


    questionSection.classList.add("hidden");

    resultSection.classList.remove("hidden");


    document.getElementById("finalScore")
        .innerText =
        percentage + "%";


    document.getElementById("correctAnswers")
        .innerText =
        score;


    document.getElementById("wrongAnswers")
        .innerText =
        questions.length - score;

}


// ======================================
// TIMER
// ======================================

function startTimer() {

    clearInterval(timerInterval);

    updateTimer();


    timerInterval =
        setInterval(() => {

            timeLeft--;

            updateTimer();


            if (timeLeft <= 0) {

                clearInterval(timerInterval);

                finishTest();

            }

        }, 1000);

}


function updateTimer() {

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;


    timer.innerText =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

}


// ======================================
// RETRY
// ======================================

document.getElementById("retryBtn")
    .addEventListener("click", function () {

        resultSection.classList.add("hidden");

        testSelection.classList.remove("hidden");

    });


// ======================================
// DASHBOARD
// ======================================

document.getElementById("dashboardBtn")
    .addEventListener("click", function () {

        window.location.href =
            "dashboard.html";

    });


// ======================================
// LOAD USER
// ======================================

const savedUser =
    localStorage.getItem("user");


if (savedUser) {

    const user =
        JSON.parse(savedUser);


    if (user.name) {

        document.getElementById("userName")
            .innerText =
            user.name;


        document.getElementById("profileCircle")
            .innerText =
            user.name.charAt(0).toUpperCase();

    }


    if (user.email) {

        document.getElementById("userEmail")
            .innerText =
            user.email;

    }

}

// ================================
// HEADER PROFILE MENU + MODAL (mock-test)
// ================================

const headerProfileWrap = document.querySelector('.profile-wrap');
const headerProfileBtn = document.querySelector('.profile');
const headerProfileMenuItems = document.querySelectorAll('.profile-menu-item');

function openProfileModal() {
    // build modal if not present
    if (!document.querySelector('.profile-modal')) {
        const modal = document.createElement('div');
        modal.className = 'profile-modal open';
        modal.innerHTML = `
            <div class="profile-modal-backdrop" data-close></div>
            <div class="profile-modal-card">
                <div class="card-header">
                    <div>
                        <h2>Profile & Account</h2>
                        <p class="card-note">Update your details</p>
                    </div>
                    <button class="icon-close" data-close>✕</button>
                </div>
                <form class="profile-form">
                    <label>Full name<input type="text" id="modalName" value="${document.getElementById('userName') ? document.getElementById('userName').innerText : ''}"></label>
                    <label>Email<input type="email" id="modalEmail" value="${document.getElementById('userEmail') ? document.getElementById('userEmail').innerText : ''}"></label>
                    <div class="form-actions">
                        <button type="button" class="secondary-btn" data-close>Cancel</button>
                        <button type="button" class="primary-btn" id="saveProfile">Save changes</button>
                    </div>
                </form>
            </div>
        `;
        document.body.appendChild(modal);

        // attach close handlers
        modal.querySelectorAll('[data-close]').forEach(btn => {
            btn.addEventListener('click', () => modal.remove());
        });

        modal.querySelector('#saveProfile').addEventListener('click', function () {
            const name = document.getElementById('modalName').value.trim();
            const email = document.getElementById('modalEmail').value.trim();

            const userObj = { name: name || 'User', email: email || '' };
            localStorage.setItem('user', JSON.stringify(userObj));

            const userNameEl = document.getElementById('userName');
            const userEmailEl = document.getElementById('userEmail');
            const profileCircleEl = document.getElementById('profileCircle');

            if (userNameEl) userNameEl.innerText = userObj.name;
            if (userEmailEl) userEmailEl.innerText = userObj.email;
            if (profileCircleEl) profileCircleEl.innerText = userObj.name.charAt(0).toUpperCase();

            // also update any sidebar or other placeholders if present (guarded)
            const sidebarName = document.getElementById('sidebarUserName');
            const sidebarEmail = document.getElementById('sidebarUserEmail');
            if (sidebarName) sidebarName.innerText = userObj.name;
            if (sidebarEmail) sidebarEmail.innerText = userObj.email;

            modal.remove();
        });
    }
}

// toggle menu on header profile click
if (headerProfileBtn && headerProfileWrap) {
    headerProfileBtn.addEventListener('click', function () {
        headerProfileWrap.classList.toggle('open');
    });

    headerProfileBtn.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            headerProfileWrap.classList.toggle('open');
        }
    });
}

// wire menu items
if (headerProfileMenuItems.length) {
    headerProfileMenuItems.forEach(function (item) {
        item.addEventListener('click', function () {
            const action = item.dataset.action || item.getAttribute('data-action') || '';
            if (action === 'update') {
                openProfileModal();
                if (headerProfileWrap) headerProfileWrap.classList.remove('open');
            } else if (action === 'change') {
                localStorage.removeItem('user');
                // update UI to defaults
                const userNameEl = document.getElementById('userName');
                const userEmailEl = document.getElementById('userEmail');
                const profileCircleEl = document.getElementById('profileCircle');
                if (userNameEl) userNameEl.innerText = 'Guest User';
                if (userEmailEl) userEmailEl.innerText = '';
                if (profileCircleEl) profileCircleEl.innerText = 'G';
                alert('Signed out. Please sign in with another account.');
                if (headerProfileWrap) headerProfileWrap.classList.remove('open');
            }
        });
    });
}

// populate header profile from stored user
const storedUser = localStorage.getItem('user');
if (storedUser) {
    try {
        const u = JSON.parse(storedUser);
        if (u.name && document.getElementById('userName')) document.getElementById('userName').innerText = u.name;
        if (u.email && document.getElementById('userEmail')) document.getElementById('userEmail').innerText = u.email;
        if (u.name && document.getElementById('profileCircle')) document.getElementById('profileCircle').innerText = u.name.charAt(0).toUpperCase();
    } catch (e) {}
}