import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


function shouldContainQuestionMark(control: AbstractControl<string>) {
  if (control.value.includes('?')) return null;
  return { doesNotContainQuestionMark: true };
}

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [ReactiveFormsModule]
})
export class LoginComponent {

  formGroup = new FormGroup({
    'email': new FormControl<string>('', {
      validators: [Validators.email, Validators.required]
    }),
    'password': new FormControl<string>('', {
      validators: [Validators.minLength(6), Validators.required, shouldContainQuestionMark]
    })
  });

  constructor() { }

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
