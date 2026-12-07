# Ex.No:06 JavaScript Calculator
## Date:7-12-26
## reg no:26008603

## AIM

To design and develop a simple calculator using HTML, CSS, and JavaScript to perform basic arithmetic operations such as addition, subtraction, multiplication, and division.

## ALGORITHM

1. Create an HTML page to design the calculator interface.
2. Create a display field to show the numbers and calculation results.
3. Create buttons for digits from 0 to 9 and arithmetic operators.
4. Use CSS to arrange and style the calculator buttons and display.
5. Write JavaScript functions to handle button clicks.
6. Store the entered numbers and operators in the calculator display.
7. Use JavaScript to evaluate the arithmetic expression.
8. Display the calculated result on the calculator screen.
9. Provide a clear button to reset the calculator.
10. Test the calculator with different arithmetic operations.

## PROGRAM
```
calculator.css

@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

:root {
  color-scheme: dark;
  --ink: #f5f7fb;
  --muted: #a2aec1;
  --surface: #172337;
  --surface-raised: #202e43;
  --line: rgba(225, 234, 248, .09);
  --accent: #a9efc3;
  --accent-ink: #12271a;
  --warm: #ffba8b;
  font-family: 'DM Sans', system-ui, sans-serif;
}

* { box-sizing: border-box; }

body {
  min-width: 320px;
  min-height: 100vh;
  margin: 0;
  color: var(--ink);
  background:
    radial-gradient(ellipse at 17% 14%, rgba(63, 107, 105, .22), transparent 34rem),
    radial-gradient(ellipse at 85% 74%, rgba(97, 91, 128, .16), transparent 31rem),
    #101827;
}

button { font: inherit; }

.page-shell {
  width: min(1120px, calc(100% - 48px));
  min-height: 100vh;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.topbar {
  min-height: 90px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--line);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--ink);
  font: 800 18px/1 'Manrope', sans-serif;
  letter-spacing: -.7px;
  text-decoration: none;
}

.brand img { filter: drop-shadow(0 5px 16px rgba(169, 239, 195, .18)); }
.brand-light { color: var(--accent); }
.topbar-note { color: var(--muted); font-size: 13px; }
.status-dot { display: inline-block; width: 7px; height: 7px; margin: 0 8px 1px 0; border-radius: 50%; background: var(--accent); box-shadow: 0 0 12px rgba(169,239,195,.65); }

.workspace {
  flex: 1;
  display: grid;
  grid-template-columns: minmax(250px, 1fr) minmax(340px, 420px);
  align-items: center;
  gap: clamp(40px, 8vw, 112px);
  padding: 54px 0 44px;
}

.intro { position: relative; align-self: center; padding: 5px 0 118px; }
.eyebrow, .card-kicker { margin: 0; color: var(--accent); font-size: 11px; font-weight: 700; letter-spacing: 1.6px; }
h1 { margin: 18px 0 16px; font: 800 clamp(43px, 6vw, 65px)/1.08 'Manrope', sans-serif; letter-spacing: -3.4px; }
h1 span { color: var(--accent); }
.intro-copy { max-width: 380px; margin: 0; color: #b2bdce; font-size: 15px; line-height: 1.75; }
.feature-list { display: grid; gap: 12px; margin-top: 29px; color: #d2d9e4; font-size: 13px; }
.feature-check { margin-right: 7px; color: var(--accent); font-weight: 700; }

.math-art { position: absolute; left: 3px; bottom: -17px; width: 290px; height: 120px; overflow: hidden; opacity: .86; }
.math-orbit { position: absolute; border: 1px solid rgba(169,239,195,.20); border-radius: 50%; transform: rotate(-16deg); }
.orbit-one { left: 0; top: 14px; width: 245px; height: 78px; }
.orbit-two { left: 34px; top: 29px; width: 245px; height: 78px; }
.float-symbol { position: absolute; color: #d8f3e1; font: 500 30px 'DM Mono', monospace; }
.symbol-plus { left: 37px; top: 0; color: var(--warm); }
.symbol-equals { left: 205px; top: 67px; font-size: 26px; }
.symbol-dot { left: 129px; top: 76px; color: var(--warm); }
.art-caption { position: absolute; left: 85px; top: 24px; color: #aab6c8; font-size: 10px; line-height: 1.45; letter-spacing: .2px; }
.art-caption strong { color: #edf4f0; font-size: 12px; }

.calculator-card {
  padding: 25px;
  border: 1px solid rgba(234, 241, 251, .12);
  border-radius: 26px;
  background: linear-gradient(150deg, rgba(31, 47, 67, .96), rgba(20, 31, 47, .98));
  box-shadow: 0 24px 70px rgba(0, 0, 0, .32), inset 0 1px rgba(255,255,255,.04);
}

.card-heading { display: flex; align-items: center; justify-content: space-between; padding: 0 2px 21px; }
.card-kicker { color: #8d9cb0; font-size: 9px; letter-spacing: 1.45px; }
.card-heading h2 { margin: 6px 0 0; font: 700 18px 'Manrope', sans-serif; letter-spacing: -.3px; }
.card-mark { width: 38px; height: 38px; display: grid; place-items: center; border: 1px solid rgba(169,239,195,.17); border-radius: 13px; color: var(--accent); background: rgba(169,239,195,.07); font: 500 20px 'DM Mono', monospace; }

.display {
  min-height: 126px;
  margin-bottom: 15px;
  padding: 19px 18px 16px;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: space-between;
  overflow: hidden;
  border: 1px solid rgba(235,243,255,.055);
  border-radius: 17px;
  background: #101a29;
}

.display-expression { width: 100%; min-height: 17px; overflow: hidden; color: #8290a4; font: 12px 'DM Mono', monospace; text-align: right; white-space: nowrap; text-overflow: ellipsis; }
.display-value { max-width: 100%; overflow: hidden; color: #f5f8fc; font: 500 clamp(34px, 5vw, 48px)/1 'DM Mono', monospace; letter-spacing: -2px; text-overflow: ellipsis; white-space: nowrap; }

.keypad { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.key {
  min-height: 59px;
  border: 1px solid rgba(234,241,251,.045);
  border-radius: 15px;
  color: #e8edf5;
  background: var(--surface-raised);
  box-shadow: 0 3px 0 rgba(0,0,0,.12);
  cursor: pointer;
  font: 500 19px 'DM Mono', monospace;
  transition: transform .12s ease, background .15s ease, border-color .15s ease;
  -webkit-tap-highlight-color: transparent;
}

.key:hover { border-color: rgba(234,241,251,.15); background: #2a3a51; }
.key:active { transform: translateY(2px); box-shadow: none; }
.key:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.key-utility { color: #c6d0df; background: #29374a; font: 600 14px 'DM Sans', sans-serif; }
.key-operator { color: var(--accent); background: rgba(169,239,195,.10); font-size: 23px; }
.key-operator:hover { background: rgba(169,239,195,.18); }
.key-zero { grid-column: span 2; text-align: left; padding-left: 25px; }
.key-equals { color: var(--accent-ink); background: var(--accent); font-size: 24px; font-weight: 700; }
.key-equals:hover { background: #c2f5d3; }
.keyboard-hint { margin: 17px 2px 0; color: #8491a4; font-size: 10px; text-align: center; }
kbd { padding: 2px 5px; border: 1px solid rgba(232,237,245,.12); border-radius: 4px; color: #cad3df; background: rgba(255,255,255,.04); font: 10px 'DM Mono', monospace; }

.footer { min-height: 59px; display: flex; align-items: center; justify-content: center; gap: 12px; border-top: 1px solid var(--line); color: #8491a4; font-size: 11px; }
.footer-separator { color: var(--accent); font-size: 10px; }

@media (max-width: 760px) {
  .page-shell { width: min(480px, calc(100% - 32px)); }
  .topbar { min-height: 72px; }
  .topbar-note { font-size: 11px; }
  .workspace { grid-template-columns: 1fr; gap: 23px; padding: 35px 0 30px; }
  .intro { padding: 0; }
  h1 { margin: 14px 0 10px; font-size: clamp(40px, 11vw, 54px); }
  .intro-copy { font-size: 14px; }
  .feature-list { grid-template-columns: 1fr 1fr; gap: 8px 12px; margin-top: 17px; font-size: 11px; }
  .feature-list span:last-child { grid-column: 1 / -1; }
  .math-art { display: none; }
  .calculator-card { padding: 20px; border-radius: 22px; }
  .keypad { gap: 8px; }
  .key { min-height: 56px; border-radius: 13px; }
  .footer { min-height: 48px; font-size: 10px; }
}

@media (max-width: 370px) {
  .page-shell { width: calc(100% - 24px); }
  .calculator-card { padding: 16px; }
  .key { min-height: 52px; }
  .keypad { gap: 7px; }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
}

calcultor.js
(() => {
  const display = document.querySelector('#display');
  const expression = document.querySelector('#expression');
  const keypad = document.querySelector('.keypad');

  let current = '0';
  let accumulator = null;
  let pendingOperator = null;
  let replaceCurrent = false;
  let errorState = false;

  const symbols = { '+': '+', '-': '−', '*': '×', '/': '÷' };

  function tidy(value) {
    if (!Number.isFinite(value)) return 'Error';
    const rounded = Number.parseFloat(value.toPrecision(11));
    return String(Object.is(rounded, -0) ? 0 : rounded);
  }

  function render() {
    display.textContent = current;
    expression.textContent = pendingOperator && accumulator !== null
      ? `${tidy(accumulator)} ${symbols[pendingOperator]}`
      : (expression.textContent || '\u00a0');
    display.title = current;
  }

  function clear() {
    current = '0';
    accumulator = null;
    pendingOperator = null;
    replaceCurrent = false;
    errorState = false;
    expression.textContent = '\u00a0';
    render();
  }

  function enterDigit(digit) {
    if (errorState) clear();
    if (replaceCurrent) {
      current = digit;
      replaceCurrent = false;
    } else if (current === '0') {
      current = digit;
    } else if (current === '-0') {
      current = `-${digit}`;
    } else if (current.replace('-', '').length < 13) {
      current += digit;
    }
    render();
  }

  function enterDecimal() {
    if (errorState) clear();
    if (replaceCurrent) {
      current = '0.';
      replaceCurrent = false;
    } else if (!current.includes('.')) {
      current += '.';
    }
    render();
  }

  function calculate(left, right, operator) {
    switch (operator) {
      case '+': return left + right;
      case '-': return left - right;
      case '*': return left * right;
      case '/': return right === 0 ? NaN : left / right;
      default: return right;
    }
  }

  function chooseOperator(operator) {
    if (errorState) clear();
    const value = Number(current);
    if (pendingOperator && accumulator !== null && !replaceCurrent) {
      const result = calculate(accumulator, value, pendingOperator);
      current = tidy(result);
      if (current === 'Error') {
        showError();
        return;
      }
      accumulator = Number(current);
    } else if (accumulator === null || !pendingOperator) {
      accumulator = value;
    }
    pendingOperator = operator;
    replaceCurrent = true;
    expression.textContent = `${tidy(accumulator)} ${symbols[operator]}`;
    render();
  }

  function equals() {
    if (!pendingOperator || accumulator === null || errorState) return;
    const left = accumulator;
    const right = Number(current);
    const operator = pendingOperator;
    const result = tidy(calculate(left, right, operator));
    if (result === 'Error') {
      showError();
      return;
    }
    expression.textContent = `${tidy(left)} ${symbols[operator]} ${tidy(right)} =`;
    current = result;
    accumulator = null;
    pendingOperator = null;
    replaceCurrent = true;
    render();
  }

  function showError() {
    current = 'Error';
    accumulator = null;
    pendingOperator = null;
    replaceCurrent = true;
    errorState = true;
    expression.textContent = 'Cannot divide by zero';
    render();
  }

  function doAction(action) {
    if (action === 'clear') return clear();
    if (action === 'decimal') return enterDecimal();
    if (action === 'equals') return equals();
    if (errorState) clear();
    if (action === 'sign') {
      if (current !== '0') current = current.startsWith('-') ? current.slice(1) : `-${current}`;
    } else if (action === 'percent') {
      current = tidy(Number(current) / 100);
      replaceCurrent = false;
    } else if (action === 'backspace' && !replaceCurrent) {
      current = current.length > 1 ? current.slice(0, -1) : '0';
      if (current === '-') current = '0';
    }
    render();
  }

  keypad.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.number !== undefined) enterDigit(button.dataset.number);
    else if (button.dataset.operator) chooseOperator(button.dataset.operator);
    else if (button.dataset.action) doAction(button.dataset.action);
  });

  document.addEventListener('keydown', (event) => {
    if (/^[0-9]$/.test(event.key)) return enterDigit(event.key);
    if (event.key === '.' || event.key === ',') return enterDecimal();
    if (['+', '-', '*', '/'].includes(event.key)) return chooseOperator(event.key);
    if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      return equals();
    }
    if (event.key === 'Escape') return clear();
    if (event.key === 'Backspace') return doAction('backspace');
    if (event.key === '%') return doAction('percent');
  });

  render();
})();


index.html

  <!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#111a2a">
  <title>Everyday Calculator</title>
  <link rel="icon" href="calculator-mark.svg" type="image/svg+xml">
  <link rel="stylesheet" href="calculator.css">
  <script src="calculator.js" defer></script>
</head>
<body>
  <main class="page-shell">
    <header class="topbar">
      <a class="brand" href="#calculator" aria-label="Everyday Calculator home">
        <img src="calculator-mark.svg" alt="" width="46" height="46">
        <span>everyday<span class="brand-light">.calc</span></span>
      </a>
      <span class="topbar-note"><span class="status-dot"></span> Ready when you are</span>
    </header>

    <section class="workspace" id="calculator" aria-labelledby="page-title">
      <div class="intro">
        <p class="eyebrow">A little clarity, one number at a time</p>
        <h1 id="page-title">Simple math.<br><span>Clear mind.</span></h1>
        <p class="intro-copy">A calm space for the everyday calculations. Tap a key or use your keyboard.</p>
        <div class="feature-list" aria-label="Calculator features">
          <span><span class="feature-check">✓</span> Four basic operations</span>
          <span><span class="feature-check">✓</span> Keyboard friendly</span>
          <span><span class="feature-check">✓</span> Works on any screen</span>
        </div>
        <div class="math-art" aria-hidden="true">
          <div class="math-orbit orbit-one"></div>
          <div class="math-orbit orbit-two"></div>
          <span class="float-symbol symbol-plus">+</span>
          <span class="float-symbol symbol-equals">=</span>
          <span class="float-symbol symbol-dot">·</span>
          <div class="art-caption">make room for<br><strong>good ideas</strong></div>
        </div>
      </div>

      <div class="calculator-card" aria-label="Calculator">
        <div class="card-heading">
          <div>
            <p class="card-kicker">BASIC CALCULATOR</p>
            <h2>Your numbers</h2>
          </div>
          <span class="card-mark" aria-hidden="true">÷</span>
        </div>

        <div class="display" aria-live="polite" aria-atomic="true">
          <div class="display-expression" id="expression" aria-label="Expression">&nbsp;</div>
          <output class="display-value" id="display" aria-label="Display">0</output>
        </div>

        <div class="keypad" role="group" aria-label="Calculator keys">
          <button class="key key-utility" type="button" data-action="clear" aria-label="Clear all">AC</button>
          <button class="key key-utility" type="button" data-action="sign" aria-label="Change sign">+/−</button>
          <button class="key key-utility" type="button" data-action="percent" aria-label="Percent">%</button>
          <button class="key key-operator" type="button" data-operator="/" aria-label="Divide">÷</button>

          <button class="key" type="button" data-number="7">7</button>
          <button class="key" type="button" data-number="8">8</button>
          <button class="key" type="button" data-number="9">9</button>
          <button class="key key-operator" type="button" data-operator="*" aria-label="Multiply">×</button>

          <button class="key" type="button" data-number="4">4</button>
          <button class="key" type="button" data-number="5">5</button>
          <button class="key" type="button" data-number="6">6</button>
          <button class="key key-operator" type="button" data-operator="-" aria-label="Subtract">−</button>

          <button class="key" type="button" data-number="1">1</button>
          <button class="key" type="button" data-number="2">2</button>
          <button class="key" type="button" data-number="3">3</button>
          <button class="key key-operator" type="button" data-operator="+" aria-label="Add">+</button>

          <button class="key key-zero" type="button" data-number="0">0</button>
          <button class="key" type="button" data-action="decimal" aria-label="Decimal point">.</button>
          <button class="key key-equals" type="button" data-action="equals" aria-label="Equals">=</button>
        </div>
        <p class="keyboard-hint">Tip: press <kbd>Enter</kbd> for equals and <kbd>Esc</kbd> to clear</p>
      </div>
    </section>

    <footer class="footer">
      <span>Made for everyday math</span>
      <span class="footer-separator" aria-hidden="true">✦</span>
      <span>Take it one step at a time</span>
    </footer>
  </main>
</body>
</html>

```  


## OUTPUT

![alt text](2967cf1c-f8d8-4eb4-9fed-25bf0c5f9339.png)

![alt text](<Screenshot 2026-12-07 233255.png>)

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.

## RESULT

Thus, a JavaScript-based calculator was successfully designed and developed to perform basic arithmetic operations using HTML, CSS, and JavaScript.
