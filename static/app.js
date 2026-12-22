"use strict";

const reviewBox = document.getElementById("review");
const classifyButton = document.getElementById("classify");
const resultBox = document.getElementById("result");
const resultCaption = document.getElementById("result-caption");
const resultValue = document.getElementById("result-value");

const ALLOWED_LABELS = ["Positive", "Neutral", "Negative", "Invalid"];
const MAX_REVIEW_BYTES = 2000;

let currentRequest = null;

function showResult(caption, value, type) {
  resultCaption.textContent = caption;
  resultValue.textContent = value;
  resultBox.className = type;
}

function setBusy(busy) {
  classifyButton.disabled = busy;
  classifyButton.textContent = busy ? "Classifying..." : "Classify";
}

function reset() {
  if (currentRequest) currentRequest.abort();
  currentRequest = null;
  setBusy(false);
  showResult("Sentiment", "Not classified yet", "idle");
}

async function classifyReview() {
  const review = reviewBox.value.trim();

  if (review === "") {
    showResult("Error", "Enter a review first.", "error");
    return;
  }

  if (new TextEncoder().encode(review).length > MAX_REVIEW_BYTES) {
    showResult("Error", "Review is too long (maximum 2000 bytes).", "error");
    return;
  }

  const controller = new AbortController();
  currentRequest = controller;
  const timer = setTimeout(
    () => controller.abort(new DOMException("Timed out", "TimeoutError")),
    125000,
  );

  setBusy(true);
  showResult("Sentiment", "Waiting for the model...", "idle");

  try {
    const response = await fetch("/classify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ review }),
      signal: controller.signal,
    });

    const data = await response.json();
    if (currentRequest !== controller) return;

    if (!response.ok) {
      showResult("Error", data.error || "Classification failed.", "error");
    } else if (!ALLOWED_LABELS.includes(data.label)) {
      showResult("Error", "Invalid classification result.", "error");
    } else {
      const type = data.label === "Invalid" ? "idle" : data.label;
      showResult("Sentiment", data.label, type);
    }
  } catch (error) {
    if (currentRequest !== controller) return;

    const message =
      error.name === "TimeoutError"
        ? "Request timed out."
        : "Server not reachable.";
    showResult("Error", message, "error");
  } finally {
    clearTimeout(timer);
    if (currentRequest === controller) {
      currentRequest = null;
      setBusy(false);
    }
  }
}

classifyButton.addEventListener("click", classifyReview);
reviewBox.addEventListener("input", reset);
window.addEventListener("pageshow", reset);

for (const button of document.querySelectorAll(".example")) {
  button.addEventListener("click", () => {
    reviewBox.value = button.dataset.text || "";
    reset();
  });
}
