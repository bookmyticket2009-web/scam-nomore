
const messageInput = document.getElementById("message");
const analyzeBtn = document.getElementById("analyzeBtn");

let latestReport = null;

messageInput.addEventListener("input", () => {
    document.getElementById("charCount").textContent =
        `${messageInput.value.length} / 10000`;
});

function showError(message) {
    const error = document.getElementById("error");
    error.textContent = message;
    error.classList.remove("hidden");
}

function renderList(elementId, items, isObject = false) {
    const container = document.getElementById(elementId);
    container.replaceChildren();

    if (!items.length) {
        const empty = document.createElement("p");
        empty.textContent = "No specific indicators identified.";
        container.appendChild(empty);
        return;
    }

    items.forEach(item => {
        const wrapper = document.createElement("div");
        wrapper.className = "report-item";

        if (isObject && item && typeof item === "object") {
            const title = document.createElement("strong");
            title.textContent = item.title || "Warning sign";

            const description = document.createElement("p");
            description.textContent = item.description || "";

            wrapper.append(title, description);
        } else {
            wrapper.textContent = String(item);
        }

        container.appendChild(wrapper);
    });
}

async function analyzeMessage() {
    const message = messageInput.value.trim();

    document.getElementById("error").classList.add("hidden");

    if (!message) {
        showError("Please enter a message first.");
        return;
    }

    analyzeBtn.disabled = true;
    document.getElementById("loading").classList.remove("hidden");
    document.getElementById("results").classList.add("hidden");

    try {
        const response = await fetch("/api/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed.");
        }

        latestReport = data;
        displayResults(data);

    } catch (error) {
        showError(error.message || "Something went wrong.");
    } finally {
        analyzeBtn.disabled = false;
        document.getElementById("loading").classList.add("hidden");
    }
}

function displayResults(data) {
    const score = Math.max(0, Math.min(100, Number(data.risk_score) || 0));
    const level = score < 35 ? "Low" : score < 70 ? "Medium" : "High";

    const color = level === "High"
        ? "#ff667b"
        : level === "Medium"
        ? "#ffbd65"
        : "#66e6b1";

    document.getElementById("score").textContent = score;
    document.getElementById("riskLevel").textContent = `${level} Risk`;
    document.getElementById("riskLevel").style.color = color;
    document.getElementById("verdict").textContent = data.verdict || "";
    document.getElementById("summary").textContent = data.summary || "";

    const ring = document.getElementById("scoreRing");
    ring.style.background =
        `conic-gradient(${color} ${score * 3.6}deg, #283344 0deg)`;

    renderList("redFlags", data.red_flags || [], true);
    renderList("actions", data.recommended_actions || []);

    const tactics = document.getElementById("tactics");
    tactics.replaceChildren();

    (data.tactics || []).forEach(tactic => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = String(tactic);
        tactics.appendChild(tag);
    });

    document.getElementById("results").classList.remove("hidden");
    document.getElementById("results").scrollIntoView({
        behavior: "smooth"
    });
}

async function copyReport() {
    if (!latestReport) return;

    try {
        await navigator.clipboard.writeText(
            JSON.stringify(latestReport, null, 2)
        );

        const button = document.querySelector(".copy-btn");
        button.textContent = "Copied!";
        setTimeout(() => button.textContent = "Copy report ↗", 1500);
    } catch {
        showError("Could not copy the report. Check clipboard permissions.");
    }
}
