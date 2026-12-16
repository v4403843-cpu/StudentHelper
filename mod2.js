function runSystems() {
    const val = document.getElementById('sysInput').value.trim();
    const mode = document.getElementById('sysMode').value;
    const res = document.getElementById('sysRes');

    if (mode === 'bin2dec') {
        if (!/^[01]+$/.test(val)) {
            res.textContent = 'Ошибка: двоичное число состоит только из 0 и 1!';
            return;
        }
        res.textContent = `Десятичное число: ${parseInt(val, 2)}`;
    } else {
        const num = parseInt(val, 10);
        if (isNaN(num) || num < 0) {
            res.textContent = 'Ошибка: введите целое неотрицательное число!';
            return;
        }
        res.textContent = `Двоичное число: ${num.toString(2)}`;
    }
}