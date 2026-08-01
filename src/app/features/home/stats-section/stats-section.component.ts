import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslationService } from '../../../core/services/translation.service';
@Component({ selector: 'app-stats-section', standalone: true, templateUrl: './stats-section.component.html', styleUrl: './stats-section.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class StatsSectionComponent { constructor(readonly translation: TranslationService) {} }
