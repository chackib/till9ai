import { Injectable } from '@angular/core';
import { ContactRequest } from '../models/contact-request.model';
import { TranslationService } from './translation.service';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly whatsappNumber = '212665223917';
  constructor(private readonly translation: TranslationService) {}

  startConsultation(): void {
    const request: ContactRequest = {
      message: this.translation.translate('contact.whatsappMessage'),
      source: 'website',
      createdAt: new Date()
    };
    window.open(`https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(request.message)}`, '_blank', 'noopener,noreferrer');
  }
}
