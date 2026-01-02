// Quiz Redux DevTools - Theory & Practice (10 questions each)
// Based on the provided presentation content.

const BANK = {
    theory: [
    {
        q: "Quel est le rôle principal de Redux DevTools dans une application Redux ?",
        a: [
            "Optimiser automatiquement les performances du store Redux",
            "Observer et manipuler les actions et l’état global de Redux",
            "Créer dynamiquement des reducers",
            "Synchroniser Redux avec React DevTools"
        ],
        correct: 1
    },
    {
        q: "Quelle affirmation décrit le mieux la notion de « time-travel debugging » ?",
        a: [
            "La possibilité de rejouer les appels API",
            "La navigation entre les états précédents du store Redux",
            "L’exécution parallèle des reducers",
            "Le suivi du cycle de vie des composants React"
        ],
        correct: 1
    },
    {
        q: "Dans Redux DevTools, le volet « Action » affiche principalement :",
        a: [
            "Le state global avant chaque action",
            "Le type de l’action et ses données associées",
            "Les erreurs JavaScript de l’application",
            "Les reducers déclenchés automatiquement"
        ],
        correct: 1
    },
    {
        q: "Quelle est la différence principale entre le mode « Tree » et « Raw » du State ?",
        a: [
            "Tree est plus rapide que Raw",
            "Tree affiche une structure hiérarchique alors que Raw affiche du JSON brut",
            "Raw affiche uniquement les changements récents",
            "Tree permet de modifier le state directement"
        ],
        correct: 1
    },
    {
        q: "Quel volet permet d’identifier précisément ce qui a changé après une action ?",
        a: [
            "State",
            "Diff",
            "Log Monitor",
            "Dispatch"
        ],
        correct: 1
    },
    {
        q: "Redux Thunk est qualifié de middleware car il :",
        a: [
            "Modifie directement le state",
            "Intercepte les actions avant qu’elles n’atteignent le reducer",
            "Remplace le reducer principal",
            "Transforme le store en composant React"
        ],
        correct: 1
    },
    {
        q: "Pourquoi Redux ne permet-il pas nativement les actions asynchrones ?",
        a: [
            "Pour améliorer la sécurité",
            "Pour garantir que les reducers restent des fonctions pures",
            "Parce que JavaScript ne supporte pas l’asynchrone",
            "Pour forcer l’utilisation de Redux Saga"
        ],
        correct: 1
    },
    {
        q: "Quel est l’avantage principal de visualiser les actions Redux ?",
        a: [
            "Réduire la taille du bundle",
            "Comprendre l’évolution du state étape par étape",
            "Empêcher les bugs réseau",
            "Accélérer le rendu React"
        ],
        correct: 1
    },
    {
        q: "Dans un flux Redux standard, quelle étape vient juste après le dispatch d’une action ?",
        a: [
            "Le reducer calcule le nouvel état",
            "Le composant React se re-render immédiatement",
            "Le middleware modifie le state",
            "Le store est recréé"
        ],
        correct: 0
    },
    {
        q: "Pourquoi Redux DevTools est particulièrement utile en phase de debug ?",
        a: [
            "Il empêche les erreurs à l’exécution",
            "Il permet d’analyser précisément l’impact de chaque action",
            "Il remplace les tests unitaires",
            "Il optimise automatiquement le code Redux"
        ],
        correct: 1
    }
],


    practice: [
        {
            q: "Tu déclenches une action async via Redux Thunk. Que reçoit réellement le store ?",
            a: [
                "Un objet action classique",
                "Une fonction qui recevra dispatch et getState",
                "Une promesse JavaScript",
                "Le résultat final de l’API"
            ],
            correct: 1
        },
        {
            q: "Dans Redux DevTools, tu veux tester un reducer sans modifier l’UI. Que fais-tu ?",
            a: [
                "Modifier directement le state dans le composant",
                "Utiliser le bouton Dispatch pour envoyer une action manuelle",
                "Redémarrer l’application",
                "Changer le reducer"
            ],
            correct: 1
        },
        {
            q: "Tu observes que le state change mais l’UI ne se met pas à jour. Quel outil t’aide le plus ?",
            a: [
                "Volet Diff",
                "Volet State",
                "Redux DevTools pour vérifier l’état réel",
                "Network"
            ],
            correct: 2
        },
        {
            q: "Lors d’un appel API, pourquoi utilise-t-on souvent trois actions (REQUEST, SUCCESS, FAILURE) ?",
            a: [
                "Pour respecter une convention React",
                "Pour gérer chargement, succès et erreur séparément",
                "Pour réduire le nombre de reducers",
                "Pour améliorer les performances"
            ],
            correct: 1
        },
        {
            q: "Tu veux vérifier si une action est bien envoyée mais ne modifie pas le state. Où regardes-tu ?",
            a: [
                "Log Monitor",
                "Volet Action",
                "Volet Diff",
                "Sources"
            ],
            correct: 1
        },
        {
            q: "Quel symptôme indique le plus souvent un reducer mal écrit ?",
            a: [
                "Le state devient undefined",
                "L’application ne compile pas",
                "Les composants React disparaissent",
                "Le navigateur se ferme"
            ],
            correct: 0
        },
        {
            q: "Tu cliques sur une action dans Redux DevTools et le state revient en arrière. Quelle fonctionnalité utilises-tu ?",
            a: [
                "Dispatch",
                "Time travel",
                "Diff",
                "Middleware override"
            ],
            correct: 1
        },
        {
            q: "Pourquoi utiliser useSelector au lieu d’accéder directement au store ?",
            a: [
                "Pour modifier le state",
                "Pour s’abonner automatiquement aux changements nécessaires",
                "Pour éviter Redux",
                "Pour déclencher des actions"
            ],
            correct: 1
        },
        {
            q: "Tu veux vérifier si une action async est bien terminée. Quel indicateur observes-tu ?",
            a: [
                "Le type d’action SUCCESS",
                "La disparition du reducer",
                "Le rechargement de la page",
                "La suppression du middleware"
            ],
            correct: 0
        },
        {
            q: "Dans Redux DevTools, pourquoi éviter de modifier directement le state affiché ?",
            a: [
                "Cela peut casser la logique Redux",
                "Cela n’a aucun effet",
                "Cela supprime le store",
                "Cela empêche les actions futures"
            ],
            correct: 0
        }
    ]
};

// ---------- App State ----------
let mode = null;            // "theory" | "practice"
let questions = [];
let index = 0;
let score = 0;
let selected = null;

// ---------- DOM ----------
const modePill = document.getElementById("modePill");

const screenStart = document.getElementById("screenStart");
const screenQuiz = document.getElementById("screenQuiz");
const screenResult = document.getElementById("screenResult");

const btnTheory = document.getElementById("btnTheory");
const btnPractice = document.getElementById("btnPractice");

const qCounter = document.getElementById("qCounter");
const qCategory = document.getElementById("qCategory");
const barFill = document.getElementById("barFill");

const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("options");

const btnNext = document.getElementById("btnNext");
const btnBackToMenu = document.getElementById("btnBackToMenu");

const scoreValue = document.getElementById("scoreValue");
const btnRestartTheory = document.getElementById("btnRestartTheory");
const btnRestartPractice = document.getElementById("btnRestartPractice");
const btnGoMenu = document.getElementById("btnGoMenu");

// ---------- Helpers ----------
function show(el) {
    el.classList.remove("hidden");
}
function hide(el) {
    el.classList.add("hidden");
}

function setModePill() {
    const label = mode === "theory" ? "Théorie" : mode === "practice" ? "Pratique" : "—";
    modePill.textContent = `Mode: ${label}`;
}

function shuffleCopy(arr) {
    // Optional: keep order stable; if you want random order, uncomment shuffle part
    const copy = arr.slice();
    // Fisher-Yates:
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function startQuiz(chosenMode) {
    mode = chosenMode;
    setModePill();

    // take exactly 10 (already 10), but still safe:
    questions = shuffleCopy(BANK[mode]).slice(0, 10);

    index = 0;
    score = 0;
    selected = null;

    hide(screenStart);
    hide(screenResult);
    show(screenQuiz);

    renderQuestion();
}

function renderQuestion() {
    selected = null;
    btnNext.disabled = true;
    optionsBox.innerHTML = "";

    const total = questions.length;
    const current = questions[index];

    qCounter.textContent = `Question ${index + 1}/${total}`;
    qCategory.textContent = current.tag ? current.tag : "—";

    const percent = Math.round(((index) / total) * 100);
    barFill.style.width = `${percent}%`;

    questionText.textContent = current.q;

    current.a.forEach((text, i) => {
        const id = `opt-${index}-${i}`;

        const label = document.createElement("label");
        label.className = "option";
        label.setAttribute("for", id);

        const input = document.createElement("input");
        input.type = "radio";
        input.name = "option";
        input.id = id;
        input.value = String(i);

        const span = document.createElement("span");
        span.className = "label";
        span.textContent = text;

        label.appendChild(input);
        label.appendChild(span);

        label.addEventListener("click", () => {
            selected = i;
            btnNext.disabled = false;

            // UI selected state
            [...optionsBox.querySelectorAll(".option")].forEach(o => o.classList.remove("selected"));
            label.classList.add("selected");
        });

        optionsBox.appendChild(label);
    });
}

function nextQuestion() {
    const current = questions[index];

    if (selected === current.correct) score++;

    index++;

    if (index >= questions.length) {
        finishQuiz();
        return;
    }
    renderQuestion();
}

function finishQuiz() {
    hide(screenQuiz);
    show(screenResult);

    scoreValue.textContent = String(score);

    // fill bar to 100% for a nice finish
    barFill.style.width = "100%";
}

function goMenu() {
    mode = null;
    setModePill();

    hide(screenQuiz);
    hide(screenResult);
    show(screenStart);

    // reset tiny UI bits
    barFill.style.width = "0%";
}

// ---------- Events ----------
btnTheory.addEventListener("click", () => startQuiz("theory"));
btnPractice.addEventListener("click", () => startQuiz("practice"));

btnNext.addEventListener("click", nextQuestion);
btnBackToMenu.addEventListener("click", goMenu);

btnRestartTheory.addEventListener("click", () => startQuiz("theory"));
btnRestartPractice.addEventListener("click", () => startQuiz("practice"));
btnGoMenu.addEventListener("click", goMenu);

// Init
setModePill();
goMenu();
