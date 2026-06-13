/**
 * AquaAI Content Script
 * Injected into supported AI platforms to intercept prompt submissions
 * and trigger estimation + logging.
 *
 * TODO: Wire up platform-specific DOM selectors for each supported AI site.
 */

console.log("[AquaAI] Content script loaded on", window.location.hostname);

// Platform detection
const PLATFORMS = {
  "chat.openai.com": "chatgpt",
  "claude.ai": "claude",
  "gemini.google.com": "gemini",
  "copilot.microsoft.com": "copilot",
};

const platform = PLATFORMS[window.location.hostname] || "unknown";

/**
 * Observe the submit button or textarea for prompt submission events.
 * Platform-specific selectors will be added per platform.
 */
function observePromptSubmission() {
  // TODO: add platform-specific selectors
  // Example for ChatGPT (subject to DOM changes):
  // const submitBtn = document.querySelector('button[data-testid="send-button"]');

  console.log(`[AquaAI] Observing ${platform} for prompt submissions.`);
}

// Initialize on page load
observePromptSubmission();
