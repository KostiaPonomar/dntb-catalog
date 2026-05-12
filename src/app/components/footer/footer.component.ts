import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container footer-inner">
        <div class="col">
          <h4>Електронний каталог НТБ</h4>
          <p>Інформаційно-пошукова система науково-технічної літератури, дисертацій та патентів.</p>
        </div>
        <div class="col">
          <h4>Контакти</h4>
          <p class="contact-line"><span class="label">Адреса:</span> вул. Антоновича, 180, Київ</p>
          <p class="contact-line"><span class="label">Телефон:</span> (044) 521-93-52</p>
          <p class="contact-line"><span class="label">E-mail:</span> catalog&#64;ntb.gov.ua</p>
        </div>
        <div class="col">
          <h4>Корисні посилання</h4>
          <p><a href="#">Web of Science</a></p>
          <p><a href="#">Scopus</a></p>
          <p><a href="#">ORCID Україна</a></p>
          <p><a href="#">Open Access Resources</a></p>
        </div>
      </div>
      <div class="copyright">
        <div class="container">
          © 2026 Електронний каталог науково-технічної бібліотеки. Усі права захищені.
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--color-primary-dark);
      color: white;
      margin-top: 4rem;
    }
    .footer-inner {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      padding: 2.5rem 1.5rem 2rem;
    }
    .col h4 {
      color: var(--color-accent);
      font-size: 0.95rem;
      margin-bottom: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .col p {
      margin: 0.35rem 0;
      font-size: 0.9rem;
      opacity: 0.9;
    }
    .contact-line .label {
      display: inline-block;
      min-width: 75px;
      opacity: 0.65;
      font-size: 0.82rem;
    }
    .col a {
      color: white;
      opacity: 0.9;
    }
    .col a:hover { color: var(--color-accent); }
    .copyright {
      border-top: 1px solid rgba(255,255,255,0.15);
      padding: 1rem 0;
      text-align: center;
      font-size: 0.85rem;
      opacity: 0.7;
    }
    @media (max-width: 768px) {
      .footer-inner { grid-template-columns: 1fr; }
    }
  `]
})
export class FooterComponent {}
