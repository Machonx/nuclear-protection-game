const scenes = [
    {
        id: 1,
        image: '核电站周边场景图.png',
        question: '进入核电站管控区，核心防护装备是？',
        correctAnswer: '铅衣',
        explanation: '铅的高密度结构能有效阻挡γ、X射线等电离辐射，普通衣服/口罩无法防护核辐射；辐射剂量计可实时监测辐射剂量，是工作人员必备装备。'
    },
    {
        id: 2,
        image: '医院核医学科场景图.png',
        question: '操作放射性药物时，需穿戴？',
        correctAnswer: '铅围裙',
        explanation: '核医学科放射性药物会释放电离辐射，铅围裙可保护甲状腺、性腺等关键器官，普通围裙无辐射防护作用。'
    },
    {
        id: 3,
        image: '核实验室场景图.png',
        question: '处理放射性样品时，需佩戴？',
        correctAnswer: '铅手套',
        explanation: '放射性样品会释放α/β射线，铅手套可隔绝射线接触皮肤，辐射检测仪可提前判断辐射强度。'
    }
];

let currentSceneIndex = 0;
let answered = false;

const sceneImage = document.getElementById('sceneImage');
const questionText = document.getElementById('questionText');
const progressText = document.getElementById('progressText');
const optionButtons = document.querySelectorAll('.option-btn');
const resultModal = document.getElementById('resultModal');
const resultTitle = document.getElementById('resultTitle');
const resultText = document.getElementById('resultText');
const nextBtn = document.getElementById('nextBtn');
const victoryModal = document.getElementById('victoryModal');
const restartBtn = document.getElementById('restartBtn');
const resetBtn = document.getElementById('resetBtn');

function loadScene(index) {
    const scene = scenes[index];
    sceneImage.src = scene.image;
    questionText.textContent = scene.question;
    progressText.textContent = `关卡：${index + 1}/${scenes.length}`;
    answered = false;

    optionButtons.forEach(btn => {
        btn.classList.remove('correct', 'wrong');
        btn.disabled = false;
    });
}

function checkAnswer(selectedOption) {
    if (answered) return;
    answered = true;

    const currentScene = scenes[currentSceneIndex];
    const isCorrect = selectedOption === currentScene.correctAnswer;

    optionButtons.forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.option === currentScene.correctAnswer) {
            btn.classList.add('correct');
        } else if (btn.dataset.option === selectedOption && !isCorrect) {
            btn.classList.add('wrong');
        }
    });

    setTimeout(() => {
        showResult(isCorrect, currentScene);
    }, 500);
}

function showResult(isCorrect, scene) {
    resultModal.classList.add('show');
    resultModal.querySelector('.modal-content').classList.remove('success', 'error');

    if (isCorrect) {
        resultModal.querySelector('.modal-content').classList.add('success');
        resultTitle.textContent = '✓ 回答正确！';
        resultText.textContent = scene.explanation;
        if (currentSceneIndex === scenes.length - 1) {
            nextBtn.textContent = '完成';
        } else {
            nextBtn.textContent = '下一关';
        }
    } else {
        resultModal.querySelector('.modal-content').classList.add('error');
        resultTitle.textContent = '✗ 回答错误';
        resultText.textContent = `正确答案是：${scene.correctAnswer}\n\n${scene.explanation}`;
        nextBtn.textContent = '重新作答';
    }
}

function handleResultClick() {
    resultModal.classList.remove('show');
    const currentScene = scenes[currentSceneIndex];
    const isCorrect = resultModal.querySelector('.modal-content').classList.contains('success');

    if (isCorrect) {
        if (currentSceneIndex < scenes.length - 1) {
            currentSceneIndex++;
            loadScene(currentSceneIndex);
        } else {
            victoryModal.classList.add('show');
        }
    } else {
        loadScene(currentSceneIndex);
    }
}

function resetGame() {
    currentSceneIndex = 0;
    victoryModal.classList.remove('show');
    resultModal.classList.remove('show');
    loadScene(0);
}

optionButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        checkAnswer(btn.dataset.option);
    });
});

nextBtn.addEventListener('click', handleResultClick);
restartBtn.addEventListener('click', resetGame);
resetBtn.addEventListener('click', resetGame);

loadScene(0);