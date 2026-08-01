import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslationService } from '../../../core/services/translation.service';
@Component({ selector: 'app-process-section', standalone: true, templateUrl: './process-section.component.html', styleUrl: './process-section.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class ProcessSectionComponent { constructor(readonly translation: TranslationService) {} }
