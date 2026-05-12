import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="topbar">
      <div class="container topbar-inner">
        <span class="topbar-item">тел. (044) 521-93-52</span>
        <span class="topbar-divider"></span>
        <span class="topbar-item">catalog&#64;ntb.gov.ua</span>
        <div class="spacer"></div>
        <a href="#" class="lang active">УК</a>
        <span class="topbar-divider"></span>
        <a href="#" class="lang">EN</a>
      </div>
    </div>

    <header class="header">
      <div class="container header-inner">
        <a routerLink="/" class="logo">
          <svg class="logo-mark" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="8" width="14" height="32" rx="1" fill="#d4a574"/>
            <rect x="22" y="8" width="14" height="32" rx="1" fill="#ffffff"/>
            <rect x="6" y="8" width="14" height="32" rx="1" fill="none" stroke="#152a63" stroke-width="1.5"/>
            <rect x="22" y="8" width="14" height="32" rx="1" fill="none" stroke="#152a63" stroke-width="1.5"/>
            <line x1="10" y1="14" x2="16" y2="14" stroke="#152a63" stroke-width="1"/>
            <line x1="10" y1="18" x2="16" y2="18" stroke="#152a63" stroke-width="1"/>
            <line x1="10" y1="22" x2="16" y2="22" stroke="#152a63" stroke-width="1"/>
            <line x1="26" y1="14" x2="32" y2="14" stroke="#152a63" stroke-width="1"/>
            <line x1="26" y1="18" x2="32" y2="18" stroke="#152a63" stroke-width="1"/>
            <line x1="26" y1="22" x2="32" y2="22" stroke="#152a63" stroke-width="1"/>
          </svg>
          <div class="logo-text">
            <div class="logo-title">НТБ</div>
            <div class="logo-sub">Електронний каталог</div>
          </div>
        </a>

        <nav class="nav">
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Головна</a>
          <a routerLink="/catalog" routerLinkActive="active">Каталог</a>
          <a routerLink="/about" routerLinkActive="active">Про каталог</a>
        </nav>
      </div>
    </header>
  `,
  styles: [`
    .topbar {
      background: var(--color-primary-dark);
      color: white;
      font-size: 0.82rem;
      padding: 0.45rem 0;
      letter-spacing: 0.02em;
    }
    .topbar-inner {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    .topbar-item {
      opacity: 0.95;
    }
    .topbar-divider {
      width: 1px;
      height: 14px;
      background: rgba(255,255,255,0.25);
    }
    .spacer { flex: 1; }
    .lang {
      color: white;
      opacity: 0.75;
      font-weight: 700;
      font-size: 0.8rem;
      padding: 0 0.3rem;
    }
    .lang:hover { opacity: 1; color: white; text-decoration: none; }
    .lang.active { opacity: 1; color: var(--color-accent); }

    .header {
      background: var(--color-primary);
      color: white;
      box-shadow: var(--shadow-md);
      border-bottom: 3px solid var(--color-accent-dark);
    }
    .header-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 1.5rem;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 0.85rem;
      color: white;
      text-decoration: none;
    }
    .logo:hover { color: white; text-decoration: none; }
    .logo-mark {
      width: 48px;
      height: 48px;
      flex-shrink: 0;
    }
    .logo-title {
      font-family: var(--font-serif);
      font-size: 1.6rem;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.05em;
    }
    .logo-sub {
      font-size: 0.78rem;
      opacity: 0.85;
      margin-top: 0.25rem;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .nav {
      display: flex;
      gap: 0.25rem;
    }
    .nav a {
      color: white;
      padding: 0.6rem 1.1rem;
      font-weight: 700;
      font-size: 0.88rem;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      border-radius: var(--radius);
      transition: background 0.15s;
      border-bottom: 2px solid transparent;
    }
    .nav a:hover {
      background: rgba(255,255,255,0.08);
      color: white;
      text-decoration: none;
    }
    .nav a.active {
      background: rgba(255,255,255,0.1);
      border-bottom-color: var(--color-accent);
    }
    @media (max-width: 768px) {
      .header-inner { flex-direction: column; gap: 1rem; }
      .nav { flex-wrap: wrap; justify-content: center; }
      .topbar-inner { font-size: 0.72rem; gap: 0.6rem; }
    }
  `]
})
export class HeaderComponent {}
