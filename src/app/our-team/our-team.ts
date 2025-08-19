import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-our-team',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './our-team.html',
  styleUrl: './our-team.css'
})
export class OurTeam {
  // ----------------------------- OUR TEAM -----------------------------
  team = [
    {
      img: 'assets/imgs/salahlddin-elkazak.svg',
      memberName: 'Salahlddin Elkazak',
      position: 'PROJECT LEAD',
    },
    {
      img: 'assets/imgs/ali-almohtassib.svg',
      memberName: 'Ali Almohtassib',
      position: 'UI UX LEAD',
    },
    {
      img: 'assets/imgs/israa-ayman.svg',
      memberName: 'Israa Ayman',
      position: 'UI UX DESIGNER',
    },
    {
      img: 'assets/imgs/iman-ayman.svg',
      memberName: 'Iman Ayman',
      position: 'FULL STACK DEVELOPER',
    },
  ];
}
