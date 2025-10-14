import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.css',
})
export class Testimonials {
  // ------------------------ TESTIMONIALS ------------------------

  dataArray = [
    {
      img: '',
      icon: '',
      description:
        ' ',
      clientName: '',
      details: '',
      rating: 0,
    },
    {
      img: '',
      icon: '',
      description:
        '',
      clientName: '',
      details: '',
      rating: 0,
    },
  ];

  startIndex: number = 0;
  columns: number = 2;


  currentSlide() {
    const lastIndex: number = this.startIndex + this.columns;
    return this.dataArray.slice(this.startIndex, lastIndex);
  }

  nextButton() {
    this.startIndex = (this.startIndex + this.columns) % this.dataArray.length;
  }

  prevButton() {
    this.startIndex =
      (this.startIndex - this.columns + this.dataArray.length) %
      this.dataArray.length;
  }

  getStarsArray(stars: number, maxStars: number = 5) {
    return Array(maxStars)
      .fill(0)
      .map((_, index) => (index < stars ? 1 : 0));
  }

  ngOnInit() {
    this.updateCols();
  }

  @HostListener('window:resize')
  onreSize() {
    this.updateCols();
  }

  updateCols() {
    this.columns = window.innerWidth < 768 ? 1 : 2;
  }


}
