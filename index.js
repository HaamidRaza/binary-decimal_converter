const num = document.querySelector("#number");
const btn = document.querySelector("button");
const p = document.getElementById("ans");
const options = document.querySelector("select");

const binaryToDecimal = (binary) => {
  binary = String(binary);
  let decimal = 0;
  const n = binary.length;
  for (let i = 0; i < n; i++) {
    const digit = parseInt(binary[n - i - 1]);
    decimal += digit * Math.pow(2, i);
  }
  return decimal;
};

const decimalToBinary = (decimal) => {
  let binary = "";
  while (decimal > 0) {
    binary = (decimal % 2) + binary;
    decimal = Math.floor(decimal / 2);
  }
  return binary;
};

btn.addEventListener("click", () => {
  if (!num.value) {
    p.innerText = "Enter A Valid Number";
    return;
  }
  if (options.value == "decimalToBinary") {
    if(num.value<0){
        p.innerText = "Enter A Valid Number";
        return;
    }
    p.innerText = decimalToBinary(num.value);
  } else {
    for (let ch of num.value) {
      if (ch !== "0" && ch !== "1") {
        p.innerText = "Binary digits range from 0 to 1";
        return;
      }
    }
    p.innerText = binaryToDecimal(num.value);
  }
});
