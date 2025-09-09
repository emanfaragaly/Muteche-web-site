import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Contact } from './contact';
import { FormGroup } from '@angular/forms';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contact],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  let form: FormGroup;

  beforeEach(() => {
    form = component.contactForm;
  });

  it('firstname check', () => {
    let firstName = form.get('firstName');
    expect(firstName?.valid).toBeFalse();
    expect(firstName?.errors!['required']).toBeTruthy();

    firstName?.setValue('firstName');
    expect(firstName?.valid).toBeTruthy();
    expect(firstName?.value).toEqual('firstName');
  });

  it('lastname check', () => {
    let lastName = form.get('lastName');
    expect(lastName?.valid).toBeFalse();
    expect(lastName?.errors!['required']).toBeTruthy();

    lastName?.setValue('lastName');
    expect(lastName?.valid).toBeTruthy();
    expect(lastName?.value).toEqual('lastName');
  });

  it('email check', () => {
    let email = form.get('email');
    expect(email?.valid).toBeFalse();
    expect(email?.errors?.['required']).toBeTruthy();

    email?.setValue('emailAddress');
    expect(email?.valid).toBeFalse();
    expect(email?.errors!['pattern']).toBeTruthy();

    email?.setValue('user@test.com');
    expect(email?.valid).toBeTrue();
    expect(email?.errors).toBeNull();
  });

  it('message check', () => {
    let message = form.get('message');
    expect(message?.valid).toBeFalse();
    expect(message?.errors!['required']).toBeTruthy();
  });

  it('check-box check', () => {
    let check = form.get('check');
    expect(check?.valid).toBeFalse();
    expect(check?.errors!['required']).toBeTruthy();
  });

  it('check form valid  when all fields are filled correctly', () => {
    form.get('firstName')?.setValue('');
    form.get('lastName')?.setValue('');
    form.get('email')?.setValue('');
    form.get('message')?.setValue('');
    form.get('check')?.setValue(false);

    expect(form.valid).toBeFalse();
  });
});
