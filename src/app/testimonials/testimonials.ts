import { Component } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  // ------------------------ TESTIMONIALS ------------------------
  dataArray = [
    {
      img: 'assets/imgs/client.svg',
      icon: 'assets/imgs/quot.svg',
      description:
        'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
      clientNmame: 'Yasser Labib',
      details: 'CEO at Zeena StorZ',
      stars: 'assets/imgs/star.svg',
    },
    {
      img: 'assets/imgs/client.svg',
      icon: 'assets/imgs/quot.svg',
      description:
        'Lorem Ipsum is simply dummy text of the printing and typesetting industry. ',
      clientNmame: 'Yasser Labib',
      details: 'CEO at Zeena StorZ',
      stars: 'assets/imgs/star.svg',
    },
  ];

  //
}
