import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ServiceCatalogService } from '../../../core/services/service-catalog.service';
import { ServiceCardComponent } from '../../../shared/components/service-card/service-card.component';
import { TranslationService } from '../../../core/services/translation.service';

@Component({ selector: 'app-services-section', standalone: true, imports: [ServiceCardComponent], templateUrl: './services-section.component.html', styleUrl: './services-section.component.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class ServicesSectionComponent { constructor(readonly catalog: ServiceCatalogService, readonly translation: TranslationService) {} }
