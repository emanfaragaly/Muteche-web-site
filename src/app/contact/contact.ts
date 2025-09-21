import {  CommonModule, NgIf } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, Input } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { environment } from '../../environments/environment';


@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, HttpClientModule,NgIf,CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
   @Input() theme: 'home' | 'contact' = 'home';
    contactForm = new FormGroup({
    firstName: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-Z]+$/),
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[a-zA-Z]+$/),
    ]),
    email: new FormControl('', [Validators.required, Validators.email]),
    message: new FormControl('', Validators.required),
    check: new FormControl(false, Validators.requiredTrue),
  });

  errorMessages: Record<string, Record<string, string>> = {
    firstName: {
      required: '*First name is required.',
      pattern: '*First name not valid.',
    },
    lastName: {
      required: '*Last name is required.',
      pattern: '*Last name not valid.',
    },
    email: {
      required: '*Email is required.',
      email: '*Email format is invalid.',
    },
    message: {
      required: '*Message is required.',
    },
    check: {
      required: '*Check is required.',
    }
  };


  getErrorMessage(controlName: string): string | null {
    const control = this.contactForm.get(controlName);

    if (control && control.errors) {
      const errors = control.errors;
      const fieldMessages = this.errorMessages[controlName];

      for (let errorName in errors) {
        if (fieldMessages[errorName]) {
          return fieldMessages[errorName];
        }
      }
    }
    return null;
  }

  resetForm() {
    this.contactForm.reset();
  }

  constructor(private http: HttpClient) {}

  onSubmit() {
    this.http
      .post<any>(`${environment.baseUrl}contact.php`, this.contactForm.value)
      .subscribe({
        next: (res) => {
          if (res.success) {
            alert('SUCCESS SEND');
            this.resetForm();
          } else {
            alert('FAILD SEND');
          }
        },
        error: (err) => alert('Something went wrong. Please try again later.'),
      });
  }
}
