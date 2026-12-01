// src/app/intro/intro.component.ts
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [],
  template: `
    <section class="intro" [class.column]="isSmallScreen">
      <div class="image-container"  [class.fullwidth]="isSmallScreen">
      <img src="assets/images/portrait.png" alt="Biruke Abraha" class="profile-image">
      <p class="description" [class.halfwidth]="isSmallScreen">Software &amp; Data Engineer | Mobile, Web &amp; Backend Systems</p>
    
      </div>
      <div class="intro-statement-container" [class.fullwidth]="isSmallScreen">
      <p>
        Hi, I'm Biruke Abraha, a software and data engineer with a background in electrical and electronics engineering and an MSc in Advanced Electronics Engineering.
        I build practical software systems across mobile, web and backend layers, using technologies such as React Native, React/Next.js, Go and PostgreSQL.
        My work has focused on operational applications that connect people, data and real-world workflows, including logistics, field operations and business systems.
      </p>
      <p>
        Earlier in my career, I worked in automotive electronics validation and testing. That experience shapes how I approach software: with attention to reliability,
        traceability, edge cases and how systems behave in real operating conditions. I also work with data analysis, dashboards and AI-assisted features where they
        help make complex operations more visible, efficient and dependable.
      </p>
      <p><i>Biruke Abraha</i></p>
      </div>
     
    </section>
    <section>
    <!-- <div class="line-center"></div> -->

    </section>
  `,
  styles: [`
    .intro {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      // background-color: #f4f4f4;
      background-color: #3A4F8B;  
      padding: 2rem;
      border-radius: 16px 16px 0 0;
      text-align: center;
      gap: 1rem;
      width: 80%;
      margin: 0 auto;
      color: #f5f5f5;
      position: relative;
      font-family: 'Roboto', sans-serif;
    }
    .intro.column {
  flex-direction: column;
  // width: 80%;
}
    .image-container{
      width: 20vw;
    }
    .image-container.fullwidth {
      width: 100%;
      display:flex;
      text-align: left;
      align-items: flex-end;
    }
    .description {
      background-color: #f5f5f5;
      border-radius: 8px;
      padding: 0.5rem;
      font-weight: 400;
      color: #3A4F8B; //3A4F8B  2C3E50
      text-align: left;
      width: 100%;
    }
    p.halfwidth {
      width: 50%;
    }
    img{
      display: block;
    }
    

    .profile-image {
      width: 200px;
      height: 200px;
      border-radius: 50%;
      object-fit: cover;
      margin-bottom: 1rem;
    }
   
    .intro-statement-container {
      text-align: left;
      width: 60%;
      margin: 0 auto;

    }
    .intro-statement-container.fullwidth {
      width: 90%;
      text-align: left;
      margin: 0 auto;
    }
    .line-center {
    width: 35%; /* Adjust the width as needed */
    margin: 0 auto; /* Center the line */
    border-bottom: 2.5px solid #1F3A93;
}

  `]
})
export class IntroComponent {
  isSmallScreen: boolean = false;

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.isSmallScreen = window.innerWidth < 650;
  }

  ngOnInit() {
    this.isSmallScreen = window.innerWidth < 650;
  }
 }