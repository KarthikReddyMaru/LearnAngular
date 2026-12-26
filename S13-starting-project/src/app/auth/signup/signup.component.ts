import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Observable, of } from 'rxjs';

function equalControls(ctl1: string, ctl2: string) {
  return (control: AbstractControl): ValidationErrors => {
    const val1 = control.get(ctl1)?.value;
    const val2 = control.get(ctl2)?.value;
    if (val1 === val2) {
      console.log('VALUES MATCHED');
      return {};
    }
    return { valuesNotMatched: true };
  };
}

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
    }, {
      validators: [equalControls('password', 'confirmPassword')]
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
    const form = this.formGroup.controls.passwords;
    return form.dirty && form.invalid && form.touched;
  }

  onSubmit() {
    console.log(this.formGroup);
  }

  onReset() {
    this.formGroup.reset();
  }

}
