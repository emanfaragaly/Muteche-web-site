import { Component } from '@angular/core';

@Component({
  selector: 'app-coming-soon',
  standalone: true,
  imports: [],
  templateUrl: './coming-soon.html',
  styleUrl: './coming-soon.css',
})
export class ComingSoon {
  gear() {
    window.onload = () => {
      fetch('/assets/imgs/gear.svg')
        .then((res) => res.text())
        .then((svgText) => {
          const container = document.querySelector('.gear-box') as HTMLElement;
          container.innerHTML = svgText;

          const svg = container.querySelector('svg') as SVGSVGElement;

          const g1 = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'g'
          );
          g1.setAttribute('id', 'gear1');

          const g2 = document.createElementNS(
            'http://www.w3.org/2000/svg',
            'g'
          );
          g2.setAttribute('id', 'gear2');

          const paths = Array.from(svg.querySelectorAll('path'));

          const firstGear = paths.slice(0, 11);
          const secondGear = paths.slice(10, paths.length);

          firstGear.forEach((path) => g1.appendChild(path));
          secondGear.forEach((path) => g2.appendChild(path));

          svg.appendChild(g1);
          svg.appendChild(g2);

          let angle1 = 0;
          let angle2 = 0;

          function animate(): void {
           angle1 += 1;
            angle2 -= 1;

            g1.setAttribute('transform', `rotate(${angle1})`);
            g2.setAttribute('transform', `rotate(${angle2})`);

            g1.style.cssText=" transform-box: fill-box; transform-origin: center;";
            g2.style.cssText="transform-box: fill-box; transform-origin: center;";
            requestAnimationFrame(animate);
          }

          animate();
        });
    };
  }
}
