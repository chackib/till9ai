import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactService } from '../../../core/services/contact.service';
import { TranslationService } from '../../../core/services/translation.service';
@Component({ selector: 'app-contact-cta', standalone: true, templateUrl: './contact-cta.component.html', styleUrl: './contact-cta.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class ContactCtaComponent { constructor(readonly contact: ContactService, readonly translation: TranslationService) {} }
