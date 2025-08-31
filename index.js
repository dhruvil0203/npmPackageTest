// index.js - NPM Package
function createButton() {
  const button = document.createElement("button");
  button.textContent = "🚀 Click Me!";

  button.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 12px;
        padding: 20px 40px;
        font-size: 20px;
        font-weight: bold;
        cursor: pointer;
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
        transition: all 0.3s ease;
        z-index: 1000;
    `;

  button.addEventListener("mouseenter", () => {
    button.style.transform = "translate(-50%, -50%) scale(1.1)";
    button.style.boxShadow = "0 12px 35px rgba(102, 126, 234, 0.5)";
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(-50%, -50%) scale(1)";
    button.style.boxShadow = "0 8px 25px rgba(102, 126, 234, 0.3)";
  });

  button.addEventListener("click", () => {
    showAlert("🎉 Hello! This button is from your awesome npm package! 🎉");
  });

  document.body.appendChild(button);
  return button;
}

function showAlert(message) {
  const overlay = document.createElement("div");
  overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 10000;
        backdrop-filter: blur(8px);
    `;

  const alertBox = document.createElement("div");
  alertBox.style.cssText = `
        background: white;
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        text-align: center;
        max-width: 500px;
        transform: scale(0.3);
        opacity: 0;
        transition: all 0.4s ease;
        border: 3px solid #667eea;
    `;

  const messageEl = document.createElement("div");
  messageEl.innerHTML = message;
  messageEl.style.cssText = `
        font-size: 18px;
        color: #333;
        margin-bottom: 30px;
        line-height: 1.6;
    `;

  const okButton = document.createElement("button");
  okButton.textContent = "✅ Awesome!";
  okButton.style.cssText = `
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 10px;
        padding: 15px 30px;
        font-size: 16px;
        font-weight: bold;
        cursor: pointer;
        transition: all 0.3s ease;
    `;

  okButton.addEventListener("click", closeAlert);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeAlert();
  });

  function closeAlert() {
    alertBox.style.transform = "scale(0.3)";
    alertBox.style.opacity = "0";
    setTimeout(() => document.body.removeChild(overlay), 400);
  }

  alertBox.appendChild(messageEl);
  alertBox.appendChild(okButton);
  overlay.appendChild(alertBox);
  document.body.appendChild(overlay);

  setTimeout(() => {
    alertBox.style.transform = "scale(1)";
    alertBox.style.opacity = "1";
  }, 50);
}

function addButton() {
  return createButton();
}

module.exports = {
  addButton,
  createButton,
  showAlert,
};
