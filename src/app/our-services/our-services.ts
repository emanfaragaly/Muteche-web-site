import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-our-services',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './our-services.html',
  styleUrl: './our-services.css'
})
export class OurServices {
  // ----------------------------------- OUR SERVICES ---------------------------
  cards = [
    {
      img: 'assets/imgs/web-developer.svg',
      icon: 'assets/imgs/web.svg',
      title: 'Web Development',
      description:
        'Building fast, scalable, and secure websites tailored to your business needs',
      link: 'Read more',
    },
    {
      img: 'assets/imgs/ui-ux.svg',
      icon: 'assets/imgs/ui.svg',
      title: 'UI/UX Design',
      description:
        'Designing intuitive, user-centered interfaces that deliver seamless experiences',
      link: 'Read more',
    },
    {
      img: 'assets/imgs/software-service.svg',
      icon: 'assets/imgs/web.svg',
      title: 'Software Services',
      description:
        'Custom software solutions to automate workflows and boost efficiency',
      link: 'Read more',
    },
  ];

}
