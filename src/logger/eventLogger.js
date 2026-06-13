/**
 * AquaAI Event Logger
 * Structured schema for logging per-prompt usage events to chrome.storage.local.
 * Designed for future aggregation into an analytics dashboard.
 *
 * Event schema:
 * {
 *   eventId:     string   — unique ID (timestamp + random suffix)
 *   timestamp:   string   — ISO 8601
 *   platform:    string   — e.g. "chatgpt", "claude", "gemini"
 *   tokenCount:  number
 *   waterMl:     number
 *   energyWh:    number
 *   suggestion:  string
 * }
 */

const MAX_LOG_ENTRIES = 500;

/**
 * Log a prompt usage event to local storage.
 * @param {{ platform: string, tokenCount: number, waterMl: number, energyWh: number, suggestion: string }} data
 */
async function logEvent(data) {
  const event = {
    eventId: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    platform: data.platform || "unknown",
    tokenCount: data.tokenCount,
    waterMl: parseFloat(data.waterMl.toFixed(4)),
    energyWh: parseFloat(data.energyWh.toFixed(5)),
    suggestion: data.suggestion,
  };

  return new Promise((resolve) => {
    chrome.storage.local.get(["usageLog"], (result) => {
      const log = result.usageLog || [];
      log.push(event);

      // Keep log bounded — drop oldest entries if over limit
      const trimmed = log.slice(-MAX_LOG_ENTRIES);

      chrome.storage.local.set({ usageLog: trimmed, lastEstimate: event }, resolve);
    });
  });
}

/**
 * Retrieve all stored usage events.
 * @returns {Promise<Array>}
 */
async function getLog() {
  return new Promise((resolve) => {
    chrome.storage.local.get(["usageLog"], (result) => {
      resolve(result.usageLog || []);
    });
  });
}

/**
 * Clear all stored usage events.
 * @returns {Promise<void>}
 */
async function clearLog() {
  return new Promise((resolve) => {
    chrome.storage.local.remove(["usageLog", "lastEstimate"], resolve);
  });
}

if (typeof module !== "undefined") {
  module.exports = { logEvent, getLog, clearLog };
}
