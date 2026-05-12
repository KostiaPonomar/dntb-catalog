import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CatalogService } from '../../services/catalog.service';
import { Category, NewsItem, Publication } from '../../models/publication.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <!-- HERO -->
    <section class="hero">
      <div class="container hero-inner">
        <div class="hero-label">ДЕРЖАВНА НАУКОВО-ТЕХНІЧНА БІБЛІОТЕКА</div>
        <h1>Електронний каталог<br>науково-технічної літератури</h1>
        <p class="hero-sub">
          Пошук у фондах: монографії, дисертаційні роботи, патенти та авторські свідоцтва
        </p>
        <div class="search-box">
          <input
            type="text"
            [(ngModel)]="searchQuery"
            (keyup.enter)="search()"
            placeholder="Назва, автор, ключове слово, УДК..."
          >
          <button class="btn" (click)="search()">Шукати</button>
        </div>
        <div class="stats">
          <div class="stat">
            <div class="stat-num">{{ stats.books }}</div>
            <div class="stat-label">Книг</div>
          </div>
          <div class="stat-sep"></div>
          <div class="stat">
            <div class="stat-num">{{ stats.dissertations }}</div>
            <div class="stat-label">Дисертацій</div>
          </div>
          <div class="stat-sep"></div>
          <div class="stat">
            <div class="stat-num">{{ stats.patents }}</div>
            <div class="stat-label">Патентів</div>
          </div>
          <div class="stat-sep"></div>
          <div class="stat">
            <div class="stat-num">{{ categories.length }}</div>
            <div class="stat-label">Рубрик</div>
          </div>
        </div>
      </div>
    </section>

    <!-- CATEGORIES -->
    <section class="container section">
      <h2 class="section-title">Тематичні рубрики</h2>
      <div class="categories">
        <a
          *ngFor="let cat of categories"
          [routerLink]="['/catalog']"
          [queryParams]="{category: cat.name}"
          class="category"
        >
          <div class="cat-marker"></div>
          <div class="cat-name">{{ cat.name }}</div>
        </a>
      </div>
    </section>

    <!-- NEWS -->
    <section class="container section">
      <h2 class="section-title">Новини та оголошення</h2>
      <div class="news">
        <article *ngFor="let item of news" class="news-item">
          <div class="news-date">{{ formatDate(item.date) }}</div>
          <h3 class="news-title">{{ item.title }}</h3>
          <p>{{ item.summary }}</p>
        </article>
      </div>
    </section>

    <!-- RESOURCES -->
    <section class="container section">
      <h2 class="section-title">Інформаційні ресурси</h2>
      <div class="resources">
        <div class="resource">
          <div class="res-number">01</div>
          <h3>Web of Science</h3>
          <p>Доступ до однієї з найбільших наукометричних баз світу</p>
        </div>
        <div class="resource">
          <div class="res-number">02</div>
          <h3>Scopus</h3>
          <p>Реферативна база даних рецензованих наукових журналів</p>
        </div>
        <div class="resource">
          <div class="res-number">03</div>
          <h3>Open Access</h3>
          <p>Відкритий доступ до повнотекстових наукових публікацій</p>
        </div>
        <div class="resource">
          <div class="res-number">04</div>
          <h3>ORCID Україна</h3>
          <p>Національний консорціум ідентифікаторів дослідників</p>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
      color: white;
      padding: 3.5rem 0 3rem;
      margin: -2rem 0 3rem;
      position: relative;
      overflow: hidden;
      border-bottom: 4px solid var(--color-accent-dark);
    }
    .hero::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background-image:
        radial-gradient(circle at 20% 30%, rgba(255,255,255,0.04) 0%, transparent 50%),
        radial-gradient(circle at 80% 70%, rgba(212, 165, 116, 0.08) 0%, transparent 50%);
    }
    .hero-inner {
      position: relative;
      z-index: 1;
    }
    .hero-label {
      font-size: 0.82rem;
      letter-spacing: 0.15em;
      opacity: 0.7;
      margin-bottom: 0.85rem;
      font-weight: 700;
    }
    .hero h1 {
      color: white;
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }
    .hero-sub {
      font-size: 1.1rem;
      opacity: 0.88;
      margin-bottom: 2rem;
      max-width: 700px;
    }
    .search-box {
      display: flex;
      gap: 0.75rem;
      max-width: 720px;
      margin-bottom: 2.5rem;
    }
    .search-box input {
      flex: 1;
      padding: 0.85rem 1.1rem;
      font-size: 1rem;
      border: none;
    }
    .search-box .btn {
      padding: 0.85rem 2rem;
      background: var(--color-accent-dark);
    }
    .search-box .btn:hover {
      background: #8a6740;
    }
    .stats {
      display: flex;
      gap: 2rem;
      flex-wrap: wrap;
      align-items: center;
    }
    .stat-sep {
      width: 1px;
      height: 40px;
      background: rgba(255,255,255,0.2);
    }
    .stat-num {
      font-family: var(--font-serif);
      font-size: 2.4rem;
      font-weight: 700;
      color: var(--color-accent);
      line-height: 1;
    }
    .stat-label {
      font-size: 0.78rem;
      opacity: 0.85;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      margin-top: 0.3rem;
    }

    .section {
      margin: 3rem auto;
    }
    .section-title {
      position: relative;
      padding-bottom: 0.6rem;
      margin-bottom: 1.75rem;
    }
    .section-title::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: 0;
      width: 60px;
      height: 3px;
      background: var(--color-accent);
    }

    .categories {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 0.85rem;
    }
    .category {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      padding: 1rem 1.1rem;
      border-radius: var(--radius);
      transition: all 0.2s;
      text-decoration: none;
      color: var(--color-text);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      border-left: 3px solid var(--color-primary);
    }
    .category:hover {
      border-left-color: var(--color-accent-dark);
      transform: translateX(2px);
      box-shadow: var(--shadow-md);
      text-decoration: none;
    }
    .cat-marker {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--color-accent);
      flex-shrink: 0;
    }
    .cat-name {
      font-weight: 700;
      font-size: 0.92rem;
    }

    .news {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.25rem;
    }
    .news-item {
      background: var(--color-surface);
      border-left: 4px solid var(--color-accent);
      padding: 1.25rem 1.5rem;
      box-shadow: var(--shadow-sm);
    }
    .news-date {
      color: var(--color-primary);
      font-size: 0.82rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.5rem;
    }
    .news-title {
      font-size: 1.05rem;
      margin-bottom: 0.5rem;
    }
    .news-item p {
      font-size: 0.92rem;
      color: var(--color-text-muted);
      margin: 0;
    }

    .resources {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
    }
    .resource {
      background: var(--color-surface);
      padding: 1.5rem 1.25rem;
      border: 1px solid var(--color-border);
      border-top: 3px solid var(--color-primary);
      transition: all 0.2s;
      position: relative;
    }
    .resource:hover {
      transform: translateY(-3px);
      box-shadow: var(--shadow-md);
      border-top-color: var(--color-accent-dark);
    }
    .res-number {
      font-family: var(--font-serif);
      font-size: 1.6rem;
      color: var(--color-accent-dark);
      font-weight: 700;
      margin-bottom: 0.5rem;
      letter-spacing: 0.05em;
    }
    .resource h3 {
      font-size: 1.05rem;
      margin-bottom: 0.5rem;
    }
    .resource p {
      font-size: 0.88rem;
      color: var(--color-text-muted);
      margin: 0;
      line-height: 1.5;
    }

    @media (max-width: 768px) {
      .hero h1 { font-size: 1.75rem; }
      .search-box { flex-direction: column; }
      .stats { gap: 1.25rem; }
      .stat-num { font-size: 1.9rem; }
      .stat-sep { display: none; }
    }
  `]
})
export class HomeComponent implements OnInit {
  private catalog = inject(CatalogService);
  private router = inject(Router);

  searchQuery = '';
  categories: Category[] = [];
  news: NewsItem[] = [];
  publications: Publication[] = [];
  stats = { books: 0, dissertations: 0, patents: 0 };

  ngOnInit() {
    this.catalog.getCategories().subscribe(c => this.categories = c);
    this.catalog.getNews().subscribe(n => this.news = n);
    this.catalog.getPublications().subscribe(p => {
      this.publications = p;
      this.stats.books = p.filter(x => x.type === 'book').length;
      this.stats.dissertations = p.filter(x => x.type === 'dissertation').length;
      this.stats.patents = p.filter(x => x.type === 'patent').length;
    });
  }

  search() {
    this.router.navigate(['/catalog'], {
      queryParams: this.searchQuery ? { q: this.searchQuery } : {}
    });
  }

  formatDate(date: string): string {
    const d = new Date(date);
    const months = ['січня','лютого','березня','квітня','травня','червня',
                    'липня','серпня','вересня','жовтня','листопада','грудня'];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }
}
