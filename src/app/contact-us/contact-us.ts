import { Component } from '@angular/core';
import { Contact } from "../contact/contact";

@Component({
  selector: 'app-contact-us',
  standalone:true,
  imports: [Contact],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css'
})
export class ContactUs {

}
