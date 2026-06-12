var questions = [
  {
    question: "日本で最も長い川はどれでしょう？",
    choices: ["信濃川", "利根川", "天竜川", "吉野川"],
    answer: 0,
    explanation: "信濃川は全長約367kmで、日本最長の川です。長野県と新潟県を流れます。"
  },
  {
    question: "「吾輩は猫である」を書いた明治時代の作家は誰でしょう？",
    choices: ["芥川龍之介", "太宰治", "夏目漱石", "川端康成"],
    answer: 2,
    explanation: "夏目漱石が1905年に発表した作品です。猫の視点で人間社会を描いた小説です。"
  },
  {
    question: "太陽系で最も大きな惑星はどれでしょう？",
    choices: ["土星", "天王星", "海王星", "木星"],
    answer: 3,
    explanation: "木星は太陽系最大の惑星で、直径は地球の約11倍にもなります。"
  },
  {
    question: "「モナ・リザ」を描いたルネサンス期の芸術家は誰でしょう？",
    choices: ["ミケランジェロ", "レオナルド・ダ・ヴィンチ", "ラファエロ", "ボッティチェリ"],
    answer: 1,
    explanation: "レオナルド・ダ・ヴィンチが16世紀初頭に描いた作品で、現在はパリのルーヴル美術館に所蔵されています。"
  },
  {
    question: "世界で最も面積が大きい国はどこでしょう？",
    choices: ["カナダ", "中国", "アメリカ", "ロシア"],
    answer: 3,
    explanation: "ロシアの面積は約1,710万km²で、日本の約45倍にあたります。世界最大の国です。"
  },
  {
    question: "日本の国鳥はどれでしょう？",
    choices: ["鶴", "キジ", "鷲", "カモ"],
    answer: 1,
    explanation: "キジは1947年に日本の国鳥に制定されました。日本の自然を象徴する鳥として親しまれています。"
  },
  {
    question: "水は標準大気圧のもとで何℃で沸騰するでしょう？",
    choices: ["80℃", "90℃", "100℃", "120℃"],
    answer: 2,
    explanation: "水は1気圧（標準大気圧）のもとで100℃で沸騰します。標高が高い場所では気圧が低くなり、沸点も下がります。"
  },
  {
    question: "富士山の標高は何メートルでしょう？",
    choices: ["3,067m", "3,776m", "4,121m", "3,500m"],
    answer: 1,
    explanation: "富士山の標高は3,776mで日本最高峰の山です。静岡県と山梨県にまたがっています。"
  },
  {
    question: "オリンピックのシンボルマークにある輪の数はいくつでしょう？",
    choices: ["4つ", "5つ", "6つ", "7つ"],
    answer: 1,
    explanation: "5つの輪は世界の5大陸（ヨーロッパ・アジア・アフリカ・アメリカ・オセアニア）を表しています。"
  },
  {
    question: "ベートーヴェンの「第九」は交響曲第何番でしょう？",
    choices: ["第3番", "第5番", "第7番", "第9番"],
    answer: 3,
    explanation: "交響曲第9番は「歓喜の歌」で知られ、第四楽章の合唱が有名です。ベートーヴェンが聴力を失った後に作曲しました。"
  }
];

var currentIndex = 0;
var score = 0;
var answered = false;

var startScreen = document.getElementById("start-screen");
var quizScreen = document.getElementById("quiz-screen");
var resultScreen = document.getElementById("result-screen");

var progressBar = document.getElementById("progress-bar");
var questionCount = document.getElementById("question-count");
var questionText = document.getElementById("question-text");
var choicesContainer = document.getElementById("choices");
var feedback = document.getElementById("feedback");
var feedbackIcon = document.getElementById("feedback-icon");
var feedbackText = document.getElementById("feedback-text");
var explanationText = document.getElementById("explanation-text");
var nextBtn = document.getElementById("next-btn");

var scoreText = document.getElementById("score-text");
var scoreMessage = document.getElementById("score-message");

document.getElementById("start-btn").addEventListener("click", function () {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
});

document.getElementById("retry-btn").addEventListener("click", function () {
  currentIndex = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
});

nextBtn.addEventListener("click", function () {
  currentIndex++;
  if (currentIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showQuestion() {
  answered = false;
  var q = questions[currentIndex];

  var progress = ((currentIndex) / questions.length) * 100;
  progressBar.style.width = progress + "%";

  questionCount.textContent = "問題 " + (currentIndex + 1) + " / " + questions.length;
  questionText.textContent = q.question;

  choicesContainer.innerHTML = "";
  for (var i = 0; i < q.choices.length; i++) {
    var btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = q.choices[i];
    btn.dataset.index = i;
    btn.addEventListener("click", onChoiceClick);
    choicesContainer.appendChild(btn);
  }

  feedback.className = "feedback hidden";
  feedbackIcon.textContent = "";
  feedbackText.textContent = "";
  explanationText.textContent = "";
}

function onChoiceClick(event) {
  if (answered) return;
  answered = true;

  var selected = parseInt(event.currentTarget.dataset.index);
  var correct = questions[currentIndex].answer;
  var isCorrect = selected === correct;

  if (isCorrect) score++;

  var buttons = choicesContainer.querySelectorAll(".choice-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
    if (parseInt(buttons[i].dataset.index) === correct) {
      buttons[i].classList.add(isCorrect ? "correct" : "reveal");
    }
  }

  if (!isCorrect) {
    event.currentTarget.classList.add("incorrect");
  }

  if (isCorrect) {
    feedback.className = "feedback correct-feedback";
    feedbackIcon.textContent = "⭕";
    feedbackText.textContent = "正解！";
  } else {
    feedback.className = "feedback incorrect-feedback";
    feedbackIcon.textContent = "❌";
    feedbackText.textContent = "不正解…";
  }

  explanationText.textContent = questions[currentIndex].explanation;

  var isLast = currentIndex === questions.length - 1;
  nextBtn.textContent = isLast ? "結果を見る" : "次の問題へ";
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  progressBar.style.width = "100%";

  scoreText.textContent = questions.length + "問中 " + score + "問正解";

  if (score === questions.length) {
    scoreMessage.textContent = "満点です！素晴らしい知識をお持ちですね！";
  } else if (score >= 7) {
    scoreMessage.textContent = "よくできました！あと少しで満点でしたね。";
  } else if (score >= 4) {
    scoreMessage.textContent = "なかなか良い結果です！もう一息！";
  } else {
    scoreMessage.textContent = "惜しかった！もう一度挑戦してみましょう。";
  }
}
