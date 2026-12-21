"use strict";

const reviewBox = document.getElementById("review");
const classifyButton = document.getElementById("classify");

const resultBox = document.getElementById("result");
const resultCaption = document.getElementById("result-caption");
const resultValue = document.getElementById("result-value");

const ALLOWED_LABELS = ["Positive", "Neutral", "Negative"];
const MAX_REVIEW_BYTES = 2000;

function showResult(caption, value, type) {
  resultCaption.textContent = caption;
  resultValue.textContent = value;
  resultBox.className = type;
}

async function classifyReview() {
  const review = reviewBox.value.trim();

  if (review === "") {
    showResult("Error", "Enter a review first.", "error");
    return;
  }

  const reviewBytes = new TextEncoder().encode(review).length;

  if (reviewBytes > MAX_REVIEW_BYTES) {
    showResult("Error", "Review is too long (maximum 2000 bytes).", "error");
    return;
  }

  classifyButton.disabled = true;
  classifyButton.textContent = "Classifying...";

  showResult("Sentiment", "Waiting for the model...", "idle");

  try {
    const response = await fetch("/classify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ review }),
      signal: AbortSignal.timeout(125000),
    });

    const data = await response.json();

    if (!response.ok) {
      showResult("Error", data.error || "Classification failed.", "error");
      return;
    }

    if (!ALLOWED_LABELS.includes(data.label)) {
      showResult("Error", "Invalid classification result.", "error");
      return;
    }

    showResult("Sentiment", data.label, data.label);
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      showResult("Error", "Request timed out.", "error");
    } else {
      showResult("Error", "Server not reachable.", "error");
    }
  } finally {
    classifyButton.disabled = false;
    classifyButton.textContent = "Classify";
  }
}

classifyButton.addEventListener("click", classifyReview);

for (const button of document.querySelectorAll(".example")) {
  button.addEventListener("click", () => {
    reviewBox.value = button.dataset.text || "";

    showResult("Sentiment", "Not classified yet", "idle");
  });
}
