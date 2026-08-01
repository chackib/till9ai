import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Service } from '../../../core/models/service.model';
import { TranslationService } from '../../../core/services/translation.service';

@Component({
  selector: 'app-service-card', standalone: true,
  templateUrl: './service-card.component.html', styleUrl: './service-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServiceCardComponent {
  readonly service = input.required<Service>();
  constructor(readonly translation: TranslationService) {}
}
