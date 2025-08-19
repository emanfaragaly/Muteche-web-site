import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OurTeam } from './our-team';
import { DebugElement } from '@angular/core';
import { By } from '@angular/platform-browser';

describe('OurTeam', () => {
  let component: OurTeam;
  let fixture: ComponentFixture<OurTeam>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OurTeam]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OurTeam);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // ------------------------ OUR TEAM ---------------------------
  it('team array unit test', () => {
    const element: DebugElement[] = fixture.debugElement.queryAll(
      By.css('.member')
    );
    expect(element.length).toEqual(component.team.length);

    element.forEach((obj: DebugElement, index: number) => {
      const img = obj.query(By.css('.img-member'))
        .nativeElement as HTMLImageElement;

      const imgSrc = img.getAttribute('src');

      const content = obj
        .query(By.css('.member-details'))
        .nativeElement.textContent.trim();
      const expected = `${component.team[index].memberName}${component.team[index].position}`;

      expect(imgSrc).toEqual(component.team[index].img);
      expect(content).toEqual(expected);
    });
  });
});
