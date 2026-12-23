<!--suppress MarkdownUnresolvedFileReference -->

# The Best Coffee Regions

[English](#english) · [Русский](#russian) · [עברית](#hebrew) · [Español](#spanish) · [Français](#french)

<a name="english"></a>

## English

A page about six famous coffee regions — Brazil, Colombia, India, Ethiopia, Costa Rica and Kenya. The cards are rendered from a data file, and each region has its own music.

**Live demo:** https://dubnovalexey.github.io/Best-Coffee-Regions_05L/

### Quick tour

Choose a region, play its music, then select another card to compare the content and playback. The external “Learn more” link opens a reference page.

For source review, follow `js/data.js` → `js/render.js` → `js/audio-player.js`; `js/main.js` initializes rendering before binding playback. No build step or account is required.

The language links above switch the documentation; they do not translate the existing demo interface.

### How it is built

- `js/data.js` — the regions: name, description, track and a link to read more.
- `js/render.js` — builds the cards from the data; `js/audio-player.js` — the music; `js/main.js` connects everything.
- `fonts/` — the page's own copies of Playfair Display and Poppins (SIL Open Font License, `fonts/OFL.txt`); nothing is requested from Google Fonts.
- `img/light/` — light AVIF copies of the photos; the original files stay as a fallback. Replacing a photo? Replace its light copy too.

### Music

Each region plays its own track.

- India — Carbon Based Lifeforms, "Photosynthesis"
- Kenya — Kazdoura, "Khayal"

The music belongs to its authors and is used only in this non-commercial study project. If you hold the rights to a track and want it removed, please open an issue and I will remove it.

### Tech stack

HTML5 · CSS3 · JavaScript (DOM, data-driven rendering) · `<audio>` · GitHub Pages

### Run locally

Open `index.html` in a browser.

### Planned improvements

These are proposals, not currently implemented features.

- Visual: add a compact taste profile and a coffee-bean favicon that remains legible at small sizes.
- Engineering: make Play/Pause a keyboard-accessible control and keep a permanent regression test for rapid track changes.
- Functionality: add taste filters and an optional map; keep the current six-region guide usable without them.

---

<a name="russian"></a>

## Русский

**Лучшие кофейные регионы**

Страница о шести знаменитых кофейных регионах — Бразилии, Колумбии, Индии, Эфиопии, Коста-Рике и Кении. Карточки строятся из файла данных, у каждого региона своя музыка.

**Демо:** https://dubnovalexey.github.io/Best-Coffee-Regions_05L/

### Быстрый просмотр

Выберите регион, включите музыку и перейдите к другой карточке: сравните содержание и переключение треков. Ссылка «Learn more» открывает внешний справочный материал.

Для разбора кода проследите `js/data.js` → `js/render.js` → `js/audio-player.js`; `js/main.js` сначала строит карточки, затем связывает плеер. Сборка и аккаунт не нужны.

Языковые ссылки выше переключают документацию, а не переводят существующий интерфейс демо.

### Как устроено

- `js/data.js` — регионы: название, описание, трек и ссылка «подробнее».
- `js/render.js` строит карточки из данных; `js/audio-player.js` — музыка; `js/main.js` соединяет всё вместе.
- `fonts/` — свои копии шрифтов Playfair Display и Poppins (лицензия SIL Open Font License, `fonts/OFL.txt`); к Google Fonts страница не обращается.
- `img/light/` — лёгкие копии фото в AVIF; прежние файлы остались запасными. Меняете фото — замените и его лёгкую копию.

### Музыка

У каждого региона свой трек.

- Индия — Carbon Based Lifeforms, «Photosynthesis»
- Кения — Kazdoura, «Khayal»

Музыка принадлежит авторам и используется только в этом некоммерческом учебном проекте. Если вы правообладатель и хотите, чтобы трек убрали, откройте issue — уберу.

### Стек

HTML5 · CSS3 · JavaScript (DOM, вывод из данных) · `<audio>` · GitHub Pages

### Как запустить

Откройте `index.html` в браузере.

### План развития

Это предложения, а не уже реализованные возможности.

- Визуал: добавить компактный профиль вкуса и читаемый в малом размере favicon кофейного зерна.
- Инженерия: выделить доступный с клавиатуры Play/Pause и постоянный регрессионный тест быстрых смен трека.
- Функции: добавить фильтр вкуса и необязательную карту, сохранив простой просмотр шести регионов.

---

<a name="hebrew"></a>

<div dir="rtl">

## עברית

**אזורי הקפה הטובים ביותר**

דף על שישה אזורי קפה מפורסמים — ברזיל, קולומביה, הודו, אתיופיה, קוסטה ריקה וקניה. הכרטיסים נבנים מקובץ נתונים, ולכל אזור מוזיקה משלו.

**הדגמה:** https://dubnovalexey.github.io/Best-Coffee-Regions_05L/

### סיור קצר

בחרו אזור, הפעילו את המוזיקה ועברו לכרטיס אחר כדי להשוות תוכן והחלפת רצועות. הקישור “Learn more” פותח מקור מידע חיצוני.

לעיון בקוד: `js/data.js` → `js/render.js` → `js/audio-player.js`. הקובץ `js/main.js` בונה את הכרטיסים לפני חיבור הנגן. אין צורך בבנייה או בחשבון.

קישורי השפה למעלה מחליפים את התיעוד, ולא מתרגמים את ממשק ההדגמה הקיים.

### גופנים ותמונות

- `fonts/` — עותקים מקומיים של הגופנים Playfair Display ו‑Poppins (רישיון SIL Open Font License, `fonts/OFL.txt`); הדף אינו פונה אל Google Fonts.
- `img/light/` — עותקי AVIF קלים של התמונות; הקבצים המקוריים נשארו כגיבוי. מחליפים תמונה? החליפו גם את העותק הקל שלה.

### מוזיקה

לכל אזור רצועה משלו.

- הודו — Carbon Based Lifeforms, "Photosynthesis"
- קניה — Kazdoura, "Khayal"

המוזיקה שייכת ליוצריה ומשמשת רק בפרויקט לימודי לא מסחרי זה. בעלי זכויות שרוצים שרצועה תוסר מוזמנים לפתוח issue ואסיר אותה.

### טכנולוגיות

HTML5 · CSS3 · JavaScript · GitHub Pages

### הרצה מקומית

פתחו את `index.html` בדפדפן.

### שיפורים מתוכננים

אלה הצעות, לא יכולות שכבר מומשו.

- חזות: להוסיף פרופיל טעם תמציתי וסמל פולי קפה קריא גם בגודל קטן.
- הנדסה: להוסיף כפתור Play/Pause נגיש במקלדת ובדיקת נסיגה קבועה להחלפת רצועות מהירה.
- יכולות: סינון לפי טעם ומפה אופציונלית, תוך שמירת הגישה הפשוטה לששת האזורים.

</div>

---

<a name="spanish"></a>

## Español

**Las mejores regiones cafeteras**

Una página sobre seis famosas regiones cafeteras: Brasil, Colombia, India, Etiopía, Costa Rica y Kenia. Las tarjetas se generan a partir de un archivo de datos y cada región tiene su propia música.

**Demo:** https://dubnovalexey.github.io/Best-Coffee-Regions_05L/

### Recorrido rápido

Elija una región, ponga la música y pase a otra tarjeta: compare el contenido y el cambio de pista. El enlace «Learn more» abre material de referencia externo.

Para leer el código, siga `js/data.js` → `js/render.js` → `js/audio-player.js`; `js/main.js` primero construye las tarjetas y luego conecta el reproductor. No hace falta compilar ni tener cuenta.

Los enlaces de idioma de arriba cambian la documentación; no traducen la interfaz de la demo.

### Cómo está hecho

- `js/data.js` — las regiones: nombre, descripción, pista y enlace «más información».
- `js/render.js` construye las tarjetas a partir de los datos; `js/audio-player.js` — la música; `js/main.js` lo une todo.
- `fonts/` — copias propias de Playfair Display y Poppins (licencia SIL Open Font License, `fonts/OFL.txt`); la página no se conecta a Google Fonts.
- `img/light/` — copias ligeras de las fotos en AVIF; los archivos originales quedan como respaldo. Si cambia una foto, cambie también su copia ligera.

### Música

Cada región tiene su pista.

- India — Carbon Based Lifeforms, «Photosynthesis»
- Kenia — Kazdoura, «Khayal»

La música pertenece a sus autores y solo se usa en este proyecto educativo sin fines comerciales. Si usted es titular de los derechos y quiere que se retire una pista, abra un issue y la quitaré.

### Tecnologías

HTML5 · CSS3 · JavaScript (DOM, salida desde datos) · `<audio>` · GitHub Pages

### Cómo ejecutarlo

Abra `index.html` en el navegador.

### Plan de desarrollo

Son propuestas, no funciones ya implementadas.

- Visual: añadir un perfil de sabor compacto y un favicon de grano de café legible en tamaño pequeño.
- Ingeniería: un botón Play/Pause accesible con el teclado y una prueba de regresión permanente para los cambios rápidos de pista.
- Funciones: añadir un filtro de sabor y un mapa opcional, manteniendo la vista sencilla de las seis regiones.

---

<a name="french"></a>

## Français

**Les meilleures régions du café**

Une page sur six célèbres régions caféières : le Brésil, la Colombie, l'Inde, l'Éthiopie, le Costa Rica et le Kenya. Les cartes sont construites à partir d'un fichier de données, et chaque région a sa propre musique.

**Démo :** https://dubnovalexey.github.io/Best-Coffee-Regions_05L/

### Visite rapide

Choisissez une région, lancez la musique et passez à une autre carte : comparez le contenu et le changement de piste. Le lien « Learn more » ouvre une source externe.

Pour lire le code, suivez `js/data.js` → `js/render.js` → `js/audio-player.js` ; `js/main.js` construit d'abord les cartes, puis branche le lecteur. Ni compilation ni compte ne sont nécessaires.

Les liens de langue ci-dessus changent la documentation ; ils ne traduisent pas l'interface de la démo.

### Comment c'est fait

- `js/data.js` — les régions : nom, description, piste et lien « en savoir plus ».
- `js/render.js` construit les cartes à partir des données ; `js/audio-player.js` — la musique ; `js/main.js` relie le tout.
- `fonts/` — copies locales de Playfair Display et Poppins (licence SIL Open Font License, `fonts/OFL.txt`) ; la page ne contacte pas Google Fonts.
- `img/light/` — copies légères des photos en AVIF ; les fichiers d'origine restent en secours. Si vous remplacez une photo, remplacez aussi sa copie légère.

### Musique

Chaque région a sa piste.

- Inde — Carbon Based Lifeforms, « Photosynthesis »
- Kenya — Kazdoura, « Khayal »

La musique appartient à ses auteurs et n'est utilisée que dans ce projet d'étude non commercial. Si vous êtes titulaire des droits et souhaitez qu'une piste soit retirée, ouvrez une issue : je la retirerai.

### Technologies

HTML5 · CSS3 · JavaScript (DOM, rendu à partir des données) · `<audio>` · GitHub Pages

### Lancer le projet

Ouvrez `index.html` dans le navigateur.

### Pistes d'évolution

Ce sont des propositions, pas des fonctions déjà réalisées.

- Visuel : ajouter un profil aromatique compact et un favicon en grain de café lisible en petit format.
- Ingénierie : un bouton Play/Pause accessible au clavier et un test de non-régression permanent pour les changements rapides de piste.
- Fonctions : ajouter un filtre par goût et une carte facultative, en gardant la vue simple des six régions.
