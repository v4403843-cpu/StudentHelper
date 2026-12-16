function runStrings() {
    const s1 = document.getElementById('str1').value;
    const s2 = document.getElementById('str2').value;
    const res = document.getElementById('strRes');
    const eq = (s1 === s2) ? 'Строки полностью совпадают.' : 'Строки различаются.';
    const vowels = s1.match(/[аеёиоуыэюяaeiouy]/gi);
    const count = vowels ? vowels.length : 0;
    res.textContent = `${eq} | Гласных в первой строке: ${count} | Длина 1-й строки: ${s1.length}`;
}