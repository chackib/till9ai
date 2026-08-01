import { Injectable } from '@angular/core';
import { ContactRequest } from '../models/contact-request.model';
import { TranslationService } from './translation.service';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly whatsappNumber = '212665223917';
  readonly emailAddress = 'schackib@gmail.com';
  constructor(private readonly translation: TranslationService) {}

  startConsultation(): void {
    const request: ContactRequest = {
      message: this.translation.translate('contact.whatsappMessage'),
      source: 'website',
      createdAt: new Date()
    };
    window.open(`https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(request.message)}`, '_blank', 'noopener,noreferrer');
  }

  startEmail(): void {
    const subject = this.translation.translate('contact.emailSubject');
    const body = this.translation.translate('contact.emailBody');
    window.location.href = `mailto:${this.emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
