const passwordInput = document.getElementById("password");

const strengthText = document.getElementById("strengthText");
const strengthFill = document.getElementById("strengthFill");
const crackTime = document.getElementById("crackTime");

const lengthCheck = document.getElementById("lengthCheck");
const upperCheck = document.getElementById("upperCheck");
const lowerCheck = document.getElementById("lowerCheck");
const numberCheck = document.getElementById("numberCheck");
const symbolCheck = document.getElementById("symbolCheck");

const warningMessage = document.getElementById("warningMessage");
const commonResult = document.getElementById("commonResult");

/* =========================
   LIVE PASSWORD CHECK
========================= */
passwordInput.addEventListener("input", updateStrength);

function updateStrength() {
    const password = passwordInput.value;

    const validLength = password.length >= 8 && password.length <= 32;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    lengthCheck.innerHTML = validLength ? "☑ 8 - 32 Characters" : "✖ 8 - 32 Characters";
    lengthCheck.style.color = validLength ? "#00f2fe" : "#ff4d4d";

    upperCheck.innerHTML = hasUpper ? "☑ Uppercase Letter" : "✖ Uppercase Letter";
    upperCheck.style.color = hasUpper ? "#00f2fe" : "#ff4d4d";

    lowerCheck.innerHTML = hasLower ? "☑ Lowercase Letter" : "✖ Lowercase Letter";
    lowerCheck.style.color = hasLower ? "#00f2fe" : "#ff4d4d";

    numberCheck.innerHTML = hasNumber ? "☑ Number" : "✖ Number";
    numberCheck.style.color = hasNumber ? "#00f2fe" : "#ff4d4d";

    symbolCheck.innerHTML = hasSymbol ? "☑ Symbol" : "✖ Symbol";
    symbolCheck.style.color = hasSymbol ? "#00f2fe" : "#ff4d4d";

    let score = 0;
    if(validLength) score++;
    if(hasUpper) score++;
    if(hasLower) score++;
    if(hasNumber) score++;
    if(hasSymbol) score++;

    if(password.length === 0){
        strengthText.innerHTML = "Strength: -";
        strengthText.style.color = "#e5dbf5";
        strengthFill.style.width = "0%";
        crackTime.innerHTML = "Estimated Crack Time: -";
        warningMessage.innerHTML = "";
        commonResult.innerHTML = "";
        return;
    }

    if(score <= 2){
        strengthText.innerHTML = "Strength: Weak";
        strengthText.style.color = "#ff4d4d";
        strengthFill.style.width = "33%";
        strengthFill.style.backgroundColor = "#ff4d4d";
        crackTime.innerHTML = "Estimated Crack Time: Less than 1 Minute";
    }
    else if(score <= 4){
        strengthText.innerHTML = "Strength: Medium";
        strengthText.style.color = "#ffa500";
        strengthFill.style.width = "66%";
        strengthFill.style.backgroundColor = "#ffa500";
        crackTime.innerHTML = "Estimated Crack Time: Few Days";
    }
    else{
        strengthText.innerHTML = "Strength: Strong";
        strengthText.style.color = "#00f2fe";
        strengthFill.style.width = "100%";
        strengthFill.style.backgroundColor = "#00f2fe";
        crackTime.innerHTML = "Estimated Crack Time: 100+ Years";
    }

    warningMessage.innerHTML = "";
    commonResult.innerHTML = "";
}

/* =========================
   CHECK PASSWORD BUTTON
========================= */
document.getElementById("checkPasswordBtn").addEventListener("click", function(){
    const password = passwordInput.value;

    const validLength = password.length >= 8 && password.length <= 32;
    const hasUpper = /[A-Z]/.test(password);
    const hasLower = /[a-z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    const allConditionsMet = validLength && hasUpper && hasLower && hasNumber && hasSymbol;

    if(!allConditionsMet){
        warningMessage.innerHTML = "⚠ Password does not satisfy all security requirements.";
        warningMessage.style.color = "#ff4d4d";
        commonResult.innerHTML = "";
        return;
    }

    warningMessage.innerHTML = "✅ Password satisfies all security requirements.";
    warningMessage.style.color = "#00f2fe";

    const commonPatterns = ["password", "admin", "welcome", "qwerty", "123456", "123123", "1122", "pass@123", "abc123"];
    let commonFound = false;
    const lowerPassword = password.toLowerCase();

    for(let pattern of commonPatterns){
        if(lowerPassword.includes(pattern)){
            commonFound = true;
            break;
        }
    }

    if(commonFound){
        commonResult.innerHTML = "⚠ Common password pattern detected.";
        commonResult.style.color = "#ff4d4d";
    }
    else{
        commonResult.innerHTML = "✅ Password not found in common password list.";
        commonResult.style.color = "#00f2fe";
    }
});

/* =========================
   SHOW / HIDE PASSWORD
========================= */
document.getElementById("togglePassword").addEventListener("click", function(){
    if(passwordInput.type === "password"){
        passwordInput.type = "text";
    }else{
        passwordInput.type = "password";
    }
});

/* =========================
   COPY PASSWORD INPUT
========================= */
document.getElementById("copyPasswordInput").addEventListener("click", function(){
    if(!passwordInput.value) return;
    navigator.clipboard.writeText(passwordInput.value);
});

/* =========================
   DYNAMIC GENERATOR ENGINE
========================= */
const slider = document.getElementById("lengthSlider");
const lengthValue = document.getElementById("lengthValue");

function suggestPassword() {
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+-=";

    // Check custom checked state arrays
    let allowedChars = "";
    let password = "";

    if(document.getElementById("uppercase").checked) { allowedChars += upper; password += upper[Math.floor(Math.random()*upper.length)]; }
    if(document.getElementById("lowercase").checked) { allowedChars += lower; password += lower[Math.floor(Math.random()*lower.length)]; }
    if(document.getElementById("numbers").checked) { allowedChars += numbers; password += numbers[Math.floor(Math.random()*numbers.length)]; }
    if(document.getElementById("symbols").checked) { allowedChars += symbols; password += symbols[Math.floor(Math.random()*symbols.length)]; }

    if(allowedChars === "") {
        allowedChars = lower + numbers;
        password += lower[Math.floor(Math.random()*lower.length)];
    }

    const length = parseInt(slider.value);
    const startLen = password.length;

    for(let i = startLen; i < length; i++){
        password += allowedChars[Math.floor(Math.random()*allowedChars.length)];
    }

    password = password.split('').sort(() => Math.random() - 0.5).join('');

    // Field Update Nodes
    document.getElementById("generatedPassword").value = password;
    passwordInput.value = password;
    
    // Live Diagnostics Synchronization
    updateStrength();
}

// ⚡ SLIDER AUTOMATION: Slide hote hi character auto-change honge
slider.addEventListener("input", function(){
    lengthValue.innerHTML = slider.value;
    suggestPassword(); // Instant creation loop triggered
});

// Button triggers standard execution
document.getElementById("suggestBtn").addEventListener("click", suggestPassword);

// Checkbox matrix re-evaluation triggers
document.querySelectorAll(".options input").forEach(box => {
    box.addEventListener("change", suggestPassword);
});

/* =========================
   COPY GENERATED PASSWORD
========================= */
document.getElementById("copyBtn").addEventListener("click", function(){
    const generated = document.getElementById("generatedPassword").value;
    if(!generated) return;

    navigator.clipboard.writeText(generated);
    document.getElementById("copyMessage").innerHTML = "✅ Password copied successfully.";
    setTimeout(() => {
        document.getElementById("copyMessage").innerHTML = "";
    }, 2000);
});