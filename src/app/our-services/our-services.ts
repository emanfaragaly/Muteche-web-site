import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-our-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './our-services.html',
  styleUrl: './our-services.css',
})
export class OurServices {
  // ----------------------------------- OUR SERVICES ---------------------------

  cards = [
    {
      img: 'assets/imgs/web-developer.jpg',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"  stroke="#181D27" fill="none" >
  <path d="M39.6641 45.375V48.125C39.6641 49.6437 38.4328 50.875 36.9141 50.875H27.0857C25.5669 50.875 24.3357 49.6437 24.3357 48.125V45.375"  stroke-width="2.75" stroke-miterlimit="10" stroke-linejoin="round"/>
  <path d="M60.125 45.375V12.625C60.125 9.86363 57.8864 7.625 55.125 7.625H8.875C6.11363 7.625 3.875 9.86363 3.875 12.625V45.375"  stroke-width="2.75" stroke-miterlimit="10" stroke-linejoin="round"/>
  <path d="M57.125 56.375H6.875C3.83737 56.375 1.375 53.9126 1.375 50.875V45.375H62.625V50.875C62.625 53.9126 60.1626 56.375 57.125 56.375Z"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M23.623 15.3503L18.9733 20.0001L23.623 24.6498"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M40.377 24.6498L45.0267 20.0001L40.377 15.3503"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M34.681 14.1018L29.3192 25.8986"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18.6106 31.8984H21.5258"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M27.4078 31.8984H45.3898"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M18.6107 38.8982H33.876"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M39.5009 38.8982H45.3899"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`,
      title: 'Web Development',
      description:
        'Building fast, scalable, and secure websites tailored to your business needs',
      link: 'Read more',
    },
    {
      img: 'assets/imgs/ui-ux.jpg',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" class="icon-special" width="64" height="64" viewBox="0 0 64 64" >
  <g clip-path="url(#clip0_11656_14242)">
    <path d="M62.6216 14.4079H50.9681C50.2088 14.4079 49.5933 13.7924 49.5933 13.0331V1.37792C49.5933 0.618618 50.2088 0.00305176 50.9681 0.00305176H62.6216C63.3809 0.00305176 63.9965 0.618618 63.9965 1.37792V13.0331C63.9965 13.7924 63.3809 14.4079 62.6216 14.4079ZM52.343 11.6582H61.2468V2.75279H52.343V11.6582Z" />
    <path d="M62.6216 0.00305176H1.37743C0.618127 0.00305176 0.00256094 0.618618 0.00256094 1.37792C0.0165596 8.70359 -0.00756309 54.2454 0.00256094 62.6221C0.00256094 63.3814 0.618127 63.9969 1.37743 63.9969H62.6216C63.3809 63.9969 63.9964 63.3814 63.9964 62.6221C64.0076 53.9759 63.9884 8.95707 63.9964 1.37792C63.9964 0.618618 63.3809 0.00305176 62.6216 0.00305176ZM61.2467 2.75279V11.6501H2.7523V2.75279H61.2467ZM2.7523 61.2472V14.4079H61.2467V61.2472H2.7523Z" />
    <path d="M24.0705 34.6172H10.7657C10.0064 34.6172 9.39087 34.0017 9.39087 33.2424V24.0472C9.39087 23.2879 10.0064 22.6724 10.7657 22.6724H24.0705C24.8298 22.6724 25.4453 23.2879 25.4453 24.0472V33.2424C25.4453 34.0017 24.8298 34.6172 24.0705 34.6172ZM12.1406 31.8675H22.6956V25.4221H12.1406V31.8675Z"/>
    <path d="M53.2331 52.9751H39.9283C39.169 52.9751 38.5535 52.3596 38.5535 51.6003V42.4051C38.5535 41.6458 39.169 41.0303 39.9283 41.0303H53.2331C53.9924 41.0303 54.6079 41.6458 54.6079 42.4051V51.6003C54.6079 52.3596 53.9924 52.9751 53.2331 52.9751ZM41.3032 50.2254H51.8582V43.78H41.3032V50.2254Z" />
    <path d="M53.2335 34.6172H31.9996C31.2403 34.6172 30.6248 34.0017 30.6248 33.2424V24.0472C30.6248 23.2879 31.2403 22.6724 31.9996 22.6724H53.2335C53.9928 22.6724 54.6083 23.2879 54.6083 24.0472V33.2424C54.6083 34.0017 53.9928 34.6172 53.2335 34.6172ZM33.3745 31.8675H51.8586V25.4221H33.3745V31.8675Z" />
    <path d="M31.9995 52.9751H10.7657C10.0064 52.9751 9.39087 52.3596 9.39087 51.6003V42.4051C9.39087 41.6458 10.0064 41.0303 10.7657 41.0303H31.9995C32.7588 41.0303 33.3743 41.6458 33.3743 42.4051V51.6003C33.3743 52.3596 32.7588 52.9751 31.9995 52.9751ZM12.1406 50.2254H30.6246V43.78H12.1406V50.2254Z" />
  </g>
  <defs>
    <clipPath id="clip0_11656_14242">
      <rect width="64" height="64" />
    </clipPath>
  </defs>
</svg>`,
      title: 'UI/UX Design',
      description:
        'Designing intuitive, user-centered interfaces that deliver seamless experiences',
      link: 'Read more',
    },
    {
      img: 'assets/imgs/software-service.jpg',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" stroke="#181D27" fill="none" >
  <g clip-path="url(#clip0_11656_14182)">
    <path d="M53.667 45.8284H30.625"  stroke-width="2.75" stroke-miterlimit="10" stroke-linejoin="round"/>
    <path d="M54.1455 17.4379C56.2443 15.3391 56.2443 11.9363 54.1455 9.83747C52.0467 7.73867 48.6439 7.73867 46.5451 9.83747C44.4463 11.9363 44.4463 15.3391 46.5451 17.4379C48.6439 19.5367 52.0467 19.5367 54.1455 17.4379Z"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18.9006 62.6238H41.4333"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M39.5248 62.6236C37.0647 62.6236 35.0703 60.6293 35.0703 58.1691V52.4106"  stroke-width="2.75" stroke-miterlimit="10" stroke-linejoin="round"/>
    <path d="M20.8098 62.6236C23.2699 62.6236 25.2643 60.6293 25.2643 58.1691V52.4106"  stroke-width="2.75" stroke-miterlimit="10" stroke-linejoin="round"/>
    <path d="M53.6667 25.8987V48.5742C53.6667 50.6932 51.949 52.4109 49.83 52.4109H10.5035C8.3845 52.4109 6.66675 50.6932 6.66675 48.5742V46.1274"  stroke-width="2.75" stroke-miterlimit="10" stroke-linejoin="round"/>
    <path d="M6.66675 22.4529V19.9906C6.66675 17.8716 8.3845 16.1538 10.5035 16.1538H39.3461"  stroke-width="2.75" stroke-miterlimit="10" stroke-linejoin="round"/>
    <path d="M30.625 26.5178H13.8464L11.7699 22.7388H1.375V45.8306H30.625V26.5178Z"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22.1482 33.1538L25.0001 36.1742L22.1482 39.1946" stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M9.85188 39.1946L7 36.1742L9.85188 33.1538"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16.6481 32.6575L15.3518 39.6906"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path fill-rule="evenodd" clip-rule="evenodd" d="M61.0071 13.6373C61.0071 12.8866 60.9286 12.1543 60.781 11.4475L62.6254 10.3826L59.3046 4.63085L57.4579 5.6971C56.3719 4.72385 55.085 3.97147 53.6673 3.50685V1.37622H47.0258V3.50697C45.608 3.97147 44.3211 4.72385 43.2351 5.69722L41.3884 4.63097L38.0676 10.3827L39.912 11.4476C39.7644 12.1545 39.6859 12.8867 39.6859 13.6375C39.6859 14.3882 39.7644 15.1205 39.912 15.8273L38.0676 16.8922L41.3884 22.6438L43.2351 21.5776C44.3211 22.5508 45.608 23.3032 47.0258 23.7677V25.8985H53.6673V23.7677C55.085 23.3032 56.3719 22.5508 57.4579 21.5776L59.3046 22.6438L62.6254 16.8921L60.781 15.8272C60.9286 15.1203 61.0071 14.3881 61.0071 13.6373Z"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M36.2917 38.6121H47.9997" stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M36.2917 33.1121H47.9997"  stroke-width="2.75" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
  <defs>
    <clipPath id="clip0_11656_14182">
      <rect width="64" height="64" fill="white"/>
    </clipPath>
  </defs>
</svg>`,
      title: 'Software Services',
      description:
        'Custom software solutions to automate workflows and boost efficiency',
      link: 'Read more',
    },
  ];

  constructor(private sanitizer: DomSanitizer) {}

  getSafeSvg(svgString: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(svgString);
  }
}
