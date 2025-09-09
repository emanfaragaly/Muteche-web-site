import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OurServices } from '../our-services/our-services';
import { OurTeam } from '../our-team/our-team';
import { Testimonials } from '../testimonials/testimonials';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, OurServices, OurTeam, Testimonials, Contact],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  goToContact() {
    const element = document.querySelector('.contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
