import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslationService } from '../../../core/services/translation.service';

@Component({ selector: 'app-workflow-demo', standalone: true, templateUrl: './workflow-demo.component.html', styleUrl: './workflow-demo.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class WorkflowDemoComponent { constructor(readonly translation: TranslationService) {} }
