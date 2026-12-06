const messageInput = document.getElementById("message");
const analyzeBtn = document.getElementById("analyzeBtn");
const selectedBtn = document.getElementById("selectedBtn");
const copyBtn = document.getElementById("copyBtn");
const tokenInput = document.getElementById("accessToken");
const saveTokenBtn = document.getElementById("saveTokenBtn");

chrome.storage.local.get(["scamNoMoreToken"], data => {
    if (data.scamNoMoreToken) tokenInput.value = data.scamNoMoreToken;
});
saveTokenBtn.addEventListener("click", async () => {
    const token = tokenInput.value.trim();
    if (!token) return showError("Paste your access token first.");
    await chrome.storage.local.set({ scamNoMoreToken: token });
    clearError();
    saveTokenBtn.textContent = "Connection saved ✓";
    setTimeout(() => saveTokenBtn.textContent = "Save connection", 1600);
});

let latestReport = null;

function showError(message) {
    const error = document.getElementById("error");
    error.textContent = message;
    error.classList.remove("hidden");
}

function clearError() {
    document.getElementById("error").classList.add("hidden");
}

function setLoading(value) {
    document.getElementById("loading").classList.toggle("hidden", !value);
    analyzeBtn.disabled = value;
    selectedBtn.disabled = value;
}

async function analyze(text) {
    text = text.trim();

    if (!text) {
        showError("Select or paste a message first.");
        return;
    }

    clearError();
    document.getElementById("result").classList.add("hidden");

    setLoading(true);

    try {
        const saved = await chrome.storage.local.get(["scamNoMoreToken"]);
        const token = saved.scamNoMoreToken || "";
        if (!token) throw new Error("Connect your account first. Open the dashboard and copy your access token.");
        const response = await fetch(
            `${SCAM_NO_MORE_API}/api/analyze`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ message: text })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Analysis failed.");
        }

        latestReport = data;
        displayResult(data);

    } catch (error) {
        if (error.message.includes("Failed to fetch")) {
            showError(
                "Cannot connect to Scam No More. Start your Python backend first."
            );
        } else {
            showError(error.message || "Something went wrong.");
        }
    } finally {
        setLoading(false);
    }
}

function addItems(elementId, items, objects = false) {
    const list = document.getElementById(elementId);
    list.replaceChildren();

    if (!Array.isArray(items) || items.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No specific indicators identified.";
        list.appendChild(li);
        return;
    }

    items.forEach(item => {
        const li = document.createElement("li");

        if (objects && item && typeof item === "object") {
            li.textContent =
                `${item.title || "Warning"}: ${item.description || ""}`;
        } else {
            li.textContent = String(item);
        }

        list.appendChild(li);
    });
}

function displayResult(data) {
    const score = Math.max(
        0,
        Math.min(100, Number(data.risk_score) || 0)
    );

    const level =
        score < 35 ? "Low" :
        score < 70 ? "Medium" :
        "High";

    const colors = {
        Low: "#65e5af",
        Medium: "#ffbd65",
        High: "#ff7385"
    };

    document.getElementById("score").textContent = score;

    const risk = document.getElementById("riskLevel");
    risk.textContent = `${level} Risk`;
    risk.style.color = colors[level];

    document.getElementById("summary").textContent =
        data.summary || "No explanation provided.";

    addItems("flags", data.red_flags, true);
    addItems("actions", data.recommended_actions);
    addItems("tactics", data.tactics);

    document.getElementById("result").classList.remove("hidden");

    copyBtn.textContent = "Copy Full Report ↗";
    copyBtn.disabled = false;
}

function createReport(data) {
    const score = Number(data.risk_score) || 0;

    const flags = (data.red_flags || []).map(item => {
        if (typeof item === "object") {
            return `- ${item.title || "Warning"}: ${item.description || ""}`;
        }
        return `- ${item}`;
    });

    const actions = (data.recommended_actions || []).map(
        item => `- ${item}`
    );

    const tactics = (data.tactics || []).map(
        item => `- ${item}`
    );

    return [
        "SCAM NO MORE — SECURITY REPORT",
        "================================",
        "",
        `Risk Score: ${score}/100`,
        `Risk Level: ${data.risk_level || "Unknown"}`,
        `Verdict: ${data.verdict || "Not available"}`,
        "",
        "AI EXPLANATION",
        data.summary || "No explanation available.",
        "",
        "WARNING SIGNS",
        ...(flags.length ? flags : ["- None identified."]),
        "",
        "RECOMMENDED ACTIONS",
        ...(actions.length ? actions : ["- No recommendations available."]),
        "",
        "DETECTED TACTICS",
        ...(tactics.length ? tactics : ["- None identified."]),
        "",
        "Generated by Scam No More AI Security Scanner."
    ].join("\n");
}

copyBtn.addEventListener("click", async () => {
    if (!latestReport) {
        showError("No report available to copy.");
        return;
    }

    try {
        await navigator.clipboard.writeText(createReport(latestReport));

        copyBtn.textContent = "✓ Report Copied!";

        setTimeout(() => {
            copyBtn.textContent = "Copy Full Report ↗";
        }, 2000);

    } catch (error) {
        showError("Could not copy report. Check clipboard permissions.");
    }
});

analyzeBtn.addEventListener("click", () => {
    analyze(messageInput.value);
});

selectedBtn.addEventListener("click", async () => {
    clearError();

    try {
        const [tab] = await chrome.tabs.query({
            active: true,
            currentWindow: true
        });

        if (!tab?.id || !tab.url) {
            throw new Error("Could not access the current tab.");
        }

        if (/^(chrome|edge|about|devtools|chrome-extension):\/\//i.test(tab.url)) {
            throw new Error(
                "Chrome protects this page. Open a normal website and select text to scan."
            );
        }

        const results = await chrome.scripting.executeScript({
            target: { tabId: tab.id },
            func: () => window.getSelection()?.toString() || ""
        });

        const selectedText = results?.[0]?.result || "";

        if (!selectedText.trim()) {
            throw new Error(
                "No text selected. Select a message on the webpage first."
            );
        }

        messageInput.value = selectedText;
        await analyze(selectedText);

    } catch (error) {
        showError(error.message || "Could not read selected webpage text.");
    }
});
