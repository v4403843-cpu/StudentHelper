function runNumToText() {
    const n = parseInt(document.getElementById('numInput').value, 10);
    const res = document.getElementById('numRes');

    if (isNaN(n) || n < 0 || n > 99) {
        res.textContent = 'Введите число от 0 до 99!';
        return;
    }

    const units = ['ноль', 'один', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять'];
    const teens = ['десять', 'одиннадцать', 'двенадцать', 'тринадцать', 'четырнадцать',
                   'пятнадцать', 'шестнадцать', 'семнадцать', 'восемнадцать', 'девятнадцать'];
    const tens  = ['', '', 'двадцать', 'тридцать', 'сорок', 'пятьдесят',
                   'шестьдесят', 'семьдесят', 'восемьдесят', 'девяносто'];

    let text = '';

    if (n < 10) {
        text = units[n];
    } else if (n < 20) {
        text = teens[n - 10];
    } else {
        text = tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + units[n % 10] : '');
    }
    res.textContent = `Прописью: ${text}`;
}
