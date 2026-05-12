import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="container">
      <p class="breadcrumbs"><a routerLink="/">Головна</a> / Про каталог</p>

      <div class="content">
        <h1>Про електронний каталог</h1>

        <section>
          <p class="lead">
            Електронний каталог науково-технічної бібліотеки — це сучасна інформаційно-пошукова
            система, що забезпечує доступ до бібліографічних описів наукових монографій, дисертаційних
            робіт та патентних документів.
          </p>
        </section>

        <section class="block">
          <h2>Призначення системи</h2>
          <p>
            Система призначена для забезпечення інформаційної підтримки наукових досліджень,
            навчального процесу у закладах вищої освіти та поширення науково-технічної інформації.
            Каталог дозволяє користувачам здійснювати багатоаспектний пошук документів за різними
            бібліографічними ознаками.
          </p>
        </section>

        <section class="block">
          <h2>Основні можливості</h2>
          <ul>
            <li>Багатоаспектний пошук за назвою, автором, ключовими словами, УДК</li>
            <li>Фільтрація за типом видання, роком, мовою, тематичною рубрикою</li>
            <li>Перегляд повної бібліографічної інформації про публікацію</li>
            <li>Формування бібліографічного опису згідно з ДСТУ 8302:2015</li>
            <li>Інформація про наявність примірників у бібліотеці</li>
            <li>Інтеграція з міжнародними наукометричними базами (планується)</li>
          </ul>
        </section>

        <section class="block">
          <h2>Технологічна основа</h2>
          <div class="tech-grid">
            <div class="tech-card">
              <div class="tech-num">01</div>
              <h3>Angular 17</h3>
              <p>Сучасний фронтенд-фреймворк для побудови SPA</p>
            </div>
            <div class="tech-card">
              <div class="tech-num">02</div>
              <h3>TypeScript</h3>
              <p>Статична типізація для надійності коду</p>
            </div>
            <div class="tech-card">
              <div class="tech-num">03</div>
              <h3>RxJS</h3>
              <p>Реактивне програмування та робота з потоками даних</p>
            </div>
            <div class="tech-card">
              <div class="tech-num">04</div>
              <h3>SCSS</h3>
              <p>Розширений препроцесор CSS</p>
            </div>
          </div>
        </section>

        <section class="block">
          <h2>Архітектурні принципи</h2>
          <ul>
            <li><strong>Standalone Components</strong> — модульний підхід до компонентів</li>
            <li><strong>Lazy Loading</strong> — відкладене завантаження маршрутів</li>
            <li><strong>Service Layer</strong> — окремий шар бізнес-логіки</li>
            <li><strong>Reactive Forms / Observables</strong> — реактивна обробка даних</li>
            <li><strong>Responsive Design</strong> — адаптивний інтерфейс</li>
          </ul>
        </section>

        <section class="block">
          <h2>Партнери та інформаційні ресурси</h2>
          <p>Каталог підтримує інтеграцію з провідними науковими ресурсами:</p>
          <ul>
            <li>Web of Science Core Collection</li>
            <li>Scopus (Elsevier)</li>
            <li>ScienceDirect</li>
            <li>SpringerLink</li>
            <li>ORCID Україна</li>
            <li>Research4Life</li>
            <li>OUCI — Open Ukrainian Citation Index</li>
          </ul>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .breadcrumbs {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      margin-bottom: 1.5rem;
    }
    .content {
      background: var(--color-surface);
      padding: 2.5rem;
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      max-width: 900px;
      margin: 0 auto;
    }
    .lead {
      font-size: 1.1rem;
      line-height: 1.7;
      color: var(--color-text);
      padding-left: 1.5rem;
      border-left: 4px solid var(--color-accent);
    }
    .block {
      margin-top: 2.5rem;
    }
    .block h2 {
      padding-bottom: 0.5rem;
      border-bottom: 2px solid var(--color-accent);
      margin-bottom: 1.25rem;
    }
    .block ul {
      padding-left: 1.5rem;
      line-height: 1.8;
    }
    .block li {
      margin-bottom: 0.4rem;
    }
    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 1rem;
      margin-top: 1rem;
    }
    .tech-card {
      padding: 1.5rem 1.25rem;
      background: var(--color-bg);
      border-radius: var(--radius);
      border: 1px solid var(--color-border);
      border-top: 3px solid var(--color-primary);
    }
    .tech-num {
      font-family: var(--font-serif);
      font-size: 1.6rem;
      color: var(--color-accent-dark);
      font-weight: 700;
      margin-bottom: 0.4rem;
    }
    .tech-card h3 {
      font-size: 1rem;
      margin-bottom: 0.4rem;
    }
    .tech-card p {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      margin: 0;
      line-height: 1.5;
    }
    @media (max-width: 768px) {
      .content { padding: 1.5rem; }
    }
  `]
})
export class AboutComponent {}
