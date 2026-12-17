function runCaesar() {
    const text = document.getElementById('caesarText').value;
    let key = parseInt(document.getElementById('caesarKey').value, 10);
    const mode = document.getElementById('caesarMode').value;
    const res = document.getElementById('caesarRes');

    if (isNaN(key) || key < 1 || key > 25) {
        res.textContent = 'Ключ должен быть от 1 до 25!';
        return;
    }

    if (mode === 'dec') key = 26 - key;

    let out = '';

    for (let i = 0; i < text.length; i++) {
        let code = text.charCodeAt(i);

        if (code >= 65 && code <= 90) {
            out += String.fromCharCode(((code - 65 + key) % 26) + 65);
        } else if (code >= 97 && code <= 122) {
            out += String.fromCharCode(((code - 97 + key) % 26) + 97);
        } else {
            out += text[i];
        }
    }

    res.textContent = `Результат: ${out}`;
}