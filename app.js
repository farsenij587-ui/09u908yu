// ===== DATA =====
const SUBJECTS = {
  math: { name: 'Математика', tag: 'math', icon: '📐' },
  literature: { name: 'Литература', tag: 'literature', icon: '📖' },
  physics: { name: 'Физика', tag: 'physics', icon: '⚡' },
  english: { name: 'Английский язык', tag: 'english', icon: '🇬🇧' },
  history: { name: 'История', tag: 'history', icon: '🏛️' },
  biology: { name: 'Биология', tag: 'biology', icon: '🧬' },
  chemistry: { name: 'Химия', tag: 'chemistry', icon: '🧪' },
  geography: { name: 'География', tag: 'geography', icon: '🌍' },
  russian: { name: 'Русский язык', tag: 'russian', icon: '✍️' },
  informatics: { name: 'Информатика', tag: 'informatics', icon: '💻' },
};

const ASSIGNMENTS = [
  {
    id: 1,
    subject: 'math',
    task_text: 'Решите систему уравнений:\n2x + 3y = 12\nx - y = 1',
    deadline: 'Завтра, 08:30',
    status: 'new',
  },
  {
    id: 2,
    subject: 'literature',
    task_text: 'Напишите сочинение-рассуждение на тему: «Образ Печорина в романе М.Ю. Лермонтова „Герой нашего времени"». Объём: 250-300 слов.',
    deadline: 'Послезавтра, 14:00',
    status: 'new',
  },
  {
    id: 3,
    subject: 'physics',
    task_text: 'Тело массой 2 кг движется со скоростью 3 м/с и сталкивается с неподвижным телом массой 1 кг. Найдите скорость тел после абсолютно неупругого удара.',
    deadline: 'Завтра, 10:15',
    status: 'new',
  },
  {
    id: 4,
    subject: 'english',
    task_text: 'Translate into English and open the brackets:\n1. If I (to know) the answer, I would tell you.\n2. She (to be) happy if she passed the exam.\n3. They would have come if they (to be) invited.',
    deadline: 'Среда, 09:00',
    status: 'new',
  },
  {
    id: 5,
    subject: 'history',
    task_text: 'Назовите основные причины падения Западной Римской империи. Укажите не менее трёх причин с кратким пояснением каждой.',
    deadline: 'Четверг, 11:30',
    status: 'new',
  },
  {
    id: 6,
    subject: 'biology',
    task_text: 'Опишите процесс фотосинтеза. Укажите исходные вещества и продукты реакции. Какую роль играет хлорофилл?',
    deadline: 'Пятница, 08:30',
    status: 'new',
  },
  {
    id: 7,
    subject: 'chemistry',
    task_text: 'Составьте уравнения реакций, расставьте коэффициенты методом электронного баланса:\nFe₂O₃ + CO → Fe + CO₂',
    deadline: 'Завтра, 14:00',
    status: 'new',
  },
  {
    id: 8,
    subject: 'informatics',
    task_text: 'Напишите программу на Python, которая определяет, является ли введённое число палиндромом. Число вводится с клавиатуры.',
    deadline: 'Послезавтра, 10:15',
    status: 'new',
  },
];

const SOLUTIONS = {
  1: {
    solution_body: 'Из второго уравнения: <code>x = y + 1</code>\nПодставляем в первое:\n<code>2(y + 1) + 3y = 12</code>\n<code>2y + 2 + 3y = 12</code>\n<code>5y = 10</code>\n<code>y = 2</code>\nТогда <code>x = 2 + 1 = 3</code>\n\n<strong>Ответ:</strong> x = 3, y = 2',
    steps: [
      'Выразим x из второго уравнения: x = y + 1',
      'Подставим выражение для x в первое уравнение',
      'Раскроем скобки: 2y + 2 + 3y = 12',
      'Приведём подобные: 5y = 10 → y = 2',
      'Найдём x: x = 2 + 1 = 3',
      'Проверка: 2·3 + 3·2 = 12 ✓ и 3 - 2 = 1 ✓',
    ],
    explain: [
      { title: 'Метод подстановки', text: 'Когда одно из уравнений легко выразить через одну переменную, метод подстановки — самый удобный. Мы выражаем x через y и подставляем в другое уравнение.' },
      { title: 'Подстановка', text: 'Из x - y = 1 получаем <code>x = y + 1</code>. Теперь везде, где есть x в первом уравнении, пишем (y + 1).' },
      { title: 'Решение линейного уравнения', text: 'После подстановки получаем уравнение с одной переменной: <code>5y = 10</code>. Делим обе части на 5 и получаем y = 2.' },
      { title: 'Обратная подстановка', text: 'Зная y = 2, подставляем обратно: <code>x = 2 + 1 = 3</code>.' },
      { title: 'Проверка', text: 'Всегда проверяйте ответ! <code>2·3 + 3·2 = 6 + 6 = 12 ✓</code> и <code>3 - 2 = 1 ✓</code>. Решение верное.' },
    ],
  },
  2: {
    solution_body: 'Печорин — центральный персонаж романа М.Ю. Лермонтова «Герой нашего времени», воплощение «лишнего человека» русской литературы.\n\nОн наделён выдающимися качествами: острым умом, силой воли, привлекательностью. Однако его таланты не находят применения в обществе, где он живёт. Печорин разочарован жизнью, скучает и ищет сильные ощущения, часто за счёт других людей.\n\nЕго эгоизм проявляется в отношениях: Бэла погибает из-за его безразличия, княжна Мери страдает от его холодной игры, Вулич становится жертвой его эксперимента над судьбой.\n\n<strong>Вывод:</strong> Печорин — трагическая фигура. Его «геройство» — в неспособности найти смысл, а вина — в нежелании искать его вне себя.',
    steps: [
      'Определить тип героя — «лишний человек»',
      'Описать положительные качества: ум, воля, харизма',
      'Показать противоречие: таланты без применения',
      'Привести примеры разрушительных поступков',
      'Сформулировать вывод о трагичности образа',
    ],
    explain: [
      { title: 'Кто такой «лишний человек»?', text: 'Это литературный тип, характерный для русской классики. Человек, который стоит выше окружающего общества, но не может реализовать себя. Он не находит места в жизни и страдает от этого.' },
      { title: 'Двойственность Печорина', text: 'С одной стороны — ум, сила, обаяние. С другой — эгоизм, холодность, скука. Лермонтов показывает: даже лучшие качества без цели превращаются в разрушение.' },
      { title: 'Отношения с другими', text: 'Каждая встреча Печорина — испытание. Бэла, Мери, Вулич — все они становятся жертвами его экспериментов над жизнью. Он не злодей, но его безразличие не менее опасно.' },
      { title: 'Авторская позиция', text: 'Лермонтов не судит Печорина, а сочувствует ему. Предисловие к роману — защита героя: «болезнь» поколения, а не порок отдельного человека.' },
    ],
  },
  3: {
    solution_body: `Закон сохранения импульса при неупругом ударе:\n<code>m₁v₁ + m₂v₂ = (m₁ + m₂)v'</code>\n\nПодставляем значения:\n<code>2·3 + 1·0 = (2 + 1)v'</code>\n<code>6 = 3v'</code>\n<code>v' = 2 м/с</code>\n\n<strong>Ответ:</strong> скорость после удара равна <code>2 м/с</code>`,
    steps: [
      'Записать закон сохранения импульса',
      'Подставить известные значения',
      'Учесть, что второе тело покоится (v₂ = 0)',
      'Решить уравнение: 6 = 3v\'',
      'Получить ответ: v\' = 2 м/с',
    ],
    explain: [
      { title: 'Что такое неупругий удар?', text: 'При абсолютно неупругом ударе тела «слипаются» и движутся вместе как одно целое. Часть кинетической энергии переходит во внутреннюю (теплоту, деформацию).' },
      { title: 'Закон сохранения импульса', text: 'В замкнутой системе суммарный импульс сохраняется: <code>m₁v₁ + m₂v₂ = (m₁ + m₂)v\'</code>. Это фундаментальный закон физики.' },
      { title: 'Подстановка и решение', text: 'Подставляем m₁=2, v₁=3, m₂=1, v₂=0: <code>2·3 + 1·0 = 3·v\'</code> → <code>6 = 3v\'</code> → <code>v\' = 2 м/с</code>.' },
      { title: 'Куда делась энергия?', text: 'До удара: E = mv²/2 = 2·9/2 = 9 Дж. После: E = 3·4/2 = 6 Дж. Потеряно 3 Дж — пошло на деформацию и нагрев.' },
    ],
  },
  4: {
    solution_body: '1. If I <code>knew</code> the answer, I would tell you.\n2. She <code>would be</code> happy if she passed the exam.\n3. They would have come if they <code>had been</code> invited.\n\n<strong>Объяснение:</strong>\n1 — Second Conditional (условие нереальное в настоящем)\n2 — Second Conditional (would + Infinitive)\n3 — Third Conditional (условие нереальное в прошлом)',
    steps: [
      'Определить тип условного предложения',
      '1-е: Second Conditional → If + Past Simple, would + V',
      '2-е: Second Conditional → would + V, if + Past Simple',
      '3-е: Third Conditional → would have + V3, if + Past Perfect',
      'Раскрыть скобки по правилам',
    ],
    explain: [
      { title: 'Second Conditional', text: 'Используется для нереальных ситуаций в настоящем/будущем. Формула: <code>If + Past Simple, ... would + Infinitive</code>. Пример: If I knew (знал бы), I would tell (сказал бы).' },
      { title: 'Third Conditional', text: 'Используется для нереальных ситуаций в прошлом (уже не изменить). Формула: <code>If + Past Perfect, ... would have + V3</code>. Пример: If they had been invited (если бы их пригласили), they would have come (они бы пришли).' },
      { title: 'Разница между типами', text: 'Zero/1st — реальные условия. 2nd — нереальные сейчас. 3rd — нереальные в прошлом. Ключевой маркер: would — значит условие нереальное.' },
    ],
  },
  5: {
    solution_body: '<strong>Основные причины падения Западной Римской империи:</strong>\n\n1. <strong>Варварские вторжения</strong> — непрерывные набеги германских племён (вестготы, вандалы, остготы) ослабляли военный и экономический потенциал империи.\n\n2. <strong>Экономический кризис</strong> — инфляция, истощение налоговой базы, упадок торговли и ремесла. Колонат заменяет рабовладение, производительность падает.\n\n3. <strong>Политическая нестабильность</strong> — частая смена императоров, гражданские войны, сепаратизм провинций. За III век сменилось более 20 императоров.\n\n4. <strong>Социальный упадок</strong> — сокращение населения, эпидемии, разрыв между богатыми и бедными, утрата гражданских ценностей.',
    steps: [
      'Выделить военный фактор (варвары)',
      'Описать экономический кризис',
      'Показать политическую нестабильность',
      'Указать социальные причины',
    ],
    explain: [
      { title: 'Варварский фактор', text: 'Германские племена не просто нападали — они проникали на территорию империи как федераты (союзники), получали земли, формировали армию. Постепенно Рим зависел от варваров военным образом.' },
      { title: 'Экономика', text: 'Рим жил за счёт завоеваний и рабского труда. Когда расширение прекратилось, приток рабов и добычи иссяк. Налоги выросли, торговля замерла, монета обесценилась.' },
      { title: 'Кризис власти', text: 'Преторианская гвардия продавала трон. Легионеры провозглашали своих командиров. Империя разделилась, централизация исчезла.' },
      { title: 'Социальные процессы', text: 'Христианство изменило ценности. Гражданский долг уступил место личному спасению. Население сокращалось из-за эпидемий и низкой рождаемости.' },
    ],
  },
  6: {
    solution_body: '<strong>Фотосинтез</strong> — процесс образования органических веществ из CO₂ и H₂O при участии света.\n\n<strong>Уравнение:</strong>\n<code>6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂</code> (в присутствии света и хлорофилла)\n\n<strong>Исходные вещества:</strong> CO₂ (из воздуха), H₂O (из почвы)\n<strong>Продукты:</strong> глюкоза (C₆H₁₂O₆), O₂ (кислород)\n\n<strong>Роль хлорофилла:</strong> Поглощает световую энергию (преимущественно в синей и красной областях спектра) и преобразует её в химическую энергию АТФ и НАДФ·H, которые используются в тёмной фазе для синтеза глюкозы.',
    steps: [
      'Записать суммарное уравнение фотосинтеза',
      'Указать исходные вещества: CO₂ и H₂O',
      'Указать продукты: глюкоза и O₂',
      'Объяснить роль хлорофилла как светопоглощающего пигмента',
    ],
    explain: [
      { title: 'Световая фаза', text: 'Происходит в тилакоидах гран. Хлорофилл поглощает свет, электроны возбуждаются и переходят на более высокий энергетический уровень. Энергия используется для синтеза АТФ и НАДФ·H. Вода расщепляется: <code>H₂O → 2H⁺ + ½O₂ + 2e⁻</code> (фотолиз).' },
      { title: 'Тёмная фаза (цикл Кальвина)', text: 'Происходит в строме хлоропласта. CO₂ фиксируется и с помощью АТФ и НАДФ·H восстанавливается до глюкозы. Не требует света напрямую, но зависит от продуктов световой фазы.' },
      { title: 'Хлорофилл', text: 'Зелёный пигмент, расположенный в мембранах тилакоидов. Поглощает свет в синей (430 нм) и красной (660 нм) областях. Зелёный свет отражает — поэтому растения зелёные.' },
    ],
  },
  7: {
    solution_body: '<strong>Fe₂O₃ + CO → Fe + CO₂</strong>\n\nМетод электронного баланса:\n\n<code>Fe₂O₃ + 3CO → 2Fe + 3CO₂</code>\n\nОкислитель: Fe₂O₃ (Fe³⁺ → Fe⁰, принимает 6e⁻)\nВосстановитель: CO (C²⁺ → C⁴⁺, отдаёт 2e⁻)\n\nЭлектронный баланс:\nFe³⁺ + 3e⁻ → Fe⁰ | ×2 (восстановление)\nC²⁺ - 2e⁻ → C⁴⁺ | ×3 (окисление)\n\n<strong>Коэффициенты:</strong> Fe₂O₃ + <code>3</code>CO → <code>2</code>Fe + <code>3</code>CO₂',
    steps: [
      'Определить степени окисления всех элементов',
      'Составить электронный баланс',
      'Найти наименьшее общее кратное (6)',
      'Расставить коэффициенты',
      'Проверить баланс по кислороду',
    ],
    explain: [
      { title: 'Степени окисления', text: 'В Fe₂O₃: Fe = +3, O = -2. В CO: C = +2, O = -2. В продуктах: Fe = 0, в CO₂: C = +4, O = -2.' },
      { title: 'Кто окислитель, кто восстановитель?', text: 'Железо Fe³⁺ принимает электроны (восстанавливается) — окислитель. Углерод C²⁺ отдаёт электроны (окисляется) — восстановитель.' },
      { title: 'Баланс', text: 'Fe: +3 → 0, принимает 3e⁻. Но атомов Fe — 2, значит всего 6e⁻. C: +2 → +4, отдаёт 2e⁻. НОК(6,2) = 6. Значит C нужно ×3.' },
      { title: 'Проверка', text: 'Слева O: 3 + 3 = 6. Справа O: 6. Fe: 2 = 2. C: 3 = 3. Баланс сходится ✓' },
    ],
  },
  8: {
    solution_body: '<code>num = int(input("Введите число: "))\ntemp = num\nrev = 0\nwhile temp > 0:\n    rev = rev * 10 + temp % 10\n    temp = temp // 10\nif num == rev:\n    print("Да, это палиндром")\nelse:\n    print("Нет, это не палиндром")</code>\n\n<strong>Пример:</strong> число 12321 → перевёрнутое 12321 → палиндром ✓',
    steps: [
      'Ввести число с клавиатуры',
      'Сохранить оригинал в переменную temp',
      'Перевернуть число циклом while',
      'Сравнить оригинал с перевёрнутым',
      'Вывести результат',
    ],
    explain: [
      { title: 'Идея алгоритма', text: 'Палиндром — число, которое читается одинаково слева направо и справа налево. Чтобы проверить, переворачиваем число и сравниваем с оригиналом.' },
      { title: 'Как переворачивается число', text: 'Берём последнюю цифру: <code>temp % 10</code>. Добавляем к результату: <code>rev = rev * 10 + цифра</code>. Убираем последнюю цифру: <code>temp //= 10</code>. Повторяем, пока temp > 0.' },
      { title: 'Пример с 12321', text: 'Шаг 1: rev = 0·10 + 1 = 1, temp = 1232. Шаг 2: rev = 1·10 + 2 = 12, temp = 123. Шаг 3: rev = 12·10 + 3 = 123, temp = 12. Шаг 4: rev = 123·10 + 2 = 1232, temp = 1. Шаг 5: rev = 1232·10 + 1 = 12321, temp = 0. 12321 == 12321 → палиндром!' },
    ],
  },
};

const SCHEDULE = {
  'Понедельник': [
    { num: 1, name: 'Математика', time: '08:30 - 09:15' },
    { num: 2, name: 'Русский язык', time: '09:25 - 10:10' },
    { num: 3, name: 'Физика', time: '10:25 - 11:10' },
    { num: 4, name: 'История', time: '11:20 - 12:05' },
    { num: 5, name: 'Английский язык', time: '12:25 - 13:10' },
  ],
  'Вторник': [
    { num: 1, name: 'Литература', time: '08:30 - 09:15' },
    { num: 2, name: 'Химия', time: '09:25 - 10:10' },
    { num: 3, name: 'Информатика', time: '10:25 - 11:10' },
    { num: 4, name: 'Биология', time: '11:20 - 12:05' },
    { num: 5, name: 'География', time: '12:25 - 13:10' },
  ],
  'Среда': [
    { num: 1, name: 'Математика', time: '08:30 - 09:15' },
    { num: 2, name: 'Физика', time: '09:25 - 10:10' },
    { num: 3, name: 'Английский язык', time: '10:25 - 11:10' },
    { num: 4, name: 'Русский язык', time: '11:20 - 12:05' },
  ],
  'Четверг': [
    { num: 1, name: 'История', time: '08:30 - 09:15' },
    { num: 2, name: 'Литература', time: '09:25 - 10:10' },
    { num: 3, name: 'Химия', time: '10:25 - 11:10' },
    { num: 4, name: 'Информатика', time: '11:20 - 12:05' },
    { num: 5, name: 'Математика', time: '12:25 - 13:10' },
  ],
  'Пятница': [
    { num: 1, name: 'Биология', time: '08:30 - 09:15' },
    { num: 2, name: 'География', time: '09:25 - 10:10' },
    { num: 3, name: 'Физика', time: '10:25 - 11:10' },
    { num: 4, name: 'Английский язык', time: '11:20 - 12:05' },
  ],
};

// ===== GDZ DATA =====
const GDZ_ASSIGNMENTS = [
  { id: 101, subject: 'math', task_text: '№ 245-248: Решите квадратные уравнения', deadline_group: 'today', source: 'Дневник' },
  { id: 102, subject: 'physics', task_text: '§23, упр. 15 (1-3): Задачи на закон Ома', deadline_group: 'today', source: 'Дневник' },
  { id: 103, subject: 'chemistry', task_text: '§12, упр. 4-6: Окислительно-восстановительные реакции', deadline_group: 'today', source: 'Дневник' },
  { id: 104, subject: 'russian', task_text: 'Упр. 156: Синтаксический разбор предложения', deadline_group: 'today', source: 'Группа 9А' },
  { id: 105, subject: 'literature', task_text: 'Прочитать главы 5-8 «Войны и мира», составить план', deadline_group: 'tomorrow', source: 'Дневник' },
  { id: 106, subject: 'english', task_text: 'Page 84-85, ex. 3-5: Reported Speech', deadline_group: 'tomorrow', source: 'Дневник' },
  { id: 107, subject: 'informatics', task_text: 'Задача: написать функцию сортировки массива на Python', deadline_group: 'tomorrow', source: 'Группа 9А' },
  { id: 108, subject: 'history', task_text: '§14-15: Заполнить контурную карту «Великое переселение народов»', deadline_group: 'week', source: 'Дневник' },
  { id: 109, subject: 'biology', task_text: '§18: Заполнить таблицу «Сравнение митоза и мейоза»', deadline_group: 'week', source: 'Дневник' },
  { id: 110, subject: 'geography', task_text: '§9: Нанести на карту основные месторождения полезных ископаемых', deadline_group: 'week', source: 'Группа 9Б' },
];

const GDZ_SOLUTIONS = {
  101: { solution_body: '<code>x² - 5x + 6 = 0</code> → D = 25-24 = 1, x₁ = 3, x₂ = 2\n<code>x² + 3x - 4 = 0</code> → D = 9+16 = 25, x₁ = 1, x₂ = -4\n<code>2x² - 7x + 3 = 0</code> → D = 49-24 = 25, x₁ = 3, x₂ = 0.5\n<code>x² - 8x + 15 = 0</code> → D = 64-60 = 4, x₁ = 5, x₂ = 3', steps: ['Вычислить дискриминант D = b²-4ac', 'Найти корни: x = (-b ± √D) / 2a', 'Проверить подстановкой'] },
  102: { solution_body: '<strong>Закон Ома:</strong> <code>I = U / R</code>\n\n1) U = 12 В, R = 4 Ом → <code>I = 12/4 = 3 А</code>\n2) I = 2 А, R = 10 Ом → <code>U = I·R = 20 В</code>\n3) U = 220 В, I = 0.5 А → <code>R = U/I = 440 Ом</code>', steps: ['Записать формулу I = U/R', 'Выразить нужную величину', 'Подставить и вычислить'] },
  103: { solution_body: '<strong>Fe₂O₃ + 3CO → 2Fe + 3CO₂</strong>\nFe³⁺ → Fe⁰ (восстановление, окислитель)\nC²⁺ → C⁴⁺ (окисление, восстановитель)', steps: ['Определить степени окисления', 'Составить электронный баланс', 'Расставить коэффициенты'] },
  104: { solution_body: '<strong>Разбор:</strong> «Ветер срывает листья с деревьев и несёт их по улице.»\n\nПовествовательное, невосклицательное, простое, распространённое, осложнено однородными сказуемыми.\n\nПодлежащее: ветер. Сказуемые: срывает (I), несёт (II).', steps: ['Определить тип предложения', 'Найти грамматическую основу', 'Охарактеризовать по цели высказывания'] },
  105: { solution_body: '<strong>План глав 5-8 «Войны и мира»:</strong>\n\n5. Пьер в масонской ложе — поиск смысла жизни\n6. Ростовы в деревне — Natasha и охота\n7. Пьер и Элен — неудачный брак\n8. Аустерлиц — князь Андрей и небо', steps: ['Прочитать главы', 'Выделить ключевые события', 'Составить план по главам'] },
  106: { solution_body: '<strong>Reported Speech:</strong>\n\n3) She said (that) she <code>had been studying</code> for 3 hours.\n4) He told me (that) he <code>would finish</code> the report.\n5) They asked if I <code>had seen</code> the movie.', steps: ['Определить прямую речь', 'Сдвинуть время на шаг назад', 'Изменить местоимения'] },
  107: { solution_body: '<code>def bubble_sort(arr):\n    n = len(arr)\n    for i in range(n):\n        for j in range(0, n-i-1):\n            if arr[j] > arr[j+1]:\n                arr[j], arr[j+1] = arr[j+1], arr[j]\n    return arr</code>', steps: ['Определить алгоритм сортировки', 'Реализовать вложенные циклы', 'Обменять элементы если нужно'] },
  108: { solution_body: '<strong>Великое переселение народов (IV-VI вв.):</strong>\n\n1. Гунны — из Азии в Европу\n2. Вестготы — из Дакии в Италию/Испанию\n3. Вандалы — через Галлию в Африку\n4. Остготы — в Италию\n5. Франки — в Северную Галлию', steps: ['Обозначить направления миграции', 'Подписать племена', 'Указать хронологию'] },
  109: { solution_body: '<strong>Сравнение митоза и мейоза:</strong>\n\n| Признак | Митоз | Мейоз |\n| Деления | 1 | 2 |\n| Дочерние клетки | 2, диплоидные | 4, гаплоидные |\n| Кроссинговер | Нет | В профазе I |\n| Биологическая роль | Рост, регенерация | Половое размножение |', steps: ['Заполнить количество делений', 'Указать набор хромосом', 'Отметить кроссинговер'] },
  110: { solution_body: '<strong>Месторождения полезных ископаемых:</strong>\n\n• Уголь: Кузбасс, Донбасс, Печорский бассейн\n• Нефть: Западная Сибирь, Поволжье, Каспий\n• Железная руда: КМА, Урал, Кольский п-ов\n• Газ: Западная Сибирь, Оренбург', steps: ['Нанести угольные бассейны', 'Отметить нефтяные месторождения', 'Обозначить рудные районы'] },
};

// ===== STATE =====
let userProfile = null;
let assignments = JSON.parse(JSON.stringify(ASSIGNMENTS));
let currentSolvingId = null;
let gdzAssignments = [];
let uploadedFiles = [];
let classGroups = [];
let currentGdzDay = 'today';

// ===== HELPERS =====
function escapeHTML(str) {
  return str.replace(/[&<>"']/g,
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag])
  );
}

// ===== DOM =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

let loginPage, appPage, loginForm, sidebar, menuToggle;
let assignmentsGrid, solvingModal, solutionModal, explainModal;
let terminalBody, solvingTitle, solutionBody, solutionSteps, explainBody, toast;

// ===== INIT =====
function init() {
  // Cache DOM elements after document is ready
  loginPage = $('#loginPage');
  appPage = $('#appPage');
  loginForm = $('#loginForm');
  sidebar = $('#sidebar');
  menuToggle = $('#menuToggle');
  assignmentsGrid = $('#assignmentsGrid');
  solvingModal = $('#solvingModal');
  solutionModal = $('#solutionModal');
  explainModal = $('#explainModal');
  terminalBody = $('#terminalBody');
  solvingTitle = $('#solvingTitle');
  solutionBody = $('#solutionBody');
  solutionSteps = $('#solutionSteps');
  explainBody = $('#explainBody');
  toast = $('#toast');

  loadProfile();
  if (userProfile) {
    showApp();
  }
  bindEvents();
  setHeaderDate();
}

function loadProfile() {
  const saved = localStorage.getItem('sd_profile');
  if (saved) {
    userProfile = JSON.parse(saved);
  }
}

function saveProfile() {
  localStorage.setItem('sd_profile', JSON.stringify(userProfile));
}

function setHeaderDate() {
  const now = new Date();
  const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
  const dateStr = now.toLocaleDateString('ru-RU', options);
  const el = $('#headerDate');
  if (el) el.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
}

// ===== AUTH =====
function showApp() {
  loginPage.classList.remove('active');
  appPage.classList.add('active');
  updateUserUI();
  renderAssignments();
  renderSchedule();
  renderStats();
  updateSettings();
  loadFiles();
  loadGroups();
  initGdzAssignments();
  renderGdz();
}

function updateUserUI() {
  if (!userProfile) return;
  const name = userProfile.studentName || 'Ученик';
  const parts = name.split(' ');
  const initials = parts[0] ? parts[0][0] : '';
  $('#userAvatar').textContent = initials;
  $('#userName').textContent = parts[0] || 'Ученик';
  $('#userClass').textContent = userProfile.classLevel + ' класс';
}

function updateSettings() {
  if (!userProfile) return;
  $('#settingsSchool').value = userProfile.schoolName || '';
  $('#settingsClass').value = userProfile.classLevel + ' класс';
  $('#settingsName').value = userProfile.studentName || '';
}

// ===== EVENTS =====
function bindEvents() {
  loginForm.addEventListener('submit', handleLogin);
  $('#logoutBtn').addEventListener('click', handleLogout);
  menuToggle.addEventListener('click', toggleSidebar);

  $$('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      switchSection(item.dataset.section);
    });
  });

  $('#solutionClose').addEventListener('click', () => closeModal(solutionModal));
  $('#explainClose').addEventListener('click', () => closeModal(explainModal));

  $('#copySolution').addEventListener('click', () => {
    const text = solutionBody.innerText;
    copyToClipboard(text);
  });

  $('#explainMore').addEventListener('click', () => {
    showExplain(currentSolvingId);
    closeModal(solutionModal);
  });

  $('#copyExplain').addEventListener('click', () => {
    const text = explainBody.innerText;
    copyToClipboard(text);
  });

  // Quiz
  $('#openQuizBtn').addEventListener('click', () => {
    openQuizForAssignment(currentSolvingId);
  });
  $('#quizClose').addEventListener('click', () => closeModal($('#quizModal')));

  // Chat
  $('#chatSendBtn').addEventListener('click', handleChatSend);
  $('#chatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleChatSend();
  });

  // Close modals on backdrop click
  $$('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', (e) => {
      const modal = bd.closest('.modal');
      if (modal.id === 'solvingModal' || modal.id === 'batchModal') {
        return;
      }
      closeModal(modal);
    });
  });

  // Load saved assignment statuses
  loadAssignmentStates();

  // File upload
  const fileInput = $('#fileInput');
  const fileUploadArea = $('#fileUploadArea');
  if (fileInput) {
    fileInput.addEventListener('change', handleFileUpload);
  }
  if (fileUploadArea) {
    fileUploadArea.addEventListener('dragover', (e) => { e.preventDefault(); fileUploadArea.classList.add('dragover'); });
    fileUploadArea.addEventListener('dragleave', () => { fileUploadArea.classList.remove('dragover'); });
    fileUploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      fileUploadArea.classList.remove('dragover');
      if (e.dataTransfer.files.length) {
        handleFileList(e.dataTransfer.files);
      }
    });
  }

  // Class groups
  const addGroupBtn = $('#addGroupBtn');
  if (addGroupBtn) {
    addGroupBtn.addEventListener('click', handleAddGroup);
  }

  // GDZ day tabs
  $$('.gdz-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.gdz-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentGdzDay = tab.dataset.day;
      renderGdz();
    });
  });

  // GDZ solve all
  const gdzSolveAll = $('#gdzSolveAll');
  if (gdzSolveAll) {
    gdzSolveAll.addEventListener('click', handleGdzSolveAll);
  }

  // Notifications
  initNotifications();
}

function loadAssignmentStates() {
  const saved = localStorage.getItem('sd_assignments');
  if (saved) {
    const savedStates = JSON.parse(saved);
    assignments.forEach(a => {
      if (savedStates[a.id]) {
        a.status = savedStates[a.id];
      }
    });
  }
}

function saveAssignmentStates() {
  const states = {};
  assignments.forEach(a => { states[a.id] = a.status; });
  localStorage.setItem('sd_assignments', JSON.stringify(states));
}

function handleLogin(e) {
  e.preventDefault();
  const schoolName = $('#schoolName').value.trim();
  const classLevel = $('#classLevel').value;
  const studentName = $('#studentName').value.trim();

  if (!schoolName || !classLevel || !studentName) return;

  userProfile = { id: Date.now().toString(), schoolName, classLevel, studentName };
  saveProfile();
  showApp();
}

function handleLogout() {
  localStorage.removeItem('sd_profile');
  localStorage.removeItem('sd_assignments');
  localStorage.removeItem('sd_gdz_assignments');
  localStorage.removeItem('sd_files');
  localStorage.removeItem('sd_groups');
  userProfile = null;
  assignments = JSON.parse(JSON.stringify(ASSIGNMENTS));
  gdzAssignments = GDZ_ASSIGNMENTS.map(a => ({ ...a, status: 'new' }));
  uploadedFiles = [];
  classGroups = [];
  appPage.classList.remove('active');
  loginPage.classList.add('active');
  loginForm.reset();
}

function toggleSidebar() {
  sidebar.classList.toggle('open');
  let overlay = document.querySelector('.sidebar-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }
  overlay.classList.toggle('active', sidebar.classList.contains('open'));
}

// ===== SECTIONS =====
function switchSection(section) {
  $$('.nav-item').forEach(n => n.classList.remove('active'));
  $$(`.nav-item[data-section="${section}"]`).forEach(n => n.classList.add('active'));

  $$('.section').forEach(s => s.classList.remove('active'));

  const titles = {
    diary: ['My Dashboard', 'Today focus and assignments'],
    schedule: ['My Diary', 'Class schedule and lessons'],
    stats: ['Analytics', 'Progress and AI insights'],
    gdz: ['AI Tutor', 'Generated homework solutions'],
    settings: ['Settings', 'Profile and assistant setup'],
  };

  const [title, subtitle] = titles[section] || ['', ''];
  $('#sectionTitle').textContent = title;
  $('#sectionSubtitle').textContent = subtitle;

  const sectionMap = {
    diary: 'sectionDiary',
    schedule: 'sectionSchedule',
    stats: 'sectionStats',
    gdz: 'sectionGdz',
    settings: 'sectionSettings',
  };

  const el = $(`#${sectionMap[section]}`);
  if (el) el.classList.add('active');

  // Close sidebar on mobile
  if (window.innerWidth <= 768) {
    sidebar.classList.remove('open');
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) overlay.classList.remove('active');
  }
}

// ===== RENDER ASSIGNMENTS =====
function renderAssignments() {
  assignmentsGrid.innerHTML = '';

  if (assignments.length === 0) {
    assignmentsGrid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center p-12 bg-surface-container-lowest rounded-xl border border-outline-variant">
        <span class="material-symbols-outlined text-6xl text-outline-variant mb-4">task</span>
        <h3 class="text-xl font-bold text-on-surface">Нет заданий</h3>
        <p class="text-on-surface-variant">Все задания выполнены</p>
      </div>`;
    return;
  }

  assignments.forEach(a => {
    const subject = SUBJECTS[a.subject];
    const card = document.createElement('div');
    card.className = 'task-card bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-[0_4px_12px_rgba(15,23,42,0.03)] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 flex flex-col min-h-[280px] relative group';
    
    let statusBadgeBg = 'bg-surface-variant text-on-surface-variant';
    let statusIcon = 'schedule';
    if (a.status === 'solving') { statusBadgeBg = 'bg-orange-100 text-orange-600'; statusIcon = 'hourglass_empty'; }
    if (a.status === 'completed') { statusBadgeBg = 'bg-green-100 text-green-700'; statusIcon = 'check_circle'; }
    
    let btnClass = 'w-full py-2.5 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition-all mt-auto shadow-sm ';
    if (a.status === 'completed') {
        btnClass += 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-variant';
    } else if (a.status === 'solving') {
        btnClass += 'bg-orange-50 border border-orange-200 text-orange-600 cursor-wait';
    } else {
        btnClass += 'bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90';
    }

    const btnIcon = a.status === 'completed' ? 'visibility' : (a.status === 'solving' ? 'sync' : 'psychology');
    const spinClass = a.status === 'solving' ? 'animate-spin' : '';

    card.innerHTML = `
      <div class="flex justify-between items-start mb-4">
        <span class="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-primary-container/10 text-primary flex items-center gap-1">
          ${subject.icon} ${subject.name}
        </span>
        <div class="flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md ${statusBadgeBg}">
          <span class="material-symbols-outlined text-[16px]">${statusIcon}</span>
          ${a.deadline}
        </div>
      </div>
      <h3 class="text-lg font-bold text-on-surface mb-2 line-clamp-1">${subject.name}: Практика</h3>
      <div class="text-on-surface-variant text-sm mb-6 flex-grow line-clamp-4">
        ${a.task_text.replace(/\n/g, '<br>')}
      </div>
      <button class="${btnClass}" data-id="${a.id}" onclick="handleSolve(${a.id})">
        <span class="material-symbols-outlined text-[18px] ${spinClass}">${btnIcon}</span>
        ${solveBtnText(a.status)}
      </button>
    `;
    assignmentsGrid.appendChild(card);
  });
}

function statusLabel(status) {
  const labels = { new: 'Новое', solving: 'Решается...', completed: 'Решено' };
  return labels[status] || status;
}

function solveBtnText(status) {
  const texts = {
    new: 'Решить через ИИ',
    solving: 'Анализ...',
    completed: 'Посмотреть решение',
  };
  return texts[status] || '';
}

// ===== SOLVE TASK =====
async function handleSolve(id) {
  const assignment = assignments.find(a => a.id === id);
  if (!assignment) return;

  if (assignment.status === 'completed') {
    showSolution(id);
    return;
  }

  if (assignment.status === 'solving') return;

  currentSolvingId = id;
  assignment.status = 'solving';
  saveAssignmentStates();
  renderAssignments();
  openModal(solvingModal);
  await runSolvingAnimation(id);
  assignment.status = 'completed';
  saveAssignmentStates();
  renderAssignments();
  closeModal(solvingModal);
  showSolution(id);
}

function solveTask(id) {
  return new Promise((resolve) => {
    const delay = 2000 + Math.random() * 1000;
    setTimeout(() => resolve(SOLUTIONS[id]), delay);
  });
}

async function runSolvingAnimation(id) {
  const subject = SUBJECTS[assignments.find(a => a.id === id).subject];
  terminalBody.innerHTML = '';

  const lines = [
    { type: 'prompt', text: '$ smartdiary solve --id=' + id },
    { type: 'info', text: `[INFO] Предмет: ${subject.name}` },
    { type: 'info', text: '[INFO] Анализ текста задания...' },
    { type: 'cmd', text: '[AI] Определение типа задачи...' },
    { type: 'cmd', text: '[AI] Поиск оптимального метода решения...' },
    { type: 'info', text: '[INFO] Генерация пошагового решения...' },
    { type: 'result', text: '[OK] Решение сформировано ✓' },
  ];

  solvingTitle.textContent = 'Анализ задания...';

  for (let i = 0; i < lines.length; i++) {
    await delay(400 + Math.random() * 300);
    const line = document.createElement('div');
    
    let textColor = 'text-[#777587]'; // info
    if (lines[i].type === 'prompt') textColor = 'text-[#c3c0ff]';
    if (lines[i].type === 'cmd') textColor = 'text-[#ffb695]';
    if (lines[i].type === 'result') textColor = 'text-green-400';

    line.className = `flex items-start space-x-3 ${textColor}`;
    line.innerHTML = `
      <span class="opacity-50 select-none">❯</span>
      <span>${lines[i].text}</span>
    `;
    
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;

    if (i === 2) solvingTitle.textContent = 'Запрос к модели...';
    if (i === 4) solvingTitle.textContent = 'Генерация ответа...';
  }

  await solveTask(id);
  await delay(300);
}

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ===== SHOW SOLUTION =====
function showSolution(id) {
  const solution = SOLUTIONS[id];
  if (!solution) return;

  currentSolvingId = id;
  clearChatHistory();

  solutionBody.innerHTML = solution.solution_body.replace(/\n/g, '<br>');

  solutionSteps.innerHTML = '';
  (solution.steps || []).forEach((step, i) => {
    const el = document.createElement('div');
    el.className = 'flex gap-4 group/step';
    el.innerHTML = `
      <div class="flex flex-col items-center gap-1">
        <div class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-xs font-bold text-primary group-hover/step:bg-primary group-hover/step:text-white transition-colors">${i + 1}</div>
        <div class="w-px h-full bg-surface-variant group-hover/step:bg-primary-container transition-colors min-h-[20px]"></div>
      </div>
      <div class="pb-6 pt-1">
        <span class="text-base text-on-surface-variant leading-relaxed">${step}</span>
      </div>
    `;
    solutionSteps.appendChild(el);
  });

  openModal(solutionModal);
}

// ===== SHOW EXPLAIN =====
function showExplain(id) {
  const solution = SOLUTIONS[id];
  if (!solution || !solution.explain) return;

  explainBody.innerHTML = '';
  solution.explain.forEach((step, i) => {
    const el = document.createElement('div');
    el.className = 'explain-step';
    el.innerHTML = `
      <div class="explain-step-num">${i + 1}</div>
      <div class="explain-step-content">
        <h4>${step.title}</h4>
        <p>${step.text}</p>
      </div>
    `;
    explainBody.appendChild(el);
  });

  openModal(explainModal);
}

// ===== RENDER SCHEDULE =====
function renderSchedule() {
  const container = $('#scheduleContainer');
  container.innerHTML = '';

  Object.entries(SCHEDULE).forEach(([day, lessons]) => {
    const dayEl = document.createElement('div');
    dayEl.className = 'schedule-day';
    dayEl.innerHTML = `
      <h3>${day}</h3>
      <div class="schedule-lessons">
        ${lessons.map(l => `
          <div class="schedule-lesson">
            <span class="lesson-num">${l.num}</span>
            <span class="lesson-name">${l.name}</span>
            <span class="lesson-time">${l.time}</span>
          </div>
        `).join('')}
      </div>
    `;
    container.appendChild(dayEl);
  });
}

// ===== MODALS =====
function openModal(modal) {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

// ===== TOAST =====
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== CLIPBOARD =====
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Скопировано в буфер обмена');
  } catch {
    showToast('Не удалось скопировать');
  }
}

// ===== GDZ RENDERING =====
function initGdzAssignments() {
  const saved = localStorage.getItem('sd_gdz_assignments');
  if (saved) {
    gdzAssignments = JSON.parse(saved);
  } else {
    gdzAssignments = GDZ_ASSIGNMENTS.map(a => ({ ...a, status: 'new' }));
    saveGdzStates();
  }
}

function saveGdzStates() {
  localStorage.setItem('sd_gdz_assignments', JSON.stringify(gdzAssignments));
}

function renderGdz() {
  const container = $('#gdzList');
  if (!container) return;

  let filtered = currentGdzDay === 'all' ? gdzAssignments : gdzAssignments.filter(a => a.deadline_group === currentGdzDay);

  if (filtered.length === 0) {
    container.innerHTML = '<div class="text-center p-8 text-on-surface-variant bg-surface-container rounded-xl border border-dashed border-outline-variant">Нет заданий для этой даты</div>';
    return;
  }

  container.innerHTML = filtered.map(a => {
    const subject = SUBJECTS[a.subject] || { name: a.subject, tag: 'math', icon: '📝' };
    
    let badgeClass = 'bg-surface-variant text-on-surface-variant';
    let badgeText = 'Ожидает';
    let btnClass = 'bg-primary-container/10 text-primary hover:bg-primary-container/20';
    let btnText = 'Решить через ИИ';
    
    if (a.status === 'completed') {
      badgeClass = 'bg-green-100 text-green-700';
      badgeText = '✓ Решено';
      btnClass = 'bg-surface-variant text-on-surface hover:bg-outline-variant';
      btnText = 'Смотреть';
    } else if (a.status === 'solving') {
      badgeClass = 'bg-orange-100 text-orange-600';
      badgeText = 'В процессе...';
      btnClass = 'bg-orange-50 text-orange-600 cursor-wait';
      btnText = 'Анализ...';
    }

    return `
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-surface-container-lowest p-4 md:p-5 rounded-xl border border-outline-variant shadow-sm gap-4 transition-all hover:shadow-md">
        <div class="flex items-start gap-4 flex-1">
          <div class="hidden sm:flex w-10 h-10 rounded-full bg-primary-container/10 items-center justify-center text-xl">${subject.icon}</div>
          <div class="flex flex-col gap-1">
            <p class="text-sm font-bold text-on-surface">${a.task_text}</p>
            <div class="flex items-center gap-3 text-xs text-on-surface-variant">
              <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">folder</span> ${a.source}</span>
              <span class="px-2 py-0.5 rounded-md font-medium ${badgeClass}">${badgeText}</span>
            </div>
          </div>
        </div>
        <button class="w-full sm:w-auto px-5 py-2 rounded-lg font-semibold text-sm transition-colors whitespace-nowrap ${btnClass}" onclick="handleGdzSolve(${a.id})">${btnText}</button>
      </div>
    `;
  }).join('');
}

// ===== GDZ SINGLE SOLVE =====
async function handleGdzSolve(id) {
  const assignment = gdzAssignments.find(a => a.id === id);
  if (!assignment) return;

  if (assignment.status === 'completed') {
    showGdzSolution(id);
    return;
  }
  if (assignment.status === 'solving') return;

  currentSolvingId = id;
  assignment.status = 'solving';
  saveGdzStates();
  renderGdz();
  openModal(solvingModal);
  await runGdzSolvingAnimation(id);
  assignment.status = 'completed';
  saveGdzStates();
  renderGdz();
  closeModal(solvingModal);
  showGdzSolution(id);
}

async function runGdzSolvingAnimation(id) {
  const assignment = gdzAssignments.find(a => a.id === id);
  const subject = SUBJECTS[assignment.subject] || { name: assignment.subject };
  terminalBody.innerHTML = '';

  const lines = [
    { type: 'prompt', text: `$ gdz solve --id=${id} --source="${assignment.source}"` },
    { type: 'info', text: `[INFO] Предмет: ${subject.name}` },
    { type: 'info', text: '[INFO] Поиск в прикреплённых файлах...' },
    { type: 'cmd', text: '[AI] Анализ контекста...' },
    { type: 'cmd', text: '[AI] Генерация решения...' },
    { type: 'result', text: '[OK] ГДЗ сформировано ✓' },
  ];

  solvingTitle.textContent = 'Анализ задания...';

  for (let i = 0; i < lines.length; i++) {
    await delay(350 + Math.random() * 250);
    const line = document.createElement('div');
    line.className = `terminal-line ${lines[i].type}`;
    line.textContent = lines[i].text;
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;

    if (i === 2) solvingTitle.textContent = 'Запрос к модели...';
    if (i === 4) solvingTitle.textContent = 'Генерация ответа...';
  }

  await solveGdzTask(id);
  await delay(300);
}

function solveGdzTask(id) {
  return new Promise((resolve) => {
    const delayMs = 1500 + Math.random() * 1000;
    setTimeout(() => resolve(GDZ_SOLUTIONS[id]), delayMs);
  });
}

function showGdzSolution(id) {
  const solution = GDZ_SOLUTIONS[id];
  if (!solution) return;

  currentSolvingId = id;
  clearChatHistory();
  solutionBody.innerHTML = solution.solution_body.replace(/\n/g, '<br>');
  solutionSteps.innerHTML = '';
  (solution.steps || []).forEach((step, i) => {
    const el = document.createElement('div');
    el.className = 'step-item';
    el.innerHTML = `<span class="step-num">${i + 1}</span><span class="step-text">${step}</span>`;
    solutionSteps.appendChild(el);
  });
  openModal(solutionModal);
}

// ===== GDZ BATCH SOLVE =====
async function handleGdzSolveAll() {
  const unsolved = gdzAssignments.filter(a => {
    if (currentGdzDay === 'all') return a.status !== 'completed';
    return a.deadline_group === currentGdzDay && a.status !== 'completed';
  });

  if (unsolved.length === 0) {
    showToast('Все задания уже решены!');
    return;
  }

  const batchModal = $('#batchModal');
  const batchTerminal = $('#batchTerminalBody');
  const batchProgress = $('#batchProgress');
  const batchProgressFill = $('#batchProgressFill');
  const batchProgressText = $('#batchProgressText');
  const batchTitle = $('#batchTitle');

  batchTerminal.innerHTML = '';
  batchProgress.style.display = 'flex';
  batchProgressFill.style.width = '0%';
  batchProgressText.textContent = `0 / ${unsolved.length}`;
  batchTitle.textContent = `Пакетное решение (0/${unsolved.length})...`;
  openModal(batchModal);

  for (let i = 0; i < unsolved.length; i++) {
    const a = unsolved[i];
    const subject = SUBJECTS[a.subject] || { name: a.subject };

    const line1 = document.createElement('div');
    line1.className = 'terminal-line info';
    line1.textContent = `[${i + 1}/${unsolved.length}] ${subject.name}: ${a.task_text.substring(0, 50)}...`;
    batchTerminal.appendChild(line1);

    a.status = 'solving';
    saveGdzStates();
    renderGdz();

    await delay(800 + Math.random() * 600);

    a.status = 'completed';
    saveGdzStates();
    renderGdz();

    const line2 = document.createElement('div');
    line2.className = 'terminal-line result';
    line2.textContent = `[OK] ${subject.name} — решено ✓`;
    batchTerminal.appendChild(line2);
    batchTerminal.scrollTop = batchTerminal.scrollHeight;

    const pct = Math.round(((i + 1) / unsolved.length) * 100);
    batchProgressFill.style.width = pct + '%';
    batchProgressText.textContent = `${i + 1} / ${unsolved.length}`;
    batchTitle.textContent = `Пакетное решение (${i + 1}/${unsolved.length})...`;
  }

  batchTitle.textContent = `Готово! Решено: ${unsolved.length}`;
  const doneLine = document.createElement('div');
  doneLine.className = 'terminal-line cmd';
  doneLine.textContent = `\n[COMPLETE] Все ${unsolved.length} заданий решены! Нажмите на любое задание, чтобы посмотреть ответ.`;
  batchTerminal.appendChild(doneLine);
  batchTerminal.scrollTop = batchTerminal.scrollHeight;

  renderStats();
  await delay(2000);
  closeModal(batchModal);
}

// ===== FILE UPLOAD =====
function handleFileUpload(e) {
  handleFileList(e.target.files);
}

function handleFileList(fileList) {
  Array.from(fileList).forEach(file => {
    const existing = uploadedFiles.find(f => f.name === file.name && f.size === file.size);
    if (existing) return;

    uploadedFiles.push({
      id: Date.now() + Math.random(),
      name: file.name,
      size: file.size,
      type: file.type || 'unknown',
    });
  });
  saveFiles();
  renderFiles();
  showToast(`Файл(ы) добавлены для ИИ`);
}

function saveFiles() {
  localStorage.setItem('sd_files', JSON.stringify(uploadedFiles));
}

function loadFiles() {
  const saved = localStorage.getItem('sd_files');
  if (saved) {
    uploadedFiles = JSON.parse(saved);
  }
  renderFiles();
}

function renderFiles() {
  const container = $('#fileList');
  if (!container) return;
  if (uploadedFiles.length === 0) { container.innerHTML = ''; return; }

  container.innerHTML = uploadedFiles.map(f => {
    const ext = f.name.split('.').pop().toLowerCase();
    const isImage = ['png', 'jpg', 'jpeg'].includes(ext);
    const icon = isImage ? 'image' : (ext === 'pdf' ? 'picture_as_pdf' : 'description');
    
    return `
      <div class="flex items-center justify-between bg-surface p-3 rounded-lg border border-surface-variant">
        <div class="flex items-center gap-3">
          <span class="material-symbols-outlined text-primary">${icon}</span>
          <div class="flex flex-col">
            <span class="text-sm font-medium text-on-surface truncate max-w-[150px] sm:max-w-[250px]">${f.name}</span>
            <span class="text-xs text-on-surface-variant">${formatFileSize(f.size)}</span>
          </div>
        </div>
        <button class="text-outline hover:text-error transition-colors p-1" onclick="removeFile(${f.id})">
          <span class="material-symbols-outlined text-[20px]">delete</span>
        </button>
      </div>
    `;
  }).join('');
}

function removeFile(id) {
  uploadedFiles = uploadedFiles.filter(f => f.id !== id);
  saveFiles();
  renderFiles();
}

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' Б';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' КБ';
  return (bytes / (1024 * 1024)).toFixed(1) + ' МБ';
}

// ===== CLASS GROUPS =====
function handleAddGroup() {
  const nameInput = $('#groupNameInput');
  const linkInput = $('#groupLinkInput');
  const name = nameInput.value.trim();
  const link = linkInput.value.trim();

  if (!name) {
    showToast('Введите название группы');
    return;
  }

  classGroups.push({
    id: Date.now(),
    name,
    link: link || '—',
  });

  saveGroups();
  renderGroups();
  nameInput.value = '';
  linkInput.value = '';
  showToast('Группа добавлена');
}

function saveGroups() {
  localStorage.setItem('sd_groups', JSON.stringify(classGroups));
}

function loadGroups() {
  const saved = localStorage.getItem('sd_groups');
  if (saved) {
    classGroups = JSON.parse(saved);
  }
  renderGroups();
}

function renderGroups() {
  const container = $('#groupList');
  if (!container) return;
  if (classGroups.length === 0) { container.innerHTML = '<p class="text-xs text-outline italic">Группы не добавлены</p>'; return; }

  container.innerHTML = classGroups.map(g => `
    <div class="flex items-center justify-between bg-surface p-3 rounded-lg border border-surface-variant">
      <div class="flex items-center gap-3">
        <span class="material-symbols-outlined text-primary">group</span>
        <div class="flex flex-col">
          <span class="text-sm font-medium text-on-surface">${escapeHTML(g.name)}</span>
          <span class="text-xs text-primary underline truncate max-w-[150px] sm:max-w-[200px]">${escapeHTML(g.link)}</span>
        </div>
      </div>
      <button class="text-outline hover:text-error transition-colors p-1" onclick="removeGroup(${g.id})">
        <span class="material-symbols-outlined text-[20px]">close</span>
      </button>
    </div>
  `).join('');
}

function removeGroup(id) {
  classGroups = classGroups.filter(g => g.id !== id);
  saveGroups();
  renderGroups();
}

// ===== QUIZ DATA =====
const QUIZZES = {
  1: [
    { question: 'Решите: x² - 7x + 12 = 0', options: ['x = 3, 4', 'x = -3, -4', 'x = 2, 6', 'x = 1, 12'], correct: 0 },
    { question: 'Чему равен дискриминант уравнения 2x² + 3x - 5 = 0?', options: ['49', '25', '9', '1'], correct: 0 },
    { question: 'Если D < 0, то квадратное уравнение:', options: ['Не имеет корней', 'Имеет 1 корень', 'Имеет 2 корня', 'Имеет 3 корня'], correct: 0 },
  ],
  2: [
    { question: 'К какому типу литературных героев относится Печорин?', options: ['Лишний человек', 'Маленький человек', 'Герой-романтик', 'Антигерой'], correct: 0 },
    { question: 'Кто из героев «Героя нашего времени» погибает из-за Печорина?', options: ['Бэла', 'Мери', 'Вера', 'Вулич'], correct: 0 },
    { question: 'Какова позиция Лермонтова по отношению к Печорину?', options: ['Сочувствует, но не оправдывает', 'Полностью осуждает', 'Восхищается', 'Безразличен'], correct: 0 },
  ],
  3: [
    { question: 'При неупругом ударе тела после столкновения:', options: ['Движутся вместе', 'Разлетаются', 'Останавливаются', 'Ускоряются'], correct: 0 },
    { question: 'Сохраняется ли кинетическая энергия при неупругом ударе?', options: ['Нет, часть переходит в тепло', 'Да, полностью', 'Частично сохраняется', 'Зависит от масс'], correct: 0 },
    { question: 'Формула закона сохранения импульса:', options: ['m₁v₁ + m₂v₂ = m₁v₁\' + m₂v₂\'', 'F = ma', 'E = mc²', 'A = F·S'], correct: 0 },
  ],
  4: [
    { question: 'Second Conditional описывает:', options: ['Нереальную ситуацию в настоящем', 'Реальную ситуацию в прошлом', 'Реальную ситуацию в будущем', 'Нереальную ситуацию в прошлом'], correct: 0 },
    { question: 'В Third Conditional используется:', options: ['Past Perfect + would have + V3', 'Past Simple + will + V', 'Present Perfect + would + V', 'Past Continuous + could'], correct: 0 },
    { question: 'If I ___ rich, I would buy a house.', options: ['were', 'am', 'was', 'will be'], correct: 0 },
  ],
  5: [
    { question: 'Какой фактор НЕ был причиной падения Рима?', options: ['Изобретение пороха', 'Варварские вторжения', 'Экономический кризис', 'Политическая нестабильность'], correct: 0 },
    { question: 'К какому веку относится падение Западной Римской империи?', options: ['V век', 'I век', 'X век', 'III век'], correct: 0 },
    { question: 'Кто такие федераты?', options: ['Варвары-союзники Рима', 'Римские сенаторы', 'Преторианская гвардия', 'Рабы-гладиаторы'], correct: 0 },
  ],
  6: [
    { question: 'Что является источником водорода для фотосинтеза?', options: ['Вода (H₂O)', 'CO₂', 'Глюкоза', 'Кислород'], correct: 0 },
    { question: 'Где протекает световая фаза фотосинтеза?', options: ['В тилакоидах', 'В строме', 'В ядре', 'В цитоплазме'], correct: 0 },
    { question: 'Почему растения зелёные?', options: ['Хлорофилл отражает зелёный свет', 'Поглощают только зелёный', 'Содержат медь', 'Это оптическая иллюзия'], correct: 0 },
  ],
  7: [
    { question: 'В реакции Fe₂O₃ + CO окислитель — это:', options: ['Fe₂O₃ (Fe³⁺ принимает электроны)', 'CO (отдаёт электроны)', 'Fe (нейтральный)', 'CO₂ (продукт)'], correct: 0 },
    { question: 'Степень окисления углерода в CO:', options: ['+2', '+4', '-2', '0'], correct: 0 },
    { question: 'НОК(6, 2) равно:', options: ['6', '12', '2', '4'], correct: 0 },
  ],
  8: [
    { question: 'Палиндром — это число, которое:', options: ['Читается одинаково в обе стороны', 'Делится на себя', 'Является простым', 'Больше 100'], correct: 0 },
    { question: 'Что делает операция temp % 10?', options: ['Берёт последнюю цифру', 'Убирает первую цифру', 'Умножает на 10', 'Делит на 10'], correct: 0 },
    { question: 'Какой результат: 12321 % 10?', options: ['1', '12', '321', '2'], correct: 0 },
  ],
};

// ===== CHAT: Explain like I'm 5 =====
let chatHistory = [];

const CHAT_RESPONSES = {
  'step': [
    'Давай разберём этот шаг проще. Представь, что у нас есть коробка с числами. Мы берём одно число из коробки, делаем с ним что-то и кладём обратно. Именно это и происходит на этом шаге!',
    'Окей, представь что ты собираешь пазл. Каждый шаг — это одна деталька. Этот шаг — мы нашли нужную деталь и поставили её на место. Без неё картинка не сложится!',
    'Объясняю на пальцах: на этом шаге мы просто перекладываем из одного места в другое. Как когда ты перекладываешь учебники из рюкзака на стол — ничего сложного!',
  ],
  'formula': [
    'Формулы — это просто короткая запись. Вместо того чтобы писать «возьми это число и умножь на то», мы пишем <code>a × b</code>. Это как стенографическая запись для математики!',
    'Представь формулу как рецепт: вместо «возьми два яйца, стакан муки...» повар пишет <code>2я + 1м</code>. Формула — это рецепт для чисел!',
  ],
  'why': [
    'Хороший вопрос! Мы делаем это именно так, потому что другой способ был бы длиннее или запутаннее. Это как выбрать короткую дорогу домой вместо длинной — результат тот же, но быстрее!',
    'Потому что математика работает по правилам, как игра. Нельзя просто пропустить ход — нужно идти по порядку. Этот шаг — обязательный ход в нашей игре!',
  ],
  'default': [
    'Отличный вопрос! Давай подумаю вместе. Суть этого момента в том, что мы переходим от того, что уже знаем, к новому выводу. Это как мостик — стоим на одном берегу (то, что понятно) и строим дорожку к другому (ответу).',
    'Понимаю, что запутанно! Попробую иначе: представь, что мы детективы. Мы уже собрали улики (предыдущие шаги), и теперь делаем логический вывод. Этот шаг — наш вывод из улик!',
    'Не переживай, это нормально не понимать с первого раза! Представь так: мы собираем конструктор. Каждая деталька — это шаг. Этот шаг — мы соединили две детали вместе. Теперь они одно целое!',
  ],
};

function classifyQuestion(text) {
  const lower = text.toLowerCase();
  if (/шаг|step|переход|от\s*\d|3\s*к\s*4|4\s*к\s*5|как\s*мы\s*пошли/.test(lower)) return 'step';
  if (/формул|формула|уравнен|запись|обознач/.test(lower)) return 'formula';
  if (/почему|зачем|для\s*чего|откуда|почем/.test(lower)) return 'why';
  return 'default';
}

function getChatResponse(userMsg) {
  const category = classifyQuestion(userMsg);
  const responses = CHAT_RESPONSES[category];
  return responses[Math.floor(Math.random() * responses.length)];
}

async function handleChatSend() {
  const input = $('#chatInput');
  const msg = input.value.trim();
  if (!msg) return;

  chatHistory.push({ role: 'user', text: msg });
  input.value = '';
  renderChatMessages();

  // Show typing indicator
  const typingEl = document.createElement('div');
  typingEl.className = 'chat-msg ai';
  typingEl.textContent = '...';
  typingEl.id = 'chatTyping';
  $('#chatMessages').appendChild(typingEl);
  $('#chatMessages').scrollTop = $('#chatMessages').scrollHeight;

  await delay(800 + Math.random() * 700);

  const response = getChatResponse(msg);
  chatHistory.push({ role: 'ai', text: response });

  const typing = $('#chatTyping');
  if (typing) typing.remove();

  renderChatMessages();
}

function renderChatMessages() {
  const container = $('#chatMessages');
  container.innerHTML = '';
  chatHistory.forEach(m => {
    const el = document.createElement('div');
    el.className = `chat-msg ${m.role === 'user' ? 'user' : 'ai'}`;
    el.innerHTML = m.text;
    container.appendChild(el);
  });
  container.scrollTop = container.scrollHeight;
}

function clearChatHistory() {
  chatHistory = [];
  const container = $('#chatMessages');
  if (container) container.innerHTML = '';
}

// ===== QUIZ =====
let currentQuizId = null;
let currentQuizAnswers = [];
let quizSubmitted = false;

function openQuizForAssignment(id) {
  const quiz = QUIZZES[id];
  if (!quiz) {
    showToast('Тест для этого задания пока не готов');
    return;
  }

  currentQuizId = id;
  currentQuizAnswers = new Array(quiz.length).fill(-1);
  quizSubmitted = false;
  renderQuiz();
  openModal($('#quizModal'));
}

function renderQuiz() {
  const quiz = QUIZZES[currentQuizId];
  if (!quiz) return;

  const body = $('#quizBody');
  const result = $('#quizResult');
  result.style.display = 'none';
  body.style.display = 'block';

  const letters = ['A', 'B', 'C', 'D'];

  body.innerHTML = quiz.map((q, qi) => `
    <div class="quiz-question">
      <div class="quiz-q-text">${qi + 1}. ${q.question}</div>
      <div class="quiz-options">
        ${q.options.map((opt, oi) => {
          let cls = '';
          if (quizSubmitted) {
            if (oi === q.correct) cls = 'correct';
            else if (oi === currentQuizAnswers[qi] && oi !== q.correct) cls = 'wrong';
          } else if (currentQuizAnswers[qi] === oi) {
            cls = 'selected';
          }
          return `
            <div class="quiz-option ${cls}" onclick="selectQuizOption(${qi}, ${oi})">
              <span class="quiz-option-letter">${letters[oi]}</span>
              <span>${opt}</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `).join('') + `
    <div class="quiz-actions">
      <button class="btn btn-primary" onclick="submitQuiz()" ${quizSubmitted ? 'disabled' : ''}>
        ${quizSubmitted ? 'Результат ↓' : 'Проверить ответы'}
      </button>
    </div>
  `;
}

function selectQuizOption(qi, oi) {
  if (quizSubmitted) return;
  currentQuizAnswers[qi] = oi;
  renderQuiz();
}

function submitQuiz() {
  if (quizSubmitted) return;
  if (currentQuizAnswers.some(a => a === -1)) {
    showToast('Ответьте на все вопросы!');
    return;
  }

  quizSubmitted = true;
  const quiz = QUIZZES[currentQuizId];
  let correct = 0;
  quiz.forEach((q, qi) => {
    if (currentQuizAnswers[qi] === q.correct) correct++;
  });

  renderQuiz();

  const total = quiz.length;
  const pct = Math.round((correct / total) * 100);
  let scoreClass = 'low';
  let resultText = 'Стоит повторить тему';
  if (pct === 100) { scoreClass = 'perfect'; resultText = 'Отлично! Ты реально понял тему! 🎉'; }
  else if (pct >= 67) { scoreClass = 'good'; resultText = 'Хороший результат, но есть пробелы'; }

  const result = $('#quizResult');
  result.style.display = 'block';
  result.innerHTML = `
    <div class="quiz-result-score ${scoreClass}">${correct}/${total}</div>
    <div class="quiz-result-text">${resultText}</div>
    <div class="quiz-achievements">
      <span class="quiz-achievement ${pct === 100 ? '' : 'locked'}">🏆 Мастер темы</span>
      <span class="quiz-achievement ${pct >= 67 ? '' : 'locked'}">⚡ Знание</span>
      <span class="quiz-achievement ${pct >= 34 ? '' : 'locked'}">📝 Старание</span>
    </div>
    <div class="quiz-actions" style="margin-top:16px;justify-content:center;">
      <button class="btn btn-secondary" onclick="closeModal($('#quizModal'))">Закрыть</button>
    </div>
  `;
}

// ===== NOTIFICATIONS =====
function initNotifications() {
  const notifBrowser = $('#notifBrowser');
  const notifDeadline = $('#notifDeadline');
  const notifAI = $('#notifAI');
  const connectTelegram = $('#connectTelegram');

  // Load saved settings
  const saved = localStorage.getItem('sd_notif');
  if (saved) {
    const settings = JSON.parse(saved);
    if (notifBrowser) notifBrowser.checked = settings.browser !== false;
    if (notifDeadline) notifDeadline.checked = settings.deadline !== false;
    if (notifAI) notifAI.checked = settings.ai === true;
  }

  // Save on change
  [notifBrowser, notifDeadline, notifAI].forEach(el => {
    if (el) el.addEventListener('change', saveNotifSettings);
  });

  // Telegram connect
  if (connectTelegram) {
    connectTelegram.addEventListener('click', handleConnectTelegram);
  }

  // Request browser notification permission
  if (notifBrowser && notifBrowser.checked && 'Notification' in window) {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }

  // Deadline checker — runs every 60s
  setInterval(checkDeadlines, 60000);
}

function saveNotifSettings() {
  const settings = {
    browser: $('#notifBrowser')?.checked,
    deadline: $('#notifDeadline')?.checked,
    ai: $('#notifAI')?.checked,
  };
  localStorage.setItem('sd_notif', JSON.stringify(settings));
}

function handleConnectTelegram() {
  // Simulated — in production this would open OAuth with Telegram Bot API
  const btn = $('#connectTelegram');
  btn.textContent = 'Привязка...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Привязан';
    btn.classList.remove('btn-primary');
    btn.style.background = 'var(--success)';
    btn.style.color = 'white';
    btn.style.borderColor = 'var(--success)';
    showToast('Telegram-бот привязан! (демо)');
  }, 1500);
}

function checkDeadlines() {
  const notifDeadline = $('#notifDeadline');
  if (!notifDeadline || !notifDeadline.checked) return;

  const tomorrowAssignments = assignments.filter(a =>
    a.status !== 'completed' && a.deadline.toLowerCase().includes('завтра')
  );

  if (tomorrowAssignments.length > 0 && 'Notification' in window && Notification.permission === 'granted') {
    const subjects = tomorrowAssignments.map(a => SUBJECTS[a.subject]?.name || a.subject).join(', ');
    new Notification('SmartDiary — Дедлайн!', {
      body: `Завтра: ${tomorrowAssignments.length} заданий (${subjects}). Хочешь, я решу их?`,
      icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect width="48" height="48" rx="12" fill="%234F46E5"/><path d="M16 24L22 30L32 18" stroke="white" stroke-width="3"/></svg>',
    });
  }
}

// ===== AI ANALYTICS =====
function renderStats() {
  const container = $('#statsContainer');
  const total = assignments.length;
  const completed = assignments.filter(a => a.status === 'completed').length;
  const solving = assignments.filter(a => a.status === 'solving').length;
  const newCount = assignments.filter(a => a.status === 'new').length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;

  const completedSubjects = {};
  const uncompletedSubjects = {};
  assignments.forEach(a => {
    const name = SUBJECTS[a.subject]?.name || a.subject;
    if (a.status === 'completed') {
      completedSubjects[name] = (completedSubjects[name] || 0) + 1;
    } else {
      uncompletedSubjects[name] = (uncompletedSubjects[name] || 0) + 1;
    }
  });

  const weakSubject = Object.entries(uncompletedSubjects).sort((a, b) => b[1] - a[1])[0];
  const strongSubject = Object.entries(completedSubjects).sort((a, b) => b[1] - a[1])[0];

  container.innerHTML = `
    <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm flex flex-col gap-2">
      <div class="flex justify-between items-center text-on-surface-variant"><span class="text-sm font-medium">Всего заданий</span><span class="material-symbols-outlined text-[20px]">task</span></div>
      <div class="text-3xl font-bold text-on-surface">${total}</div>
    </div>
    
    <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm flex flex-col gap-2">
      <div class="flex justify-between items-center text-on-surface-variant"><span class="text-sm font-medium">Выполнено</span><span class="material-symbols-outlined text-[20px] text-green-600">check_circle</span></div>
      <div class="text-3xl font-bold text-green-600">${completed}</div>
      <div class="w-full bg-surface-variant rounded-full h-1.5 mt-auto">
        <div class="bg-green-500 h-1.5 rounded-full" style="width: ${pct}%"></div>
      </div>
    </div>

    <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm flex flex-col gap-2">
      <div class="flex justify-between items-center text-on-surface-variant"><span class="text-sm font-medium">В процессе</span><span class="material-symbols-outlined text-[20px] text-orange-500">hourglass_empty</span></div>
      <div class="text-3xl font-bold text-orange-500">${solving}</div>
    </div>

    <div class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm flex flex-col gap-2">
      <div class="flex justify-between items-center text-on-surface-variant"><span class="text-sm font-medium">Ожидает</span><span class="material-symbols-outlined text-[20px]">pending_actions</span></div>
      <div class="text-3xl font-bold text-on-surface">${newCount}</div>
    </div>

    <div class="col-span-full bg-gradient-to-br from-primary to-secondary rounded-xl p-8 shadow-sm flex flex-col gap-4 text-white relative overflow-hidden mt-4">
      <div class="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="flex items-center gap-3 mb-2">
        <span class="material-symbols-outlined text-[32px]">psychology</span>
        <h3 class="text-2xl font-bold">ИИ-Аналитика успеваемости</h3>
      </div>
      
      <div class="flex flex-col gap-3 relative z-10">
        ${weakSubject ? `
          <div class="flex items-start gap-3 bg-black/20 p-4 rounded-lg backdrop-blur-sm border border-white/10">
            <span class="material-symbols-outlined text-yellow-300">warning</span>
            <p class="text-sm leading-relaxed">Слабое место: <strong>${weakSubject[0]}</strong> — ${weakSubject[1]} нерешённых заданий. Рекомендуем уделить этой теме больше времени.</p>
          </div>
        ` : ''}
        ${strongSubject ? `
          <div class="flex items-start gap-3 bg-black/20 p-4 rounded-lg backdrop-blur-sm border border-white/10">
            <span class="material-symbols-outlined text-green-300">trending_up</span>
            <p class="text-sm leading-relaxed">Сильная сторона: <strong>${strongSubject[0]}</strong> — ${strongSubject[1]} решённых. Отлично разбираетесь!</p>
          </div>
        ` : ''}
      </div>

      ${weakSubject ? `
        <button class="mt-4 self-start bg-white text-primary px-6 py-2.5 rounded-lg font-semibold text-sm shadow-lg hover:bg-surface-container transition-colors flex items-center gap-2" onclick="generateTrainingGuide('${weakSubject[0]}')">
          <span class="material-symbols-outlined text-[18px]">fitness_center</span>
          Сгенерировать ИИ-тренировку по «${weakSubject[0]}»
        </button>
      ` : ''}
    </div>
  `;
}

function generateTrainingGuide(subjectName) {
  showToast(`ИИ генерирует гайд по «${subjectName}»... (демо)`);
  // In production: API call to ChatGPT/Anthropic with prompt:
  // "Сгенерируй персональный гайд и 5 лёгких задач по теме {subjectName} для ученика {classLevel} класса"
}

// ===== START =====
document.addEventListener('DOMContentLoaded', init);
