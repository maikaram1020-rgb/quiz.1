let studentName = "";
let studentClass = "";
let current = 0;
let score = 0;
let userAnswers = [];

let questions = [
{
q: "ما هو المعامل الذي يمثل AND (تحقق شرطين معًا)؟",
a: ["|", "||", "&", "&&"],
correct: 3
},
{
q: `ما نتيجة الكود التالي؟
for (let i = 0; i < 3; i++) {
   let num = 100;
}
console.log(num);`,
a: ["100", "يحدث خطأ"],
correct: 1
},
{
q: `ما ناتج الكود التالي؟
for (let i = 0; i < 4; i++) {
 console.log("0");
 if (i == 2) {
   console.log("1");
 }
}`,
a: ["00010", "00001", "00000", "0010"],
correct: 0
},
{
q: "ما هي الطريقة الصحيحة لكتابة i = i + 5 ؟",
a: ["i = 5", "i =+ 5", "i += 5", "i++"],
correct: 2
},
{
q: "ما هو التعريف الصحيح لدالة بدون معاملات؟",
a: [
"move function {}",
"move() function {}",
"function move() {}",
"function move {}"
],
correct: 2
},
{
q: `كيف تتغير قيمة i في الكود التالي؟
for (let i = 1; i <= 4; i++)`,
a: ["1→2→3", "0→1→2→3→4", "0→1→2→3", "1→2→3→4"],
correct: 3
},
{
q: `ما ناتج الكود التالي؟
let numList = [5, 6, 7];
for (let i = 0; i < numList.length; i++) {
 console.log(numList[i]);
}`,
a: ["5 6 7", "5", "7 6 5", "numList[i]"],
correct: 0
},
{
q: `ما ناتج الكود التالي؟
let A = 500;
let B = 0;
if (A >= 1) {
 B = B + 100;
 console.log(B);
}`,
a: ["100", "500", "Nothing", "B"],
correct: 0
},
{
q: `ما ناتج الكود التالي؟
let weather = "sunny";
let group = "B group";

if (weather == "sunny") {
 if (group == "A group") {
   console.log("Destination is the park");
 } else {
   console.log("Destination is the amusement park");
 }
} else {
 console.log("Destination is the aquarium");
}`,
a: [
"Destination is the park",
"Destination is the amusement park",
"Nothing",
"Destination is the aquarium"
],
correct: 1
},
{
q: "ما هو الشكل الصحيح لاستدعاء الدالة calc3 بالقيم 3 و 5 و 10؟",
a: [
"console.log(return calc3(3,5,10))",
"console.log(function calc3(3,5,10))",
"calc3(3,5,10)",
"console.log(calc3(3,5,10))"
],
correct: 3
}
];

function startQuiz() {
    studentName = document.getElementById("name").value;
    studentClass = document.getElementById("class").value;

    document.getElementById("startPage").classList.add("hidden");
    document.getElementById("quizPage").classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    let q = questions[current];
    document.getElementById("questionTitle").innerText = q.q;

    let answersDiv = document.getElementById("answers");
    answersDiv.innerHTML = "";

    q.a.forEach((ans, index) => {
        let btn = document.createElement("div");
        btn.innerText = ans;
        btn.classList.add("answer");

        // 👇 اختيار الإجابة + تظليلها
        btn.onclick = () => {
            selectAnswer(index);

            document.querySelectorAll(".answer").forEach(el => {
                el.classList.remove("selected");
            });

            btn.classList.add("selected");
        };

        answersDiv.appendChild(btn);
    });
}

function selectAnswer(index) {
    userAnswers[current] = index;
}

function nextQuestion() {
    if (userAnswers[current] == questions[current].correct) {
        score++;
    }

    current++;

    if (current < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quizPage").classList.add("hidden");
    document.getElementById("resultPage").classList.remove("hidden");

    document.getElementById("finalResult").innerText =
        studentName + " - درجتك: " + score + "/" + questions.length;

    let review = document.getElementById("review");
    review.innerHTML = "";

    questions.forEach((q, i) => {
        let div = document.createElement("div");
        let correct = q.correct;
        let user = userAnswers[i];

        div.innerHTML = `
        <p>${q.q}</p>
        <p class="${user === correct ? "correct" : "wrong"}">
        إجابتك: ${q.a[user] || "لم تجب"}
        </p>
        <p>الإجابة الصحيحة: ${q.a[correct]}</p>
        `;

        review.appendChild(div);
    });
}