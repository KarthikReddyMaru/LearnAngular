import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { debounceTime, Observable, of } from 'rxjs';


function shouldContainQuestionMark(control: AbstractControl<string>) {
  if (control.value.includes('?')) return null;
  return { doesNotContainQuestionMark: true };
}

function asyncCustomEmailValidation(control: AbstractControl<string>): Observable<ValidationErrors> {
  if (control.value === 'test@test.com')
    return of({ 'validEmail': false })
  return of({});
}
@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [ReactiveFormsModule]
})
export class LoginComponent implements OnInit {

  formGroup = new FormGroup({
    'email': new FormControl<string>('', {
      validators: [Validators.email, Validators.required],
      asyncValidators: [asyncCustomEmailValidation]
    }),
    'password': new FormControl<string>('', {
      validators: [Validators.minLength(6), Validators.required, shouldContainQuestionMark]
    })
  });

  constructor() { }

  ngOnInit(): void {
    const savedEmail = window.localStorage.getItem('email');
    if (savedEmail) {
      this.formGroup.patchValue({
        'email': savedEmail
      });
    }

    this.formGroup.valueChanges
      .pipe(debounceTime(500))
      .subscribe(control => {
        const email = control.email;
        if (email)
          window.localStorage.setItem('email', email);
      })
  }

  get isEmailInvalid() {
    return this.formGroup.controls.email.touched &&
      this.formGroup.controls.email.dirty &&
      this.formGroup.controls.email.invalid;
  }

  get isPasswordInvalid() {
    return this.formGroup.controls.password.touched &&
      this.formGroup.controls.password.dirty &&
      this.formGroup.controls.password.invalid;
  }

  onSubmit() {
    console.log(this.formGroup.value.email);
  }
}
