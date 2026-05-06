// Безпечне отримання даних з нод
function safeAll(nodeName) {
    try {
        return $node[nodeName]?.runIndex !== undefined
            ? $(nodeName).all()
            : [];
    } catch (_) {
        return [];
    }
}

const weatherItems = safeAll('Fetch Weather');
const ratesItems = safeAll('Fetch Exchange Rates');
const rssItems = safeAll('RSS Read');
const rss1Items = safeAll('RSS Read1');
const htmlItems = safeAll('HTML');

// Погода
const w = weatherItems[0]?.json;
const weather = w
    ? `${w.weather[0].description}, ${Math.round(w.main.temp)}°C, вітер ${w.wind.speed} м/с`
    : 'немає даних';

// Курси
const rates = ratesItems
    .filter(i => ['USD', 'EUR', 'PLN'].includes(i.json.cc))
    .map(i => `${i.json.cc}: ${i.json.rate} грн`)
    .join('\n');

// RSS новини
const news = [...rssItems, ...rss1Items]
    .slice(0, 10)
    .map(i => {
        const title = i.json.title ?? '';
        const desc = (i.json.contentSnippet ?? i.json.content ?? '')
            .replace(/\n/g, ' ')
            .substring(0, 200);
        return `- ${title}\n  ${desc}`;
    })
    .join('\n');

// Telegram (HTML нода)
const telegramRaw = htmlItems[0]?.json?.[''] ?? [];
const telegram = telegramRaw
    .slice(0, 10)
    .map(t => `- ${String(t).replace(/\n/g, ' ').substring(0, 200)}`)
    .join('\n');

return [{
    json: {
        weather,
        rates: rates || 'немає даних',
        news: [news, telegram].filter(Boolean).join('\n') || 'немає новин',
        date: new Date().toLocaleDateString('uk-UA'),
    }
}];