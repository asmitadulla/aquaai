/**
 * AquaAI Prompt Estimator
 * Rule-based engine that estimates water and energy usage for a given prompt.
 *
 * Estimation model (approximate, based on published LLM inference research):
 *   water_ml  = token_count × 0.0085
 *   energy_wh = token_count × 0.001
 *
 * References:
 *   - Li et al. (2023). "Making AI Less 'Thirsty'." UC Riverside / UT Arlington.
 *   - IEA (2024). Electricity 2024 — AI and energy demand projections.
 */

const WATER_PER_TOKEN_ML = 0.0085;
const ENERGY_PER_TOKEN_WH = 0.001;
const AVG_CHARS_PER_TOKEN = 4;

/**
 * Estimate resource usage for a prompt string.
 * @param {string} promptText - The raw prompt text
 * @returns {{ tokenCount: number, waterMl: number, energyWh: number, suggestion: string }}
 */
function estimatePrompt(promptText) {
  const tokenCount = Math.ceil(promptText.length / AVG_CHARS_PER_TOKEN);
  const waterMl = tokenCount * WATER_PER_TOKEN_ML;
  const energyWh = tokenCount * ENERGY_PER_TOKEN_WH;
  const suggestion = generateSuggestion(promptText, tokenCount);

  return { tokenCount, waterMl, energyWh, suggestion };
}

/**
 * Generate a prompt efficiency suggestion based on length and complexity signals.
 * @param {string} text
 * @param {number} tokenCount
 * @returns {string}
 */
function generateSuggestion(text, tokenCount) {
  if (tokenCount < 50) {
    return "Prompt is concise and efficient.";
  }

  if (tokenCount > 300) {
    return "Long prompt detected. Consider breaking this into smaller, focused queries to reduce resource usage.";
  }

  // Check for common filler patterns
  const fillerPatterns = [
    /please (can you|could you|help me)/i,
    /i was wondering if/i,
    /as an ai/i,
    /in your (opinion|view)/i,
  ];
  const hasFillers = fillerPatterns.some((p) => p.test(text));

  if (hasFillers) {
    return "Prompt contains filler phrases. Removing them could reduce token usage by ~10–20%.";
  }

  return "Prompt efficiency looks reasonable.";
}

// Export for use in content.js and tests
if (typeof module !== "undefined") {
  module.exports = { estimatePrompt, generateSuggestion };
}
