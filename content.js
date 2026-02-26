(function () {
  if (window.aiDetectorActive) {
    console.log("Already running");
    return;
  }
  window.aiDetectorActive = true;

  let startX, startY, endX, endY;
  let isSelecting = false;
  let isCaptureMode = true;

  // ===== OVERLAY =====
  let overlay = document.createElement("div");
  overlay.id = "ai-overlay";
  overlay.style.position = "fixed";
  overlay.style.top = "0";
  overlay.style.left = "0";
  overlay.style.width = "100%";
  overlay.style.height = "100%";
  overlay.style.background = "rgba(0,0,0,0.5)";
  overlay.style.zIndex = "999998";
  overlay.style.cursor = "crosshair";
  document.body.appendChild(overlay);

  // ===== INSTRUCTION =====
  let instruction = document.createElement("div");
  instruction.id = "ai-instruction";
  instruction.innerText = "Please select area to scan";
  instruction.style.position = "fixed";
  instruction.style.top = "50%";
  instruction.style.left = "50%";
  instruction.style.transform = "translate(-50%, -50%)";
  instruction.style.color = "white";
  instruction.style.fontSize = "24px";
  instruction.style.fontWeight = "bold";
  instruction.style.zIndex = "999999";
  document.body.appendChild(instruction);

  // ===== SELECTION BOX =====
  let selectionBox = document.createElement("div");
  selectionBox.id = "ai-selection";
  selectionBox.style.position = "fixed";
  selectionBox.style.border = "2px solid red";
  selectionBox.style.backgroundColor = "rgba(255,0,0,0.2)";
  selectionBox.style.zIndex = "999999";
  selectionBox.style.boxShadow = "0 0 0 9999px rgba(0,0,0,0.5)";
  document.body.appendChild(selectionBox);

  // ===== EVENTS =====
  overlay.addEventListener("mousedown", (e) => {
    e.preventDefault();

    if (!isCaptureMode) return;

    if (e.target.id === "racaptureBtn" || e.target.id === "closeBtn") return;

    isSelecting = true;

    instruction.style.display = "none";

    startX = e.clientX;
    startY = e.clientY;

    selectionBox.style.left = startX + "px";
    selectionBox.style.top = startY + "px";
    selectionBox.style.width = "0px";
    selectionBox.style.height = "0px";

    overlay.addEventListener("mousemove", onMouseMove);
  });

  overlay.addEventListener("mouseup", (e) => {
    if (!isSelecting) return;

    isSelecting = false;
    isCaptureMode = false;

    overlay.removeEventListener("mousemove", onMouseMove);

    overlay.style.display = "none";
    selectionBox.style.boxShadow = "none";

    showResultOverlay();
  });

  function onMouseMove(e) {
    endX = e.clientX;
    endY = e.clientY;

    selectionBox.style.width = Math.abs(endX - startX) + "px";
    selectionBox.style.height = Math.abs(endY - startY) + "px";
    selectionBox.style.left = Math.min(startX, endX) + "px";
    selectionBox.style.top = Math.min(startY, endY) + "px";
  }

  // ===== RESULT BOX =====
  function showResultOverlay() {
    // hapus jika sudah ada
    let oldBox = document.getElementById("ai-result-box");
    if (oldBox) oldBox.remove();

    let resultBox = document.createElement("div");
    resultBox.id = "ai-result-box";
    resultBox.style.position = "fixed";
    resultBox.style.bottom = "20px";
    resultBox.style.right = "20px";
    resultBox.style.width = "300px";
    resultBox.style.background = "white";
    resultBox.style.padding = "15px";
    resultBox.style.borderRadius = "8px";
    resultBox.style.boxShadow = "0 0 10px rgba(0,0,0,0.3)";
    resultBox.style.zIndex = "999999";

    resultBox.innerHTML = `
        <div style= "display":flex; justify-content:space-between; align-items:center;">
        <h4>AI Detection Result</h4>
        <button id="closeBtn" style="cursor:pointer;">X</button>
        </div>
        
        <p><b>AI Probability:</b> 82%</p>
        <p>Status: Likely Fake</p>
        
        <button id="recaptureBtn" style="width:100%"; padding:8px; margin-top:10px; cursor:pointer;">
        Recapture
        </button>
        `;

    document.body.appendChild(resultBox);

    // Close button
    document.getElementById("closeBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      cleanupAll();
    });

    // Recapture button
    document.getElementById("recaptureBtn").addEventListener("click", (e) => {
      e.stopPropagation();
      resultBox.remove();
      resetCaptureMode();
    });
  }

  function resetCaptureMode() {
    isCaptureMode = true;
    isSelecting = false;

    overlay.style.display = "block";
    instruction.style.display = "block";

    selectionBox.style.width = "0px";
    selectionBox.style.height = "0px";
    selectionBox.style.boxShadow = "0 0 0 9999px rgba(0,0,0,0.5)";
  }

  // ===== CLEANUP =====
  function cleanupAll() {
    overlay.remove();
    instruction.remove();
    selectionBox.remove();

    let resultBox = document.getElementById("ai-result-box");
    if (resultBox) resultBox.remove();

    window.aiDetectorActive = false;
  }
})();
