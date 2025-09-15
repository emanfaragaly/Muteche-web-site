import { Component } from '@angular/core';
import { ChooseUs } from "../choose-us/choose-us";

@Component({
  selector: 'app-about-us',
  standalone:true,
  imports: [ChooseUs],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css'
})
export class AboutUs {

}
