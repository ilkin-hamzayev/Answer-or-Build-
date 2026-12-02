import { questions, projects } from "./data.js";

const BUILD_DURATION = "3 weeks";
const PENALTY_DURATION = "1 week";

const card = document.querySelector(".card");
const cardText = card.querySelector(".card-text");
const matchTag = card.querySelector("#card-match-tag");
const questionHolder = card.querySelector(".card-question-holder");
const durationHolder = card.querySelector(".card-duration");
const answerBox = card.querySelector(".card-answer-input");
const answerField = card.querySelector("#answer-input");
const showAnswerButton = card.querySelector(".card-show-answer");
const resultHolder = card.querySelector(".card-result");
const recipientInput = card.querySelector("#recipient-input");
const assignButton = card.querySelector(".card-assign");

const playerBadge = document.querySelector("#player-badge");
const playerBadgeName = document.querySelector("#player-badge-name");

const modal = document.querySelector(".modal");
const modalBody = modal.querySelector(".modal-body");
const modalClose = modal.querySelector(".modal-close");
const downloadAllButton = modal.querySelector(".download-all");
const clearAllButton = modal.querySelector(".clear-all");

const answerChoiceButton = document.querySelector(".answer");
const buildChoiceButton = document.querySelector(".build");
const listButton = document.querySelector(".list");
const numberSelect = document.querySelector("#number-select");

let activePlayer = (localStorage.getItem("playerName") || "").trim();
let selectedMode = null;
let isFlipped = false;
let currentItem = null;
let locked = false;
let revealed = false;

const usedIds = { answer: [], build: [] };
let list = JSON.parse(localStorage.getItem("list")) || [];

function normalize(str) {
    return String(str || "")
        .toLocaleLowerCase("az")
        .replace(/\s+/g, " ")
        .trim();
}

function initPlayer() {
    if (!activePlayer) {
        window.location.href = "start.html";
        return;
    }
    playerBadgeName.textContent = `OPERATOR: ${activePlayer}`;
    recipientInput.value = activePlayer;
}

playerBadge.addEventListener("click", () => {
    const updated = prompt("Change operator name:", activePlayer);
    if (updated && updated.trim()) {
        activePlayer = updated.trim();
        localStorage.setItem("playerName", activePlayer);
        playerBadgeName.textContent = `OPERATOR: ${activePlayer}`;
        recipientInput.value = activePlayer;
    }
});

// Həm seçilmiş hovuzdakı elementdən, həm də eyni ID-li qarşı elementdən (məs: questions[6] <-> projects[6]) sahibləri toplayır
function getOwnerCandidates(id) {
    const qItem = questions[id] || {};
    const pItem = projects[id] || {};
    const sources = [qItem, pItem];
    const candidates = [];

    for (const src of sources) {
        if (typeof src.name === "string" && src.name.trim()) candidates.push(src.name);
        if (typeof src.student === "string" && src.student.trim()) candidates.push(src.student);
        if (typeof src.recipient === "string" && src.recipient.trim()) candidates.push(src.recipient);
        if (typeof src.group === "string" && src.group.trim()) candidates.push(src.group);
        if (Array.isArray(src.names)) {
            src.names.forEach((n) => {
                if (typeof n === "string" && n.trim()) candidates.push(n);
            });
        }
        if (Array.isArray(src.students)) {
            src.students.forEach((n) => {
                if (typeof n === "string" && n.trim()) candidates.push(n);
            });
        }
    }

    return candidates;
}

// Elementin (və onun eyni nömrəli cütünün) adının boş olub-olmadığını yoxlayır
function hasDedicatedOwner(id) {
    return getOwnerCandidates(id).length > 0;
}

// Daxil edilən adın bu ID-yə (questions[id] və ya projects[id]) uyğun olub-olmadığını yoxlayır
function matchesPlayer(id, playerName) {
    if (!playerName) return false;
    const target = normalize(playerName);
    const candidates = getOwnerCandidates(id);

    return candidates.some((entry) => {
        const normEntry = normalize(entry);
        return normEntry === target || normEntry.includes(target) || target.includes(normEntry);
    });
}

function saveList() {
    localStorage.setItem("list", JSON.stringify(list));
}

function render() {
    card.classList.toggle("is-flipped", isFlipped);
    card.classList.toggle("mode-answer", selectedMode === "answer");
    card.classList.toggle("mode-build", selectedMode === "build");

    answerChoiceButton.classList.toggle("selected", selectedMode === "answer");
    buildChoiceButton.classList.toggle("selected", selectedMode === "build");

    cardText.textContent = selectedMode
        ? selectedMode === "answer" ? "Answer" : "Build"
        : "Choose Card";
}

function pickItem() {
    const pool = selectedMode === "answer" ? questions : projects;
    const textOf = (it) => (selectedMode === "answer" ? it?.q : it?.title);
    const all = Object.keys(pool).filter((id) => textOf(pool[id]));

    if (!all.length) {
        alert(selectedMode === "answer" ? "No questions yet" : "No projects yet");
        return false;
    }

    const currentName = recipientInput.value.trim() || activePlayer;
    let id;
    let matchStatus = "general"; // "matched" | "general" | "manual"

    if (numberSelect.value) {
        if (!all.includes(numberSelect.value)) {
            alert(`No ${selectedMode === "answer" ? "question" : "project"} with number ${numberSelect.value} yet`);
            return false;
        }
        id = numberSelect.value;
        matchStatus = matchesPlayer(id, currentName) ? "matched" : "manual";
    } else {
        // 1. Əvvəlcə ada uyğun olan nömrələri axtar (həm questions[id], həm projects[id] üzərindən sinxron)
        const matchedIds = all.filter((i) => matchesPlayer(i, currentName));

        if (matchedIds.length > 0) {
            matchStatus = "matched";
            let availableMatched = matchedIds.filter((i) => !usedIds[selectedMode].includes(i));
            if (!availableMatched.length) {
                usedIds[selectedMode] = usedIds[selectedMode].filter((i) => !matchedIds.includes(i));
                availableMatched = matchedIds;
            }
            id = availableMatched[Math.floor(Math.random() * availableMatched.length)];
        } else {
            // 2. Ad uyğun gəlmədisə, adı BOŞ olan (unassigned) sual/layihələrdən random seç
            const unassignedIds = all.filter((i) => !hasDedicatedOwner(i));
            const fallbackPool = unassignedIds.length > 0 ? unassignedIds : all;

            matchStatus = unassignedIds.length > 0 ? "general" : "fallback";

            let ids = fallbackPool.filter((i) => !usedIds[selectedMode].includes(i));
            if (!ids.length) {
                usedIds[selectedMode] = [];
                ids = fallbackPool;
            }
            id = ids[Math.floor(Math.random() * ids.length)];
        }
    }

    usedIds[selectedMode].push(id);

    answerField.value = "";
    recipientInput.value = currentName;
    resultHolder.hidden = true;
    resultHolder.className = "card-result";
    assignButton.disabled = false;
    locked = false;
    revealed = false;

    const item = pool[id];

    if (matchStatus === "matched") {
        matchTag.hidden = false;
        matchTag.textContent = `#${id} // MATCHED: ${currentName}`;
        matchTag.style.color = "#10b981";
        matchTag.style.borderColor = "rgba(16, 185, 129, 0.35)";
        matchTag.style.background = "rgba(16, 185, 129, 0.1)";
    } else {
        matchTag.hidden = false;
        matchTag.textContent = `#${id} // OPEN POOL (RANDOM)`;
        matchTag.style.color = "#00f0ff";
        matchTag.style.borderColor = "rgba(0, 240, 255, 0.3)";
        matchTag.style.background = "rgba(0, 240, 255, 0.08)";
    }

    if (selectedMode === "answer") {
        currentItem = { id, mode: "answer", text: item.q, correctAnswer: item.a };
        questionHolder.textContent = item.q;
        answerBox.hidden = false;
        durationHolder.hidden = true;
    } else {
        currentItem = { id, mode: "build", text: item.title };
        questionHolder.textContent = item.title;
        answerBox.hidden = true;
        durationHolder.hidden = false;
        durationHolder.textContent = `Duration: ${BUILD_DURATION}`;
    }

    return true;
}

function selectMode(mode) {
    selectedMode = mode;
    isFlipped = false;
    render();
}

function flipCard() {
    if (!selectedMode) {
        alert("Choose an option");
        return;
    }
    if (locked) return;

    if (!isFlipped && !pickItem()) return;

    isFlipped = !isFlipped;
    render();
}

function showResult(text, type) {
    resultHolder.textContent = text;
    resultHolder.className = `card-result ${type}`;
    resultHolder.hidden = false;
}

function assign() {
    if (!currentItem || locked) return;

    const recipient = recipientInput.value.trim();
    if (!recipient) {
        alert("Write the name");
        return;
    }

    const entry = {
        id: currentItem.id,
        mode: currentItem.mode,
        text: currentItem.text,
        recipient
    };

    if (currentItem.mode === "answer") {
        const given = answerField.value.trim();
        if (!given && !revealed) {
            alert("Write the answer");
            return;
        }

        const correct = !revealed && normalize(given) === normalize(currentItem.correctAnswer);
        entry.answer = given || "(revealed)";
        entry.correct = correct;

        if (correct) {
            showResult("Correct!", "correct");
        } else {
            entry.correctAnswer = currentItem.correctAnswer;
            entry.duration = PENALTY_DURATION;
            showResult(
                `${revealed ? "Answer was shown" : "Wrong"}! Correct answer: ${currentItem.correctAnswer}. Penalty: ${PENALTY_DURATION}`,
                "wrong"
            );
        }
    } else {
        entry.duration = BUILD_DURATION;
        showResult(`Assigned to ${recipient}. Duration: ${BUILD_DURATION}`, "info");
    }

    list.push(entry);
    saveList();

    locked = true;
    assignButton.disabled = true;

    setTimeout(() => {
        locked = false;
        isFlipped = false;
        render();
    }, 3000);
}

function formatEntry(item, i) {
    const prefix = item.id ? `#${item.id} ` : "";
    const lines = [
        `${i + 1}. ${prefix}[${item.mode}] ${item.text}`,
        `   Recipient: ${item.recipient}`
    ];

    if (item.mode === "answer") {
        lines.push(`   Answer: ${item.answer}`);
        lines.push(`   Result: ${item.correct ? "Correct" : `Wrong (correct: ${item.correctAnswer})`}`);
        if (!item.correct) lines.push(`   Penalty: ${item.duration}`);
    } else {
        lines.push(`   Duration: ${item.duration}`);
    }

    return lines.join("\n");
}

function downloadFile(name, text) {
    const safeName = name.replace(/[\\/:*?"<>|]/g, "_");
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = safeName;
    a.click();
    URL.revokeObjectURL(url);
}

function renderList() {
    modalBody.innerHTML = "";

    if (!list.length) {
        modalBody.textContent = "List is empty";
        return;
    }

    list.forEach((item, i) => {
        const row = document.createElement("div");
        row.className = "modal-item";

        const info = document.createElement("div");
        info.textContent = `${item.id ? `#${item.id} — ` : ""}${item.text}`;
        const meta = document.createElement("small");
        meta.textContent = `${item.recipient} · ${item.mode}`;
        info.appendChild(meta);

        const btn = document.createElement("button");
        btn.textContent = "Download";
        btn.addEventListener("click", () => {
            downloadFile(`${item.recipient}-${i + 1}.txt`, formatEntry(item, i));
        });

        row.append(info, btn);
        modalBody.appendChild(row);
    });
}

function openList() {
    renderList();
    modal.hidden = false;
}

answerChoiceButton.addEventListener("click", () => selectMode("answer"));
buildChoiceButton.addEventListener("click", () => selectMode("build"));

card.addEventListener("click", (e) => {
    if (e.target.closest("input, button, a, .card-recipient")) return;
    flipCard();
});

assignButton.addEventListener("click", assign);

showAnswerButton.addEventListener("click", () => {
    if (!currentItem || currentItem.mode !== "answer" || locked) return;
    revealed = true;
    showResult(`Answer: ${currentItem.correctAnswer}`, "info");
});

listButton.addEventListener("click", openList);
modalClose.addEventListener("click", () => (modal.hidden = true));
modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
});

downloadAllButton.addEventListener("click", () => {
    if (!list.length) return;
    downloadFile("list.txt", list.map(formatEntry).join("\n\n"));
});

clearAllButton.addEventListener("click", () => {
    if (!list.length || !confirm("Clear the whole list?")) return;
    list = [];
    saveList();
    renderList();
});

function fillNumbers() {
    const ids = new Set([...Object.keys(questions), ...Object.keys(projects)]);
    [...ids].sort((a, b) => a - b).forEach((id) => {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = id;
        numberSelect.appendChild(option);
    });
}

numberSelect.addEventListener("change", () => {
    if (locked) return;
    isFlipped = false;
    render();
});

initPlayer();
fillNumbers();
render();