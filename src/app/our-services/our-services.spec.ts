import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurServices } from './our-services';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('OurServices', () => {
  let component: OurServices;
  let fixture: ComponentFixture<OurServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurServices],
    }).compileComponents();

    fixture = TestBed.createComponent(OurServices);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ---------------------------- OUR SERVICES ------------------------

  it('cards array unit test', () => {
    const element: DebugElement[] = fixture.debugElement.queryAll(
      By.css('.cards')
    );
    expect(element.length).toEqual(component.cards.length);

    element.forEach((obj: DebugElement, index: number) => {
      const img = obj.query(By.css('.first-img-service'))
        .nativeElement as HTMLImageElement;
      const imgSrc = img.getAttribute('src');

      const iconHtml = obj.query(By.css('.icon-service'))
        .nativeElement as HTMLElement;
      const iconSvg = iconHtml.querySelector("svg");
      expect(iconSvg).toBeTruthy();


      const content = obj
        .query(By.css('.content-service'))
        .nativeElement.textContent.trim();
      const expected = `${component.cards[index].title}${component.cards[index].description}${component.cards[index].link}`;

      expect(imgSrc).toEqual(component.cards[index].img);
      expect(iconSvg!.tagName.toLowerCase()).toBe('svg');
      expect(content).toEqual(expected);
    });
  });
});
