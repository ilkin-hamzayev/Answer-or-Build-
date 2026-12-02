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
let list = [];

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

async function pickItem() {
    const currentName = recipientInput.value.trim() || activePlayer;

    const res = await fetch("/api/draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            mode: selectedMode,
            playerName: currentName,
            number: numberSelect.value || null,
            usedIds: usedIds[selectedMode]
        })
    });

    const data = await res.json();
    if (!res.ok) {
        alert(data.error || "Error loading card");
        return false;
    }

    usedIds[selectedMode].push(data.id);

    answerField.value = "";
    recipientInput.value = currentName;
    resultHolder.hidden = true;
    resultHolder.className = "card-result";
    assignButton.disabled = false;
    locked = false;
    revealed = false;

    if (data.matchStatus === "matched") {
        matchTag.hidden = false;
        matchTag.textContent = `#${data.id} // MATCHED: ${currentName}`;
        matchTag.style.color = "#10b981";
        matchTag.style.borderColor = "rgba(16, 185, 129, 0.35)";
        matchTag.style.background = "rgba(16, 185, 129, 0.1)";
    } else {
        matchTag.hidden = false;
        matchTag.textContent = `#${data.id} // OPEN POOL (RANDOM)`;
        matchTag.style.color = "#00f0ff";
        matchTag.style.borderColor = "rgba(0, 240, 255, 0.3)";
        matchTag.style.background = "rgba(0, 240, 255, 0.08)";
    }

    currentItem = { id: data.id, mode: data.mode, text: data.text };
    questionHolder.textContent = data.text;

    if (data.mode === "answer") {
        answerBox.hidden = false;
        durationHolder.hidden = true;
    } else {
        answerBox.hidden = true;
        durationHolder.hidden = false;
        durationHolder.textContent = `Duration: ${data.duration}`;
    }

    return true;
}

function selectMode(mode) {
    selectedMode = mode;
    isFlipped = false;
    render();
}

async function flipCard() {
    if (!selectedMode) {
        alert("Choose an option");
        return;
    }
    if (locked) return;

    if (!isFlipped) {
        const ok = await pickItem();
        if (!ok) return;
    }

    isFlipped = !isFlipped;
    render();
}

function showResult(text, type) {
    resultHolder.textContent = text;
    resultHolder.className = `card-result ${type}`;
    resultHolder.hidden = false;
}

async function assign() {
    if (!currentItem || locked) return;

    const recipient = recipientInput.value.trim();
    if (!recipient) {
        alert("Write the name");
        return;
    }

    const given = answerField.value.trim();
    if (currentItem.mode === "answer" && !given && !revealed) {
        alert("Write the answer");
        return;
    }

    locked = true;
    assignButton.disabled = true;

    const res = await fetch("/api/assign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            id: currentItem.id,
            mode: currentItem.mode,
            recipient,
            answer: given,
            revealed
        })
    });

    const entry = await res.json();
    if (!res.ok) {
        alert(entry.error || "Error saving entry");
        locked = false;
        assignButton.disabled = false;
        return;
    }

    if (entry.mode === "answer") {
        if (entry.correct) {
            showResult("Correct!", "correct");
        } else {
            showResult(
                `${revealed ? "Answer was shown" : "Wrong"}! Correct answer: ${entry.correctAnswer}. Penalty: ${entry.duration}`,
                "wrong"
            );
        }
    } else {
        showResult(`Assigned to ${recipient}. Duration: ${entry.duration}`, "info");
    }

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

async function openList() {
    const res = await fetch("/api/list");
    list = await res.json();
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

showAnswerButton.addEventListener("click", async () => {
    if (!currentItem || currentItem.mode !== "answer" || locked) return;
    const res = await fetch("/api/reveal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: currentItem.id })
    });
    const data = await res.json();
    if (res.ok) {
        revealed = true;
        showResult(`Answer: ${data.correctAnswer}`, "info");
    }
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

clearAllButton.addEventListener("click", async () => {
    if (!list.length || !confirm("Clear the whole list?")) return;
    await fetch("/api/list", { method: "DELETE" });
    list = [];
    renderList();
});

async function fillNumbers() {
    const res = await fetch("/api/numbers");
    const ids = await res.json();
    ids.forEach((id) => {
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