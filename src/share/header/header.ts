import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone:true,
  imports: [ RouterModule, RouterLinkActive,RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

}
