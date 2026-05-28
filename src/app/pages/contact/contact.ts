import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: [],
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    details: '',
  };

  isSubmitted = signal(false);

  onSubmit() {
    // Simple verification & simulation of submission
    if (this.formData.name && this.formData.email && this.formData.details) {
      this.isSubmitted.set(true);
      setTimeout(() => {
        this.isSubmitted.set(false);
        this.formData = { name: '', email: '', details: '' };
      }, 5000);
    }
  }
}
