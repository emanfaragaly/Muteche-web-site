import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChooseUs } from './choose-us';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('ChooseUs', () => {
  let component: ChooseUs;
  let fixture: ComponentFixture<ChooseUs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChooseUs],
    }).compileComponents();

    fixture = TestBed.createComponent(ChooseUs);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('Why Us test', () => {
    const element: DebugElement[] = fixture.debugElement.queryAll(
      By.css('.items')
    );
    expect(element.length).toEqual(component.whyUs.length);

    element.forEach((obj: DebugElement, index: number) => {
       const content = obj
        .query(By.css('.second-item-choose'));

      const number=content.query(By.css(".number")).nativeElement.textContent;
      const numberWhyUs=component.whyUs[index].number;
      expect(number).toEqual(numberWhyUs);

       const title=content.query(By.css(".second-title")).nativeElement.textContent;
      const titleWhyUs=component.whyUs[index].heading;
      expect(title).toEqual(titleWhyUs);

       const desc=content.query(By.css(".second-desc")).nativeElement.textContent;
      const descWhyUs=component.whyUs[index].description;
      expect(desc).toEqual(descWhyUs);
    });
  });
});
