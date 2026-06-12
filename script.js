const quiz = [
    {q:'What does HTML stand for?', o:['Hyper Text Markup Language','Home Tool Markup Language','Hyperlinks Text Mark Language','Hyper Tool Multi Language'], a:0},
    {q:'Which language styles web pages?', o:['Python','CSS','Java','C++'], a:1},
    {q:'Which keyword declares a variable?', o:['var','int','string','define'], a:0},
    {q:'Which method selects an element by ID?', o:['querySelector','getElementById','find','select'], a:1},
    {q:'Who developed JavaScript?', o:['Google','Microsoft','Netscape','Apple'], a:2}
];

let current = 0, score = 0;
const question = document.getElementById('question');
const options = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const result = document.getElementById('result');

function loadQuestion() {
    const q = quiz[current];
    question.textContent = q.q;
    options.innerHTML = '';
    q.o.forEach((opt, index) => {
        options.innerHTML += `<label class="option">
            <input type="radio" name="answer" value="${index}"> ${opt}
        </label>`;
    });
}

nextBtn.onclick = () => {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) {
        alert('Please select an answer.');
        return;
    }

    if (parseInt(selected.value) === quiz[current].a) score++;

    current++;

    if (current < quiz.length) {
        loadQuestion();
    } else {
        question.textContent = '';
        options.innerHTML = '';
        nextBtn.style.display = 'none';
        result.innerHTML = `Your Score: ${score}/${quiz.length}
        <br><button onclick="location.reload()">Restart</button>`;
    }
};

loadQuestion();