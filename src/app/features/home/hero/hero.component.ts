import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ContactService } from '../../../core/services/contact.service';
import { WorkflowDemoComponent } from '../workflow-demo/workflow-demo.component';
import { TranslationService } from '../../../core/services/translation.service';

@Component({ selector: 'app-hero', standalone: true, imports: [WorkflowDemoComponent], templateUrl: './hero.component.html', styleUrl: './hero.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class HeroComponent { constructor(readonly contact: ContactService, readonly translation: TranslationService) {} }
