import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-choose-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './choose-us.html',
  styleUrl: './choose-us.css',
})
export class ChooseUs {
  whyUs = [
    {
      heading: 'Excellence',
      description: 'We believe mastery in work is an act of worship.',
    },
    {
      heading: 'Transparency',
      description: 'Honest, clear, and fair dealings with clients.',
    },
    {
      heading: 'Continuous Growth',
      description: 'Constantly investing in our team’s skills.',
    },
    {
      heading: 'Team Spirit',
      description: 'Fostering a positive culture with work, learning, and fun.',
    },
    {
      heading: 'Balance ',
      description:
        'Supporting women with safe, respectful, and flexible workplaces.',
    },
  ].map((item, index) => ({...item, number: `0${index + 1}`,}));
}
