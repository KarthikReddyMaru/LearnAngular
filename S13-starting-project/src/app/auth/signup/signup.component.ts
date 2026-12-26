import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
  imports: [ReactiveFormsModule]
})
export class SignupComponent implements OnInit {

  formGroup = new FormGroup({

    'email': new FormControl<string>('', {
      validators: [Validators.email, Validators.required]
    }),

    'passwords': new FormGroup({
      'password': new FormControl<string>('', {
        validators: [Validators.minLength(6), Validators.required]
      }),
      'confirmPassword': new FormControl<string>('', {
        validators: [Validators.minLength(6), Validators.required]
      })
    }),

    'firstName': new FormControl<string>(''),
    'lastName': new FormControl<string>(''),

    'address': new FormGroup({
      'street': new FormControl<string>(''),
      'number': new FormControl<string>(''),
      'postalCode': new FormControl<string>(''),
      'city': new FormControl<string>('')
    }),

    'role': new FormControl<'student' | 'teacher' | 'employee' | 'founder' | 'other'>('student'),

    'termsAndConditions': new FormControl<boolean>(false),
  });

  ngOnInit(): void {

  }

  get isEmailInvalid() {
    return this.formGroup.controls.email.touched &&
      this.formGroup.controls.email.dirty &&
      this.formGroup.controls.email.invalid;
  }

  get isPasswordInvalid() {
    const form = this.formGroup.controls.passwords.controls;
    const isPasswordValid = form.password.touched &&
      form.password.dirty &&
      form.password.invalid;
    const isConfirmPasswordValid = form.confirmPassword.touched &&
      form.confirmPassword.dirty &&
      form.confirmPassword.invalid;
    const doTheyMatch = form.password === form.confirmPassword;
    return isPasswordValid || isConfirmPasswordValid || doTheyMatch;
  }

  onSubmit() {
    console.log(this.formGroup);
  }

  onReset() {
    this.formGroup.reset();
  }

}
