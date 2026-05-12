import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CatalogService } from '../../services/catalog.service';
import { Publication, PublicationType, TYPE_LABELS } from '../../models/publication.model';

@Component({
  selector: 'app-publication-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container" *ngIf="pub">
      <p class="breadcrumbs">
        <a routerLink="/">Головна</a> /
        <a routerLink="/catalog">Каталог</a> /
        {{ pub.title }}
      </p>

      <div class="detail">
        <aside class="side">
          <div class="cover" [attr.data-type]="pub.type">
            <div class="cover-type-large">{{ getTypeLetter() }}</div>
            <div class="cover-label">{{ getTypeLabel() }}</div>
            <div class="cover-year">{{ pub.year }}</div>
          </div>
          <div class="availability-box" [class.unavail]="pub.available === 0">
            <div class="avail-status">
              <span class="avail-dot"></span>
              {{ pub.available > 0 ? 'Доступно' : 'Зайнято' }}
            </div>
            <div class="avail-count" *ngIf="pub.available > 0">
              {{ pub.available }} з {{ pub.total }} примірників
            </div>
          </div>
          <button class="btn full" [disabled]="pub.available === 0">
            Замовити
          </button>
          <button class="btn btn-outline full" (click)="share()">
            Копіювати посилання
          </button>
        </aside>

        <main class="content">
          <div class="header-row">
            <span class="badge" [class]="'badge-' + pub.type">{{ getTypeLabel() }}</span>
            <span class="year">{{ pub.year }} рік</span>
          </div>

          <h1>{{ pub.title }}</h1>
          <p class="authors">{{ pub.authors.join(', ') }}</p>

          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Видавництво</div>
              <div class="info-value">{{ pub.publisher }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Місце видання</div>
              <div class="info-value">{{ pub.city }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Рік</div>
              <div class="info-value">{{ pub.year }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Мова</div>
              <div class="info-value">{{ pub.language }}</div>
            </div>
            <div class="info-item" *ngIf="pub.udc">
              <div class="info-label">УДК</div>
              <div class="info-value">{{ pub.udc }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Рубрика</div>
              <div class="info-value">{{ pub.category }}</div>
            </div>

            <!-- Book specific -->
            <ng-container *ngIf="pub.type === 'book'">
              <div class="info-item" *ngIf="pub.pages">
                <div class="info-label">Сторінок</div>
                <div class="info-value">{{ pub.pages }}</div>
              </div>
              <div class="info-item" *ngIf="pub.isbn">
                <div class="info-label">ISBN</div>
                <div class="info-value">{{ pub.isbn }}</div>
              </div>
            </ng-container>

            <!-- Dissertation specific -->
            <ng-container *ngIf="pub.type === 'dissertation'">
              <div class="info-item" *ngIf="pub.degree">
                <div class="info-label">Ступінь</div>
                <div class="info-value">{{ pub.degree }}</div>
              </div>
              <div class="info-item" *ngIf="pub.specialty">
                <div class="info-label">Спеціальність</div>
                <div class="info-value">{{ pub.specialty }}</div>
              </div>
              <div class="info-item" *ngIf="pub.supervisor">
                <div class="info-label">Науковий керівник</div>
                <div class="info-value">{{ pub.supervisor }}</div>
              </div>
              <div class="info-item" *ngIf="pub.pages">
                <div class="info-label">Сторінок</div>
                <div class="info-value">{{ pub.pages }}</div>
              </div>
            </ng-container>

            <!-- Patent specific -->
            <ng-container *ngIf="pub.type === 'patent'">
              <div class="info-item" *ngIf="pub.patentNumber">
                <div class="info-label">Номер патенту</div>
                <div class="info-value">{{ pub.patentNumber }}</div>
              </div>
              <div class="info-item" *ngIf="pub.applicationDate">
                <div class="info-label">Дата заявки</div>
                <div class="info-value">{{ pub.applicationDate }}</div>
              </div>
              <div class="info-item" *ngIf="pub.issueDate">
                <div class="info-label">Дата видачі</div>
                <div class="info-value">{{ pub.issueDate }}</div>
              </div>
              <div class="info-item" *ngIf="pub.ipc">
                <div class="info-label">МПК</div>
                <div class="info-value">{{ pub.ipc }}</div>
              </div>
            </ng-container>
          </div>

          <section class="block">
            <h2>Анотація</h2>
            <p class="abstract">{{ pub.abstract }}</p>
          </section>

          <section class="block">
            <h2>Ключові слова</h2>
            <div class="keywords">
              <span *ngFor="let kw of pub.keywords" class="kw-tag">{{ kw }}</span>
            </div>
          </section>

          <section class="block">
            <h2>Бібліографічний опис</h2>
            <div class="bib-record">
              {{ formatBibliography() }}
            </div>
          </section>
        </main>
      </div>
    </div>

    <div *ngIf="loading" class="loading">
      <p>Завантаження...</p>
    </div>

    <div *ngIf="!loading && !pub" class="container">
      <div class="error">
        <h2>Публікацію не знайдено</h2>
        <a routerLink="/catalog" class="btn">Повернутися до каталогу</a>
      </div>
    </div>
  `,
  styles: [`
    .breadcrumbs {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      margin-bottom: 1.5rem;
    }

    .detail {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 2.5rem;
      background: var(--color-surface);
      padding: 2rem;
      border-radius: var(--radius);
      box-shadow: var(--shadow-sm);
    }

    .side {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .cover {
      width: 100%;
      aspect-ratio: 3/4;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
      color: white;
      border-radius: var(--radius);
      box-shadow: var(--shadow-md);
      position: relative;
      background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-light) 100%);
    }
    .cover[data-type="book"] {
      background: linear-gradient(135deg, #2d6a4f 0%, #1b4332 100%);
    }
    .cover[data-type="dissertation"] {
      background: linear-gradient(135deg, #6a3d9a 0%, #3c2364 100%);
    }
    .cover[data-type="patent"] {
      background: linear-gradient(135deg, #b8860b 0%, #7d5b07 100%);
    }
    .cover::before {
      content: '';
      position: absolute;
      top: 1rem;
      bottom: 1rem;
      left: 0.8rem;
      width: 3px;
      background: rgba(255,255,255,0.3);
    }
    .cover-type-large {
      font-family: var(--font-serif);
      font-size: 6rem;
      font-weight: 700;
      line-height: 1;
    }
    .cover-label {
      font-size: 0.85rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      margin-top: 0.5rem;
      opacity: 0.95;
    }
    .cover-year {
      font-family: var(--font-serif);
      font-size: 1.25rem;
      margin-top: 1rem;
      letter-spacing: 0.1em;
      opacity: 0.9;
    }

    .availability-box {
      padding: 1rem;
      background: #e8f5e9;
      border-left: 4px solid var(--color-success);
      border-radius: var(--radius);
    }
    .availability-box.unavail {
      background: #ffebee;
      border-left-color: var(--color-danger);
    }
    .avail-status {
      font-weight: 700;
      color: var(--color-success);
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .avail-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--color-success);
    }
    .availability-box.unavail .avail-status {
      color: var(--color-danger);
    }
    .availability-box.unavail .avail-dot {
      background: var(--color-danger);
    }
    .avail-count {
      font-size: 0.85rem;
      color: var(--color-text-muted);
      margin-top: 0.25rem;
      padding-left: 1.1rem;
    }

    .full { width: 100%; }
    .full:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .header-row {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-bottom: 1rem;
    }
    .year {
      color: var(--color-text-muted);
      font-size: 0.9rem;
    }

    .content h1 {
      font-size: 1.85rem;
      margin-bottom: 0.75rem;
    }
    .authors {
      font-size: 1.1rem;
      color: var(--color-text);
      font-style: italic;
      margin-bottom: 2rem;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      padding: 1.5rem;
      background: var(--color-bg);
      border-radius: var(--radius);
      margin-bottom: 2rem;
    }
    .info-label {
      font-size: 0.72rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--color-text-muted);
      font-weight: 700;
      margin-bottom: 0.2rem;
    }
    .info-value {
      font-size: 0.95rem;
      color: var(--color-text);
    }

    .block {
      margin-bottom: 2rem;
    }
    .block h2 {
      font-size: 1.2rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid var(--color-accent);
      margin-bottom: 1rem;
      position: relative;
    }
    .abstract {
      line-height: 1.7;
      text-align: justify;
    }

    .keywords {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    .kw-tag {
      background: var(--color-primary);
      color: white;
      padding: 0.35rem 0.85rem;
      border-radius: 16px;
      font-size: 0.85rem;
    }

    .bib-record {
      padding: 1rem 1.25rem;
      background: var(--color-bg);
      border-left: 3px solid var(--color-primary);
      font-family: var(--font-serif);
      font-style: italic;
      line-height: 1.6;
    }

    .loading, .error {
      text-align: center;
      padding: 4rem 2rem;
    }

    @media (max-width: 768px) {
      .detail { grid-template-columns: 1fr; padding: 1.25rem; }
      .info-grid { grid-template-columns: 1fr; }
      .cover { max-width: 200px; margin: 0 auto; }
    }
  `]
})
export class PublicationDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private catalog = inject(CatalogService);

  pub: Publication | null = null;
  loading = true;

  ngOnInit() {
    this.route.params.subscribe(p => {
      const id = +p['id'];
      this.catalog.getPublication(id).subscribe({
        next: pub => { this.pub = pub; this.loading = false; },
        error: () => { this.loading = false; }
      });
    });
  }

  getTypeLabel(): string {
    return this.pub ? TYPE_LABELS[this.pub.type] : '';
  }

  getTypeLetter(): string {
    if (!this.pub) return '';
    const letters: Record<PublicationType, string> = {
      book: 'К',
      dissertation: 'Д',
      patent: 'П'
    };
    return letters[this.pub.type];
  }

  formatBibliography(): string {
    if (!this.pub) return '';
    const p = this.pub;
    const authors = p.authors.join(', ');
    if (p.type === 'patent') {
      return `Пат. ${p.patentNumber}, МПК ${p.ipc || '—'}. ${p.title} / ${authors}. — Заявл. ${p.applicationDate}; Опубл. ${p.issueDate}.`;
    }
    return `${authors}. ${p.title}. — ${p.city}: ${p.publisher}, ${p.year}. — ${p.pages || '—'} с.${p.isbn ? ' — ISBN ' + p.isbn + '.' : ''}`;
  }

  share() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert('Посилання скопійовано до буфера обміну');
    }
  }
}
