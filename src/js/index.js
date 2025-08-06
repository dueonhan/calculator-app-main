function numberWithCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function removeChar(str, charToRemove) {
  return str.split(charToRemove).join("");
}

let currentValue = "";

//thema 1
function resultBtn() {
  const display = document.querySelector(".display");
  let content = display.textContent;
  content = removeChar(content, ",");

  const regex = /(\+|\-|\*|\/)/;
  const parts = content.split(regex);
  let result = 0;
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === "*" || parts[i] === "/") {
      const left = Number(parts[i - 1]);
      const right = Number(parts[i + 1]);
      result = parts[i] === "*" ? left * right : left / right;

      parts.splice(i - 1, 3, result.toString());
      i -= 2;
    }
  }

  result = Number(parts[0]);

  for (let i = 1; i < parts.length; i += 2) {
    const operator = parts[i];
    const nextNumber = Number(parts[i + 1]);

    if (operator === "+") {
      result += nextNumber;
    } else if (operator === "-") {
      result -= nextNumber;
    }
  }
  display.textContent = numberWithCommas(result);
  currentValue = result.toString();
}

function btnClick(value) {
  const display = document.querySelector(".display");

  if (/\d|\./.test(value)) {
    currentValue += value;
  } else if (/[\+\-\*\/]/.test(value)) {
    if (/[\+\-\*\/]$/.test(currentValue)) return;

    currentValue += value;
  }

  const parts = currentValue.split(/(\+|\-|\*|\/)/);
  const formatted = parts.map((part, i) => {
    if (/[\+\-\*\/]/.test(part)) return part;

    return numberWithCommas(part);
  });

  display.textContent = formatted.join("");
}

function resetBtn() {
  const display = document.querySelector(".display");
  display.textContent = "";
}

function removeBtn() {
  const display = document.querySelector(".display");
  if (display.textContent !== "undefined") {
    display.textContent = display.textContent.slice(0, -1);
  }
}

let currentValue2 = "";

//thema 2
function resultBtn2() {
  const display = document.querySelector(".display-2");
  let content = display.textContent;
  content = removeChar(content, ",");

  const regex = /(\+|\-|\*|\/)/;
  const parts = content.split(regex);
  let result = 0;
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === "*" || parts[i] === "/") {
      const left = Number(parts[i - 1]);
      const right = Number(parts[i + 1]);
      result = parts[i] === "*" ? left * right : left / right;

      parts.splice(i - 1, 3, result.toString());
      i -= 2;
    }
  }

  result = Number(parts[0]);

  for (let i = 1; i < parts.length; i += 2) {
    const operator = parts[i];
    const nextNumber = Number(parts[i + 1]);

    if (operator === "+") {
      result += nextNumber;
    } else if (operator === "-") {
      result -= nextNumber;
    }
  }
  display.textContent = numberWithCommas(result);
  currentValue2 = result.toString();
}

function btnClick2(value) {
  const display = document.querySelector(".display-2");

  if (/\d|\./.test(value)) {
    currentValue2 += value;
  } else if (/[\+\-\*\/]/.test(value)) {
    if (/[\+\-\*\/]$/.test(currentValue2)) return;

    currentValue2 += value;
  }

  const parts = currentValue2.split(/(\+|\-|\*|\/)/);
  const formatted = parts.map((part, i) => {
    if (/[\+\-\*\/]/.test(part)) return part;

    return numberWithCommas(part);
  });

  display.textContent = formatted.join("");
}

function resetBtn2() {
  const display = document.querySelector(".display-2");
  display.textContent = "";
}

function removeBtn2() {
  const display = document.querySelector(".display-2");
  if (display.textContent !== "undefined") {
    display.textContent = display.textContent.slice(0, -1);
  }
}

let currentValue3 = "";

//thema 3
function resultBtn3() {
  const display = document.querySelector(".display-3");
  let content = display.textContent;
  content = removeChar(content, ",");

  const regex = /(\+|\-|\*|\/)/;
  const parts = content.split(regex);
  let result = 0;
  for (let i = 0; i < parts.length; i++) {
    if (parts[i] === "*" || parts[i] === "/") {
      const left = Number(parts[i - 1]);
      const right = Number(parts[i + 1]);
      result = parts[i] === "*" ? left * right : left / right;

      parts.splice(i - 1, 3, result.toString());
      i -= 2;
    }
  }

  result = Number(parts[0]);

  for (let i = 1; i < parts.length; i += 2) {
    const operator = parts[i];
    const nextNumber = Number(parts[i + 1]);

    if (operator === "+") {
      result += nextNumber;
    } else if (operator === "-") {
      result -= nextNumber;
    }
  }
  display.textContent = numberWithCommas(result);
  currentValue3 = result.toString();
}

function btnClick3(value) {
  const display = document.querySelector(".display-3");

  if (/\d|\./.test(value)) {
    currentValue3 += value;
  } else if (/[\+\-\*\/]/.test(value)) {
    if (/[\+\-\*\/]$/.test(currentValue3)) return;

    currentValue3 += value;
  }

  const parts = currentValue3.split(/(\+|\-|\*|\/)/);
  const formatted = parts.map((part, i) => {
    if (/[\+\-\*\/]/.test(part)) return part;

    return numberWithCommas(part);
  });

  display.textContent = formatted.join("");
}

function resetBtn3() {
  const display = document.querySelector(".display-3");
  display.textContent = "";
}

function removeBtn3() {
  const display = document.querySelector(".display-3");
  if (display.textContent !== "undefined") {
    display.textContent = display.textContent.slice(0, -1);
  }
}

//mode change

document.addEventListener("DOMContentLoaded", () => {
  const modeBtns = document.querySelectorAll(".mode-btn");
  const roundCircle = document.querySelector(".round-circle");

  const positions = ["15%", "50%", "85%"];

  modeBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      roundCircle.style.left = positions[index];
      document.body.setAttribute("data-mode", btn.dataset.mode);

      if (index === 1) {
      } else if (index === 2) {
      } else if (index === 3) {
      }
    });
  });
});

const allModeBtns = document.querySelectorAll(".mode-btn");

allModeBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const carContainer = btn.closest(".car-container");

    const modes1 = document.querySelector("div.car-container.thema-1");
    const modes2 = document.querySelector("div.car-container.thema-2");
    const modes3 = document.querySelector("div.car-container.thema-3");

    if (btn.dataset.mode === "1") {
      modes1.style.display = "block";
      modes2.style.display = "none";
      modes3.style.display = "none";
    } else if (btn.dataset.mode === "2") {
      modes2.style.display = "block";
      modes1.style.display = "none";
      modes3.style.display = "none";
    } else if (btn.dataset.mode === "3") {
      modes3.style.display = "block";
      modes1.style.display = "none";
      modes2.style.display = "none";
    }

    const visibleTheme = document.querySelector(
      ".car-container:not([style*='display: none'])"
    );

    const themeBox =
      visibleTheme.querySelector(".modes-1") ||
      visibleTheme.querySelector(".modes-2") ||
      visibleTheme.querySelector(".modes-3");

    const roundCircle = themeBox.querySelector(".round-circle");
    const localBtns = themeBox.querySelectorAll(".mode-btn");
    const localIndex = Array.from(localBtns).findIndex(
      (b) => b.dataset.mode === btn.dataset.mode
    );

    const positions = ["15%", "50%", "85%"];
    roundCircle.style.left = positions[localIndex];

    document.body.setAttribute("data-mode", btn.dataset.mode);
  });
});
