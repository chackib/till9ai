import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslationService } from '../../../core/services/translation.service';

@Component({
  selector: 'app-capabilities-section',
  standalone: true,
  templateUrl: './capabilities-section.component.html',
  styleUrl: './capabilities-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CapabilitiesSectionComponent {
  readonly capabilityKeys = [
    'capabilities.whatsapp',
    'capabilities.telegram',
    'capabilities.appointments',
    'capabilities.customers',
    'capabilities.social',
    'capabilities.emails',
    'capabilities.billing'
  ] as const;

  constructor(readonly translation: TranslationService) {}
}
