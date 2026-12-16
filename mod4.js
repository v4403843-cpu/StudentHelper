function runCalendar() {
    const val = document.getElementById('calDate').value;
    const res = document.getElementById('calRes');

    if (!val) {
        res.textContent = 'Выберите дату!';
        return;
    }

    const date = new Date(val);

    const days = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда',
                  'Четверг', 'Пятница', 'Суббота'];

    const startYear = new Date(date.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((date - startYear) / (1000 * 60 * 60 * 24));

    const endYear = new Date(date.getFullYear(), 11, 31);
    const daysLeft = Math.round((endYear - date) / (1000 * 60 * 60 * 24));

    res.textContent = `День недели: ${days[date.getDay()]} | ` +
                      `День в году: ${dayOfYear}-й | ` +
                      `До Нового года: ${daysLeft} дн.`;
}