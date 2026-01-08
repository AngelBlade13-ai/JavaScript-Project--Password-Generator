let lowerChars = "abcdefghijklmnopqrstuvwxyz";
let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numbers = "0123456789";
let symbols = "!@#$%^&*()_+{};~?,./";

function generatePass() {
  let length = parseInt(document.querySelector("#length").value);
  let useUpper = document.querySelector("#uppercase").checked;
  let useNumbers = document.querySelector("#numbers").checked;
  let useSymbols = document.querySelector("#symbols").checked;
  let password = "";
  let charSet = "";

  charSet += lowerChars;
  if (useUpper) {
    charSet += upperChars;
  }
  if (useNumbers) {
    charSet += numbers;
  }
  if (useSymbols) {
    charSet += symbols;
  }
  for (let i = 0; i < length; i++) {
    let randomIndex = Math.floor(Math.random() * charSet.length);
    password += charSet[randomIndex];
  }
  document.querySelector("#password").value = password;
}
document.querySelector("#generate").addEventListener("click", generatePass);
