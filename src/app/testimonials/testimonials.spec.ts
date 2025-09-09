import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';
import { Testimonials } from './testimonials';

describe('Testimonials', () => {
  let component: Testimonials;
  let fixture: ComponentFixture<Testimonials>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Testimonials],
    }).compileComponents();

    fixture = TestBed.createComponent(Testimonials);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('slider empty check', () => {
    const emptyDataArray: any[] = [];
    const sliderData = function (arr: any[]) {
      return arr.length ? arr : [];
    };
    expect(() => {
      sliderData(emptyDataArray);
    }).not.toThrowError();
  });

  it('slider ckeck', () => {
    const element: DebugElement[] = fixture.debugElement.queryAll(
      By.css('.slide')
    );
    expect(element.length).toEqual(component.currentSlide().length);

    element.forEach((obj: DebugElement, index: number) => {
      const img = obj.query(By.css('.first-img'))
        .nativeElement as HTMLImageElement;
      const imgSrc = img.getAttribute('src');
      // -----------------------------------------------------------------------
      const icon = obj.query(By.css('.second-img'))
        .nativeElement as HTMLImageElement;
      const iconSrc = icon.getAttribute('src');
      // ------------------------------------------------------------------------
      const desc = obj.query(By.css('.desc')).nativeElement.textContent;
      const des = `${component.currentSlide()[index].description}`;
      // ------------------------------------------------------------------------
      const content = obj.query(By.css('.client-details')).nativeElement
        .textContent;
      const expected = `${component.currentSlide()[index].clientName}${
        component.currentSlide()[index].details
      }`;
      // ----------------------------------------------------------------------------
      const rating = component.currentSlide()[index].rating;
      const starEls = obj
        .queryAll(By.css('.stars svg'))
        .map((el) => el.nativeElement);

      const filledStars = starEls.filter(
        (el: SVGElement) => el.getAttribute('fill') === '#0BA5EC'
      ).length;
      // ---------------------------------------------------------------------------------

      expect(filledStars).toEqual(rating);
      expect(imgSrc).toEqual(component.currentSlide()[index].img);
      expect(iconSrc).toEqual(component.currentSlide()[index].icon);
      expect(desc).toEqual(des);
      expect(content).toEqual(expected);
    });
  });

  it('Next button check', () => {
    const btnNext = fixture.debugElement.query(By.css('.next'));
    expect(btnNext).toBeTruthy();
    const nextIndex = component.startIndex;
    btnNext.triggerEventHandler('click', {});
    fixture.detectChanges();
    const expectedIndex =
      (nextIndex + component.columns) % component.dataArray.length;
    expect(component.startIndex).toEqual(expectedIndex);
  });

  it('previous button check', () => {
    const btnPrevious = fixture.debugElement.query(By.css('.previous'));
    const previousIndex = component.startIndex;
    btnPrevious.triggerEventHandler('click', {});
    fixture.detectChanges();
    const expectedIndex =
      (previousIndex - component.columns + component.dataArray.length) %
      component.dataArray.length;
    expect(component.startIndex).toEqual(expectedIndex);
  });
});
