import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrandMarkComponent } from '../../shared/components/brand-mark/brand-mark.component';
import { TranslationService } from '../../core/services/translation.service';

@Component({ selector: 'app-footer', standalone: true, imports: [BrandMarkComponent], templateUrl: './footer.component.html', styleUrl: './footer.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class FooterComponent {
  readonly year = new Date().getFullYear();
  constructor(readonly translation: TranslationService) {}
}
