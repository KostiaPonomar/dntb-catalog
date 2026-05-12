import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { Publication, Category, PublicationType, TYPE_LABELS } from '../../models/publication.model';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="page-header">
        <h1>Електронний каталог</h1>
        <p class="breadcrumbs">
          <a routerLink="/">Головна</a> / Каталог
        </p>
      </div>

      <div class="layout">
        <!-- FILTERS -->
        <aside class="filters">
          <div class="filter-block">
            <h3>Пошук</h3>
            <input
              type="text"
              [(ngModel)]="searchQuery"
              (ngModelChange)="applyFilters()"
              placeholder="Назва, автор..."
            >
          </div>

          <div class="filter-block">
            <h3>Тип видання</h3>
            <label class="check">
              <input type="checkbox" [(ngModel)]="filters.book" (change)="applyFilters()">
              <span>Книги ({{ counts.book }})</span>
            </label>
            <label class="check">
              <input type="checkbox" [(ngModel)]="filters.dissertation" (change)="applyFilters()">
              <span>Дисертації ({{ counts.dissertation }})</span>
            </label>
            <label class="check">
              <input type="checkbox" [(ngModel)]="filters.patent" (change)="applyFilters()">
              <span>Патенти ({{ counts.patent }})</span>
            </label>
          </div>

          <div class="filter-block">
            <h3>Рубрика</h3>
            <select [(ngModel)]="categoryFilter" (ngModelChange)="applyFilters()">
              <option value="">Усі рубрики</option>
              <option *ngFor="let c of categories" [value]="c.name">{{ c.name }}</option>
            </select>
          </div>

          <div class="filter-block">
            <h3>Рік видання</h3>
            <div class="year-range">
              <input type="number" [(ngModel)]="yearFrom" (ngModelChange)="applyFilters()" placeholder="від" min="1900" max="2026">
              <input type="number" [(ngModel)]="yearTo" (ngModelChange)="applyFilters()" placeholder="до" min="1900" max="2026">
            </div>
          </div>

          <button class="btn btn-outline" (click)="resetFilters()">Скинути фільтри</button>
        </aside>

        <!-- RESULTS -->
        <section class="results">
          <div class="results-header">
            <div>Знайдено: <strong>{{ filtered.length }}</strong> {{ pluralize(filtered.length) }}</div>
            <div class="sort">
              <label>Сортування:</label>
              <select [(ngModel)]="sortBy" (ngModelChange)="applyFilters()">
                <option value="year-desc">Новіші спочатку</option>
                <option value="year-asc">Старіші спочатку</option>
                <option value="title">За назвою (А-Я)</option>
                <option value="author">За автором</option>
              </select>
            </div>
          </div>

          <div *ngIf="filtered.length === 0" class="empty">
            <div class="empty-line"></div>
            <h3>Нічого не знайдено</h3>
            <p>Спробуйте змінити параметри пошуку або скинути фільтри.</p>
          </div>

          <div class="grid">
            <article *ngFor="let pub of filtered" class="pub-card card">
              <div class="pub-cover" [attr.data-type]="pub.type">
                <div class="cover-type">{{ getTypeLetter(pub.type) }}</div>
                <div class="cover-year">{{ pub.year }}</div>
              </div>
              <div class="pub-body">
                <div class="pub-meta">
                  <span class="badge" [class]="'badge-' + pub.type">{{ getTypeLabel(pub.type) }}</span>
                  <span class="pub-udc" *ngIf="pub.udc">УДК {{ pub.udc }}</span>
                </div>
                <h3 class="pub-title">
                  <a [routerLink]="['/publication', pub.id]">{{ pub.title }}</a>
                </h3>
                <p class="pub-authors">{{ pub.authors.join(', ') }}</p>
                <p class="pub-pub">{{ pub.publisher }}, {{ pub.city }}</p>
                <div class="pub-keywords">
                  <span *ngFor="let kw of pub.keywords.slice(0, 3)" class="keyword">{{ kw }}</span>
                </div>
                <div class="pub-footer">
                  <div class="availability" [class.unavail]="pub.available === 0">
                    <span class="avail-dot"></span>
                    {{ pub.available > 0 ? 'Доступно: ' + pub.available + ' з ' + pub.total : 'Немає в наявності' }}
                  </div>
                  <a [routerLink]="['/publication', pub.id]" class="btn">Детальніше</a>
                </div>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  `,
  styles: [`
    .page-header {
      margin-bottom: 2rem;
      padding-bottom: 1rem;
      border-bottom: 2px solid var(--color-accent);
    }
    .breadcrumbs {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      margin: 0;
    }

    .layout {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 2rem;
    }

    .filters {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      padding: 1.5rem;
      height: fit-content;
      position: sticky;
      top: 1rem;
    }
    .filter-block {
      margin-bottom: 1.5rem;
      padding-bottom: 1.5rem;
      border-bottom: 1px solid var(--color-border);
    }
    .filter-block:last-of-type {
      border-bottom: none;
    }
    .filter-block h3 {
      font-family: var(--font-sans);
      font-size: 0.82rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--color-primary);
      margin-bottom: 0.85rem;
    }
    .check {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.3rem 0;
      cursor: pointer;
      font-size: 0.92rem;
    }
    .check input {
      width: auto;
      margin: 0;
    }
    .year-range {
      display: flex;
      gap: 0.5rem;
    }

    .results-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 1.25rem;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      margin-bottom: 1.5rem;
      font-size: 0.95rem;
    }
    .sort {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .sort label {
      font-size: 0.9rem;
      color: var(--color-text-muted);
    }
    .sort select {
      width: auto;
    }

    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
      gap: 1.25rem;
    }
    .pub-card {
      display: flex;
      padding: 1.25rem;
      gap: 1.25rem;
    }
    .pub-cover {
      flex-shrink: 0;
      width: 78px;
      height: 108px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: 0.75rem 0.5rem;
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
      color: white;
      position: relative;
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
    }
    .pub-cover[data-type="book"] {
      background: linear-gradient(135deg, #2d6a4f 0%, #1b4332 100%);
    }
    .pub-cover[data-type="dissertation"] {
      background: linear-gradient(135deg, #6a3d9a 0%, #3c2364 100%);
    }
    .pub-cover[data-type="patent"] {
      background: linear-gradient(135deg, #b8860b 0%, #7d5b07 100%);
    }
    .pub-cover::before {
      content: '';
      position: absolute;
      top: 0.4rem;
      bottom: 0.4rem;
      left: 0.3rem;
      width: 2px;
      background: rgba(255,255,255,0.3);
    }
    .cover-type {
      font-family: var(--font-serif);
      font-size: 2.4rem;
      font-weight: 700;
      line-height: 1;
      margin-top: 0.5rem;
    }
    .cover-year {
      font-size: 0.78rem;
      letter-spacing: 0.1em;
      opacity: 0.85;
      font-weight: 700;
    }

    .pub-body {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .pub-meta {
      display: flex;
      gap: 0.6rem;
      align-items: center;
      margin-bottom: 0.5rem;
      flex-wrap: wrap;
    }
    .pub-udc {
      color: var(--color-text-muted);
      font-size: 0.78rem;
      font-family: var(--font-serif);
    }
    .pub-title {
      font-size: 1.05rem;
      line-height: 1.3;
      margin: 0 0 0.5rem;
    }
    .pub-title a {
      color: var(--color-text);
    }
    .pub-title a:hover {
      color: var(--color-primary);
    }
    .pub-authors {
      font-size: 0.9rem;
      color: var(--color-text);
      margin: 0 0 0.25rem;
      font-style: italic;
    }
    .pub-pub {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      margin: 0 0 0.75rem;
    }
    .pub-keywords {
      display: flex;
      flex-wrap: wrap;
      gap: 0.3rem;
      margin-bottom: 0.85rem;
    }
    .keyword {
      background: var(--color-bg);
      padding: 0.15rem 0.55rem;
      font-size: 0.75rem;
      border-radius: 10px;
      color: var(--color-text-muted);
    }
    .pub-footer {
      margin-top: auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.75rem;
    }
    .availability {
      font-size: 0.8rem;
      color: var(--color-success);
      font-weight: 700;
      display: flex;
      align-items: center;
      gap: 0.4rem;
    }
    .avail-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--color-success);
      box-shadow: 0 0 0 2px rgba(45,106,79,0.2);
    }
    .availability.unavail {
      color: var(--color-danger);
    }
    .availability.unavail .avail-dot {
      background: var(--color-danger);
      box-shadow: 0 0 0 2px rgba(157,41,51,0.2);
    }
    .pub-footer .btn {
      padding: 0.45rem 1rem;
      font-size: 0.8rem;
    }

    .empty {
      text-align: center;
      padding: 4rem 2rem;
      background: var(--color-surface);
      border-radius: var(--radius);
    }
    .empty-line {
      width: 60px;
      height: 3px;
      background: var(--color-accent);
      margin: 0 auto 1.5rem;
    }

    @media (max-width: 900px) {
      .layout { grid-template-columns: 1fr; }
      .filters { position: static; }
      .grid { grid-template-columns: 1fr; }
    }
  `]
})
export class CatalogComponent implements OnInit {
  private catalog = inject(CatalogService);
  private route = inject(ActivatedRoute);

  publications: Publication[] = [];
  categories: Category[] = [];
  filtered: Publication[] = [];

  searchQuery = '';
  filters = { book: true, dissertation: true, patent: true };
  categoryFilter = '';
  yearFrom: number | null = null;
  yearTo: number | null = null;
  sortBy: 'year-desc' | 'year-asc' | 'title' | 'author' = 'year-desc';

  counts = { book: 0, dissertation: 0, patent: 0 };

  ngOnInit() {
    this.catalog.getCategories().subscribe(c => this.categories = c);
    this.catalog.getPublications().subscribe(pubs => {
      this.publications = pubs;
      this.counts.book = pubs.filter(p => p.type === 'book').length;
      this.counts.dissertation = pubs.filter(p => p.type === 'dissertation').length;
      this.counts.patent = pubs.filter(p => p.type === 'patent').length;

      this.route.queryParams.subscribe(p => {
        if (p['q']) this.searchQuery = p['q'];
        if (p['category']) this.categoryFilter = p['category'];
        this.applyFilters();
      });
    });
  }

  applyFilters() {
    let result = [...this.publications];

    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase().trim();
      result = result.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.authors.some(a => a.toLowerCase().includes(q)) ||
        p.keywords.some(k => k.toLowerCase().includes(q)) ||
        (p.udc && p.udc.toLowerCase().includes(q))
      );
    }

    result = result.filter(p => this.filters[p.type]);

    if (this.categoryFilter) {
      result = result.filter(p => p.category === this.categoryFilter);
    }

    if (this.yearFrom !== null) {
      result = result.filter(p => p.year >= this.yearFrom!);
    }
    if (this.yearTo !== null) {
      result = result.filter(p => p.year <= this.yearTo!);
    }

    result.sort((a, b) => {
      switch (this.sortBy) {
        case 'year-desc': return b.year - a.year;
        case 'year-asc': return a.year - b.year;
        case 'title': return a.title.localeCompare(b.title, 'uk');
        case 'author': return a.authors[0].localeCompare(b.authors[0], 'uk');
      }
    });

    this.filtered = result;
  }

  resetFilters() {
    this.searchQuery = '';
    this.filters = { book: true, dissertation: true, patent: true };
    this.categoryFilter = '';
    this.yearFrom = null;
    this.yearTo = null;
    this.sortBy = 'year-desc';
    this.applyFilters();
  }

  getTypeLabel(t: PublicationType): string {
    return TYPE_LABELS[t];
  }

  getTypeLetter(t: PublicationType): string {
    const letters: Record<PublicationType, string> = {
      book: 'К',
      dissertation: 'Д',
      patent: 'П'
    };
    return letters[t];
  }

  pluralize(n: number): string {
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return 'видання';
    if ([2,3,4].includes(mod10) && ![12,13,14].includes(mod100)) return 'видання';
    return 'видань';
  }
}
