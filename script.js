const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()-_=+[]{}|;:,.<>?";

const passwordInput = document.getElementById("password");
const copyBtn = document.getElementById("copyBtn");
const copyIcon = document.getElementById("copyIcon");
const copyText = document.getElementById("copyText");
const generateBtn = document.getElementById("generateBtn");

const lengthSlider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

const strengthBar = document.getElementById("strengthBar");
const strengthLabel = document.getElementById("strengthLabel");

const uppercase = document.getElementById("uppercase");
const lowercase = document.getElementById("lowercase");
const numbers = document.getElementById("numbers");
const symbols = document.getElementById("symbols");

function randomCharacter(str) {
  return str[Math.floor(Math.random() * str.length)];
}

function generatePassword() {
  let characters = "";

  if (uppercase.checked) {
    characters += UPPERCASE;
  }

  if (lowercase.checked) {
    characters += LOWERCASE;
  }

  if (numbers.checked) {
    characters += NUMBERS;
  }

  if (symbols.checked) {
    characters += SYMBOLS;
  }

  if (characters === "") {
    passwordInput.value = "";
    updateStrength("");
    alert("Please select at least one option.");
    return;
  }

  let password = "";

  for (let i = 0; i < lengthSlider.value; i++) {
    password += randomCharacter(characters);
  }

  passwordInput.value = password;
  updateStrength(password);
}

function updateStrength(password) {
  let score = 0;

  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (password.length >= 12) {
    score++;
  }

  const percentage = (score / 5) * 100;

  strengthBar.style.width = percentage + "%";

  if (percentage <= 40) {
    strengthBar.style.background = "#ef4444";
    strengthLabel.textContent = "Weak";
    strengthLabel.style.color = "#ef4444";
  } else if (percentage <= 70) {
    strengthBar.style.background = "#f59e0b";
    strengthLabel.textContent = "Good";
    strengthLabel.style.color = "#f59e0b";
  } else {
    strengthBar.style.background = "#22c55e";
    strengthLabel.textContent = "Strong";
    strengthLabel.style.color = "#22c55e";
  }
}

function copyPassword() {
  if (passwordInput.value === "") {
    return;
  }

  navigator.clipboard.writeText(passwordInput.value);

  copyBtn.classList.add("copied");
  copyIcon.textContent = "✅";
  copyText.textContent = "Copied!";

  setTimeout(() => {
    copyBtn.classList.remove("copied");
    copyIcon.textContent = "📋";
    copyText.textContent = "Copy";
  }, 2000);
}

lengthSlider.addEventListener("input", () => {
  lengthValue.textContent = lengthSlider.value;
  generatePassword();
});

uppercase.addEventListener("change", generatePassword);
lowercase.addEventListener("change", generatePassword);
numbers.addEventListener("change", generatePassword);
symbols.addEventListener("change", generatePassword);

generateBtn.addEventListener("click", () => {
  generateBtn.classList.add("spinning");

  setTimeout(() => {
    generateBtn.classList.remove("spinning");
  }, 500);

  generatePassword();
});

copyBtn.addEventListener("click", copyPassword);

generatePassword();