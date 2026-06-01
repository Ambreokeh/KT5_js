//задача 1
let phones = ['590.423.4568', '650.124.7234', '650.507.9879', '011.44.1343.529268', '011.44.1344.478968', '011.44.1644.429267', '11.44.1343.52', '11.44.1643.52'];
let res1 = [];
for (let i = 0; i < phones.length; i++) {
    let idx = phones[i].lastIndexOf('.');
    res1.push(phones[i].slice(0, idx + 1) + '****');
}
console.log(res1);
//задача 2
let cards = ['4000 0012 0056 9499', '4000 0013 5456 7379', '4000 0014 1456 9869', '4000 0015 3466 7859', '4000 0016 3556 6899', '4000 0017 4456 4699'];
let res2 = [];
for (let i = 0; i < cards.length; i++) {
    let clean = cards[i].replace(/ /g, '');
    res2.push(clean.slice(0, 4) + '*****' + clean.slice(-4));
}
console.log(res2);
//pflfxf 3
let prices = ['Цена товара - 1200$', 'Стоимость - 500$', 'Цена не определена', '9999', 'Ценовая категория - больше 300$', 'Цена за услугу 500 EUR', '150$'];
function getInfo(arr) {
    let c1 = 0;
    let c2 = 0;
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].startsWith('Цена')) c1++;
        if (arr[i].endsWith('$')) c2++;
    }
    return [c1, c2];
}
console.log(getInfo(prices));
//задача 4 
function kingSayd(str) {
    if (str.startsWith('Король сказал:')) {
        console.log(str);
    } else {
        console.log('Король сказал: ' + str);
    }
}
kingSayd('сегодня хорошая погода');
//5
function iIstFridayToday() {
    let day = new Date().getDay();
    let n = (5 - day + 7) % 7;
    if (n === 0) {
        console.log('Сегодня пятница');
    } else if (n === 6) {
        console.log('Пятница была вчера');
    } else if (n === 1) {
        console.log('Завтра пятница!');
    } else {
        let word = 'дней';
        if (n === 1) word = 'день';
        else if (n >= 2 && n <= 4) word = 'дня';
        console.log('Пятница будет через ' + n + ' ' + word);
    }
}
iIstFridayToday();
