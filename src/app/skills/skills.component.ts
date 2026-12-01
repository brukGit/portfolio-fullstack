import { Component } from '@angular/core';
import { BackToTopComponent } from '../back-to-top/back-to-top.component';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [BackToTopComponent],
  template: `
   <section class="skills">
      <h2>Technical Skills</h2>

      <h3>Software Engineering</h3>
      <ul class="skills-info">
        <li>JavaScript</li>
        <li>TypeScript</li>
        <li>React</li>
        <li>React Native</li>
        <li>Expo</li>
        <li>Next.js</li>
        <li>Go</li>
        <li>Node.js</li>
        <li>Express.js</li>
        <li>REST APIs</li>
        <li>Full-Stack Development</li>
        <li>Mobile Application Development</li>
        <li>Offline-First Systems</li>
        <li>GPS & Background Location</li>
        <li>Role-Based Access Control</li>
        <li>QR-Based Workflows</li>
        <li>Software Testing & Debugging</li>
      </ul>

      <h3>Databases, Data & AI</h3>
      <ul class="skills-info">
        <li>PostgreSQL</li>
        <li>SQLite</li>
        <li>MySQL</li>
        <li>MongoDB</li>
        <li>Supabase</li>
        <li>SQL</li>
        <li>Python</li>
        <li>Pandas</li>
        <li>NumPy</li>
        <li>Matplotlib</li>
        <li>Scikit-learn</li>
        <li>Power BI</li>
        <li>Data Analysis & Visualization</li>
        <li>LLM Integration</li>
        <li>Gemini API</li>
        <li>Voice AI Integration</li>
      </ul>

      <h3>Engineering & Validation</h3>
      <ul class="skills-info">
        <li>Electrical & Electronics Engineering</li>
        <li>Control Systems & Automation</li>
        <li>Automotive Electronics</li>
        <li>Software & Systems Validation</li>
        <li>Diagnostics & Troubleshooting</li>
        <li>Altium Designer</li>
      </ul>

      <h3>Tools & Platforms</h3>
      <ul class="skills-info">
        <li>Git</li>
        <li>GitHub</li>
        <li>Postman</li>
        <li>Linux</li>
        <li>Jira</li>
        <li>Figma</li>
        <li>AWS Fundamentals</li>
        <li>Kafka</li>
      </ul>

      <app-back-to-top></app-back-to-top>
    </section>
  `,
  styles: [`
    .skills {
      background-color: #3A4F8B;
      padding: 2rem;
      border-radius: auto 88px;
      text-align: left;
      gap: 1rem;
      width: 80%;
      margin: 0 auto;
      color: #f5f5f5;
      position: relative;
    }
    .skills-info {
      
      list-style-type: none;
      padding: 0;
      margin-bottom: 1rem;
    }
    .skills-info li {
      display: inline;
      padding-right: 1rem;
      margin-bottom: 0.5rem;
    }
    a {
      color: #f5f5f5;
      text-decoration: none;
    }
    .cta-button {
      display: inline-block;
      
      background-color: #FF8C42;
      color: #1F3A93;
      text-decoration: none;
      
      margin-top: 20px;
      margin-left: 30vw;
      border: none;
      cursor: pointer;
      transition: background-color 0.3s ease;
      padding: 0.5rem 1rem;
      border-radius: 0.25rem;
    }
    .cta-button:hover { 
      color: #FF8C42;
      background-color: #1F3A93;
      text-decoration: none;
     
      transition: background-color 0.3s ease;
      
    }
  `]
})
export class SkillsComponent {

}
