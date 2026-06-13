/**
 * AquaAI Popup Script
 * Reads the latest usage estimate from chrome.storage and renders it.
 */

document.addEventListener("DOMContentLoaded", () => {
  chrome.storage.local.get(["lastEstimate"], (result) => {
    const estimate = result.lastEstimate;
    if (!estimate) return;

    document.getElementById("water-val").textContent =
      estimate.waterMl.toFixed(2);
    document.getElementById("energy-val").textContent =
      estimate.energyWh.toFixed(3);

    const suggestion = estimate.suggestion || "Prompt looks efficient.";
    document.getElementById("suggestion").textContent = suggestion;
  });
});
