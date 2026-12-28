const quiz = [
  {
    question: "Which HTML tag is used to create a hyperlink?",
    option: ["<link>", "<a>", "<href>", "<url>"],
    correct: 0,
  },
  {
    question:
      "Which CSS property is used to make a website responsive to different screen sizes?",
    option: [" Animation", " Transform", " Media Queries", "Position"],
    correct: 2,
  },
  {
    question:
      "JavaScript: Which method is used to add a new element at the end of an array?",
    option: [" pop()", "shift()", "unshift()", " push()"],
    correct: 3,
  },
  {
    question: "What is the output of the following code?",
    option: [" - 4", "22", "NaN", "Undefined"],
    correct: 1,
  },
  {
    question: "Which hook is used to handle side effects in React?",
    option: [" useState()", "useRef()", "useEffect()", "useMemo()"],
    correct: 2,
  },
];

// 2 step
const answerElm = document.querySelectorAll(".answer");
const [questionElm, ...optionElms] = document.querySelectorAll(
  "#question,.option_1,.option_2,.option_3,.option_4",
);
const submitbtn = document.querySelector("#submit");
const quizContainer = document.querySelector(".quiz");

// step 3
let currentquiz = 0;
let score = 0;

function loadquiz() {
  const { question, option } = quiz[currentquiz];
  questionElm.innerText = `${currentquiz + 1} : ${question}`;
  option.forEach((currentoption, index) => {
    optionElms[index].innerText = currentoption;
  });
}
loadquiz();

// step 4
submitbtn.addEventListener("click", () => {
  const selectedoptionindex = getoptionindex();
  if (selectedoptionindex === quiz[currentquiz].correct) {
    score += 1;
  }
  currentquiz++;
  if (currentquiz < quiz.length) {
    deselectedanswer();
    loadquiz();
  } else {
    quizContainer.innerHTML = `<div class="result">
     <h2>
     Your Score : ${score}/${quiz.length} Correct Answers 
     </h2>
     <p> Congraculation on completing the quiz 💥</p>
    </div>
              `;
  }
});

// step 5

const getoptionindex = () => {
  //   let ans_index;
  //   answerElm.forEach((curoption, index) => {
  //     if (curoption.checked) {
  //       ans_index = index;
  //     }
  //   });
  //   return ans_index;
  let answerElement = Array.from(answerElm);
  return answerElement.findIndex((curElem) => curElem.checked);
};

const deselectedanswer = () => {
  answerElm.forEach((curElm) => (curElm.checked = false));
};
