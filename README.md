# Електронний каталог НТБ

Веб-застосунок електронного каталогу науково-технічної бібліотеки. Розроблено на Angular 17 + TypeScript у стилістиці науково-технічних бібліотек України.

## Технології

- **Angular 17** (standalone components, lazy loading)
- **TypeScript 5.4**
- **RxJS 7**
- **SCSS** (з CSS custom properties)
- **json-server** як mock backend

## Структура проекту

```
dntb-catalog/
├── db.json                       # фейкова база даних
├── package.json
├── angular.json
├── tsconfig.json
├── tsconfig.app.json
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.scss
    └── app/
        ├── app.component.ts
        ├── app.config.ts
        ├── app.routes.ts
        ├── models/
        │   └── publication.model.ts
        ├── services/
        │   └── catalog.service.ts
        ├── components/
        │   ├── header/header.component.ts
        │   └── footer/footer.component.ts
        └── pages/
            ├── home/home.component.ts
            ├── catalog/catalog.component.ts
            ├── publication-detail/publication-detail.component.ts
            └── about/about.component.ts
```

## Передумови

- Node.js 18+
- npm 9+
- Angular CLI 17 (`npm install -g @angular/cli@17`)

## Запуск

### 1. Встановити залежності

```bash
npm install
```

### 2. Запустити одночасно фронт і API

```bash
npm run dev
```

Це запустить:
- json-server на `http://localhost:3000` (API)
- Angular dev server на `http://localhost:4200` (UI)

### Альтернативно — два термінали

**Термінал 1 (API):**
```bash
npm run api
```

**Термінал 2 (Angular):**
```bash
npm start
```

## Функціональність

### Реалізовано
- — Головна сторінка з пошуком, статистикою, рубриками, новинами
- — Каталог з фільтрами (тип, рубрика, рік), сортуванням, пошуком
- — Деталі публікації з повним бібліографічним описом
- — Підтримка трьох типів видань: книги, дисертації, патенти
- — Адаптивний дизайн
- — Маршрутизація з lazy loading
- — Бібліографічний опис згідно ДСТУ 8302:2015

### Архітектура

- **Standalone components** — без NgModule
- **Lazy loading** — кожна сторінка завантажується окремо
- **Reactive programming** — RxJS Observable
- **Strict TypeScript** — суворі налаштування типізації

## API Endpoints (json-server)

- `GET /publications` — список усіх публікацій
- `GET /publications/:id` — публікація за id
- `GET /categories` — список рубрик
- `GET /news` — новини

## Виконані завдання практики

1. — Ознайомлення з Angular та TypeScript
2. — Вивчення структури Angular-коду
3. — Власний веб-застосунок з графічним інтерфейсом
4. Готова основа для підготовки бакалаврської роботи
