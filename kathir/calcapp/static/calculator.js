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
