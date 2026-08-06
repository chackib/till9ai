import { Injectable, signal } from '@angular/core';
import { Service } from '../models/service.model';

@Injectable({ providedIn: 'root' })
export class ServiceCatalogService {
  private readonly catalog = signal<readonly Service[]>([
    {
      id: 'automation', number: '01', icon: '⌘', titleKey: 'serviceCatalog.automation.title', featured: true,
      descriptionKey: 'serviceCatalog.automation.description',
      bulletKeys: ['serviceCatalog.automation.bullets.dataEntry', 'serviceCatalog.automation.bullets.gmailSheets', 'serviceCatalog.automation.bullets.reports']
    },
    {
      id: 'chatbots', number: '02', icon: '✦', titleKey: 'serviceCatalog.chatbots.title',
      descriptionKey: 'serviceCatalog.chatbots.description',
      bulletKeys: ['serviceCatalog.chatbots.bullets.support', 'serviceCatalog.chatbots.bullets.leads', 'serviceCatalog.chatbots.bullets.integration']
    },
    {
      id: 'support', number: '03', icon: '↗', titleKey: 'serviceCatalog.support.title',
      descriptionKey: 'serviceCatalog.support.description',
      bulletKeys: ['serviceCatalog.support.bullets.classify', 'serviceCatalog.support.bullets.tickets', 'serviceCatalog.support.bullets.alerts']
    }
  ]);

  readonly services = this.catalog.asReadonly();
}
