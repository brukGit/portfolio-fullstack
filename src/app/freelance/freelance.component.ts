// src/app/freelance/freelance.component.ts
import { Component } from '@angular/core';
import { BackToTopComponent } from '../back-to-top/back-to-top.component';

@Component({
  selector: 'app-freelance',
  standalone: true,
  imports: [BackToTopComponent],
  template: `
    <section class="freelance">
      <h2>Brosfe — Software &amp; Operational Systems</h2>
      <p>
        Brosfe is my independent software development practice, focused on building practical digital
        systems for businesses. I work across mobile and web applications, backend services, data
        management and system integrations, turning operational needs into reliable software that
        supports day-to-day work.
      </p>
      <p>
        Projects include business applications, field and logistics workflows, inventory and information
        systems, and AI-enabled features where they provide clear value. Solutions are shaped around
        each client's processes rather than a one-size-fits-all template.
      </p>
      <p>You can explore selected projects and more about Brosfe on the website.</p>
      <p class="sub-note">Selected technologies - React Native | React | Next.js | TypeScript | Go | Node.js | PostgreSQL | SQLite | Supabase</p>
      <a href="https://www.brosfe.com" target="_blank" class="cta-button">Visit brosfe.com</a>
      <app-back-to-top></app-back-to-top>
    </section>
  `,
  styles: [`
    .freelance {
      width: 80vw;
      margin:4rem auto;
      text-align: left;
      background-color: #3A4F8B;
      padding: 2rem;
      text-align: left;
      gap: 1rem;
      width: 80%;
      margin: 0 auto;
      color: #f5f5f5;
      position: relative;
      align-items: center;
    }
    
    .sub-note {
      font-weight: bold;
    }
    
  `]
})
export class FreelanceComponent {}
