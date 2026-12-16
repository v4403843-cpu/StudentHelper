function runCalculator() {
    const a = parseFloat(document.getElementById('calcA').value);
    const b = parseFloat(document.getElementById('calcB').value);
    const op = document.getElementById('calcOp').value;
    const res = document.getElementById('calcRes');

    if (isNaN(a) || isNaN(b)) { res.textContent = "Ошибка: введите оба числа!"; return; } // если хотя бы одно поле не число — выходим с ошибкой
    if (op === '/' && b === 0) { res.textContent = "Ошибка: деление на ноль!"; return; } //Отдельная проверка деления на ноль (иначе получим Infinity)

    let ans = 0;
    if (op === '+') ans = a + b;
    if (op === '-') ans = a - b;
    if (op === '*') ans = a * b;
    if (op === '/') ans = +(a / b).toFixed(4); // toFixed возвращает строку, + превращает обратно в число

    res.textContent = `Результат: ${a} ${op} ${b} = ${ans}`;
}
