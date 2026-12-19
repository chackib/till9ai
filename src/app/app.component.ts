import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from './layout/header/header.component';
import { HeroComponent } from './features/home/hero/hero.component';
import { ServicesSectionComponent } from './features/services/services-section/services-section.component';
import { CapabilitiesSectionComponent } from './features/home/capabilities-section/capabilities-section.component';
import { ProcessSectionComponent } from './features/home/process-section/process-section.component';
import { StatsSectionComponent } from './features/home/stats-section/stats-section.component';
import { ContactCtaComponent } from './features/contact/contact-cta/contact-cta.component';
import { FooterComponent } from './layout/footer/footer.component';

import { ChatComponent } from './features/chat/chat.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, HeroComponent, ServicesSectionComponent, CapabilitiesSectionComponent, ProcessSectionComponent, StatsSectionComponent, ContactCtaComponent, FooterComponent, ChatComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {}
