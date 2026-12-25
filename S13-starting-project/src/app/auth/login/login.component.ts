import { afterNextRender, Component, DestroyRef, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [FormsModule]
})
export class LoginComponent {

  @ViewChild("form") form!: NgForm;
  private destroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      console.log('Inside next render');
      const cachedEmail = window.localStorage.getItem('email');
      if (cachedEmail)
        setTimeout(() => this.form.controls['email']?.setValue(cachedEmail), 1);
      const subscription = this.form.valueChanges?.pipe(debounceTime(500)).subscribe(({ email }) => {
        console.log("Email: ", email);
        if (email)
          window.localStorage.setItem('email', email);
      });
      this.destroyRef.onDestroy(() => subscription?.unsubscribe());
    });
  }

  onSubmit(formData: NgForm) {
    console.log(formData);
  }
}
