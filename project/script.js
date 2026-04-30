// Полная база данных: 12 лекарств (Душанбе и Худжанд)
const drugs = [
    {
        id: 1,
        name: "Цитрамон П",
        brand: "Обновление ПФК",
        city: "Душанбе",
        price: 8.50,
        pharmacy: "Аптека 'Гавхар', ул. Айни 45",
        img: "Цитрамон П.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Гавхар+Душанбе",
        description: {
            composition: "Ацетилсалициловая кислота, парацетамол, кофеин.",
            indications: "Головная боль, зубная боль, боли в мышцах.",
            usage: "Принимать по 1 таблетке 2-3 раза в день.",
            contra: "Язвенная болезнь, беременность, дети до 15 лет."
        }
    },
    {
        id: 2,
        name: "Арбидол",
        brand: "Фармстандарт",
        city: "Худжанд",
        price: 65.00,
        pharmacy: "Аптека 'Саломат', пр. Сомони 12",
        img: "Арбидол.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Саломат+Худжанд",
        description: {
            composition: "Умифеновир 100 мг.",
            indications: "Профилактика и лечение гриппа А и В, ОРВИ.",
            usage: "По 200 мг 4 раза в сутки в течение 5 дней.",
            contra: "Детский возраст до 6 лет."
        }
    },
    {
        id: 3,
        name: "Но-Шпа",
        brand: "Sanofi",
        city: "Душанбе",
        price: 38.00,
        pharmacy: "Аптека 'Сифат Фарма', ул. Рудаки 20",
        img: "Но-Шпа.png",
        map: "https://www.google.com/maps/search/?api=1&query=Сифат+Фарма+Душанбе",
        description: {
            composition: "Дротаверина гидрохлорид 40 мг.",
            indications: "Спазмы в животе, головная боль напряжения.",
            usage: "Взрослым по 1-2 таблетки 2-3 раза в сутки.",
            contra: "Тяжелая печеночная или почечная недостаточность."
        }
    },
    {
        id: 4,
        name: "Парацетамол",
        brand: "Renewal",
        city: "Худжанд",
        price: 5.00,
        pharmacy: "Аптека 'Сино', ул. Ленина 5",
        img: "Парацетамол.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Сино+Худжанд",
        description: {
            composition: "Парацетамол 500 мг.",
            indications: "Жар, умеренные боли различного происхождения.",
            usage: "Внутрь по 500 мг до 4 раз в сутки.",
            contra: "Тяжелые нарушения функции печени."
        }
    },
    {
        id: 5,
        name: "Мезим Форте",
        brand: "Berlin-Chemie",
        city: "Душанбе",
        price: 45.00,
        pharmacy: "Аптека 'Дармон', ул. Карабаева 15",
        img: "Мезим форте.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Дармон+Душанбе",
        description: {
            composition: "Панкреатин (ферменты поджелудочной железы).",
            indications: "Улучшение пищеварения, тяжесть в животе после еды.",
            usage: "1-2 таблетки во время еды, не разжевывая.",
            contra: "Острый панкреатит."
        }
    },
    {
        id: 6,
        name: "Ибупрофен",
        brand: "Борисовский ЗМП",
        city: "Худжанд",
        price: 12.00,
        pharmacy: "Аптека 'Марказ', ул. Рифъат Ходжиев 2",
        img: "Ибупрофен.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Марказ+Худжанд",
        description: {
            composition: "Ибупрофен 200 мг.",
            indications: "Зубная боль, невралгия, боли в спине, лихорадка.",
            usage: "По 1 таблетке 3-4 раза в день после еды.",
            contra: "Аспириновая астма, язва желудка в фазе обострения."
        }
    },
    {
        id: 7,
        name: "Терафлю Экстра",
        brand: "GSK",
        city: "Душанбе",
        price: 14.00,
        pharmacy: "Аптека 'Шифо', ул. Маяковского 1",
        img: "Терафлю Экстра.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Шифо+Душанбе",
        description: {
            composition: "Парацетамол, фенирамин, фенилэфрин.",
            indications: "Симптомы гриппа и простуды: озноб, насморк, температура.",
            usage: "Содержимое пакета растворить в стакане горячей воды.",
            contra: "Сахарный диабет, тяжелые болезни сердца."
        }
    },
    {
        id: 8,
        name: "Супрастин",
        brand: "Egis",
        city: "Худжанд",
        price: 32.00,
        pharmacy: "Аптека 'Нури Шифо', 12-й мкр",
        img: "Супрастин.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Нури+Шифо+Худжанд",
        description: {
            composition: "Хлоропирамин 25 мг.",
            indications: "Аллергия, кожный зуд, крапивница, отек Квинке.",
            usage: "Взрослым по 1 таблетке 3-4 раза в день во время еды.",
            contra: "Глаукома, аденома простаты, приступ астмы."
        }
    },
    {
        id: 9,
        name: "Линекс",
        brand: "Sandoz",
        city: "Душанбе",
        price: 75.00,
        pharmacy: "Аптека 'Фируз', пр. Рудаки 88",
        img: "Линекс Форте.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Фируз+Душанбе",
        description: {
            composition: "Живые лиофилизированные молочнокислые бактерии.",
            indications: "Лечение и профилактика дисбактериоза.",
            usage: "По 2 капсулы 3 раза в день после еды.",
            contra: "Гиперчувствительность к компонентам препарата."
        }
    },
    {
        id: 10,
        name: "Пенталгин",
        brand: "Отисифарм",
        city: "Худжанд",
        price: 28.00,
        pharmacy: "Аптека 'Гулбахор', ул. Гагарина 14",
        img: "Пенталгин.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Гулбахор+Худжанд",
        description: {
            composition: "Парацетамол, напроксен, кофеин, дротаверин.",
            indications: "Боли в суставах, мышцах, периодические боли, простуда.",
            usage: "По 1 таблетке 1-3 раза в день.",
            contra: "Тяжелая сердечная недостаточность, язва ЖКТ."
        }
    },
    {
        id: 11,
        name: "Аскорил",
        brand: "Glenmark",
        city: "Душанбе",
        price: 52.00,
        pharmacy: "Аптека 'Зарафшон', мкр. Зарафшон",
        img: "Аскорил.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Зарафшон+Душанбе",
        description: {
            composition: "Сальбутамол, бромгексин, гвайфенезин.",
            indications: "Кашель с трудноотделяемой мокротой, бронхит.",
            usage: "Взрослым по 1 таблетке 3 раза в сутки.",
            contra: "Пороки сердца, тахикардия, глаукома."
        }
    },
    {
        id: 12,
        name: "Вольтарен Эмульгель",
        brand: "Novartis",
        city: "Худжанд",
        price: 88.00,
        pharmacy: "Аптека 'Шифобахш', ул. Камоли Худжанди",
        img: "Вольтарен.png",
        map: "https://www.google.com/maps/search/?api=1&query=Аптека+Шифобахш+Худжанд",
        description: {
            composition: "Диклофенак диэтиламин.",
            indications: "Боли в суставах, коленях, спине, воспаление тканей.",
            usage: "Наносить на кожу над областью воспаления 3-4 раза в день.",
            contra: "Повреждения кожи в месте нанесения, астма."
        }
    }
];

// Логика работы сайта (НЕ МЕНЯТЬ)
const drugsGrid = document.getElementById('drugsGrid');
const searchInput = document.getElementById('searchInput');
const citySelect = document.getElementById('citySelect');
const modal = document.getElementById('drugModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-btn');

function render(data) {
    drugsGrid.innerHTML = '';
    if(data.length === 0) {
        drugsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; margin-top: 40px;">Препаратов не найдено...</p>`;
        return;
    }
    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/200?text=Лекарство'">
            <div class="card-info">
                <h3>${item.name}</h3>
                <p style="color:#888; font-size:14px; margin-top:5px;">${item.brand}</p>
                <div class="price">${item.price} TJS</div>
                <p style="font-size: 12px; color: #777; margin-top: 10px;">📍 ${item.pharmacy}</p>
            </div>
        `;
        card.onclick = () => showDetail(item);
        drugsGrid.appendChild(card);
    });
}

function handleFilter() {
    const query = searchInput.value.toLowerCase();
    const city = citySelect.value;
    const filtered = drugs.filter(d => d.city === city && d.name.toLowerCase().includes(query));
    render(filtered);
}

function showDetail(drug) {
    modalBody.innerHTML = `
        <div class="modal-header-flex">
            <img src="${drug.img}" class="modal-img" onerror="this.src='https://via.placeholder.com/200?text=Фото'">
            <div>
                <h2 style="margin-top:0; color:var(--main-green);">${drug.name}</h2>
                <p><strong>Город:</strong> ${drug.city}</p>
                <p><strong>Аптека:</strong> ${drug.pharmacy}</p>
                <div style="font-size: 32px; font-weight: bold; color: var(--main-green); margin: 20px 0;">${drug.price} TJS</div>
                <a href="${drug.map}" target="_blank" class="btn-map">🗺️ Найти на карте Google</a>
            </div>
        </div>
        <div class="instruction-box">
            <h3 style="border-bottom: 2px solid var(--main-green); display: inline-block;">Инструкция по применению</h3>
            <h4>Состав</h4><p>${drug.description.composition}</p>
            <h4>Показания</h4><p>${drug.description.indications}</p>
            <h4>Применение</h4><p>${drug.description.usage}</p>
            <h4>Противопоказания</h4><p>${drug.description.contra}</p>
        </div>
    `;
    modal.style.display = "block";
    document.body.style.overflow = "hidden";
}

searchInput.addEventListener('input', handleFilter);
citySelect.addEventListener('change', handleFilter);
closeBtn.onclick = () => { modal.style.display = "none"; document.body.style.overflow = "auto"; };
window.onclick = (e) => { if(e.target === modal) { modal.style.display = "none"; document.body.style.overflow = "auto"; } };

render(drugs.filter(d => d.city === "Душанбе"));