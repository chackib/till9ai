import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ChatComponent } from '../../chat/chat.component';
import { ContactCtaComponent } from '../../contact/contact-cta/contact-cta.component';
import { FooterComponent } from '../../../layout/footer/footer.component';
import { HeaderComponent } from '../../../layout/header/header.component';
import { CapabilitiesSectionComponent } from '../capabilities-section/capabilities-section.component';
import { HeroComponent } from '../hero/hero.component';
import { ProcessSectionComponent } from '../process-section/process-section.component';
import { StatsSectionComponent } from '../stats-section/stats-section.component';
import { ServicesSectionComponent } from '../../services/services-section/services-section.component';

@Component({
  selector: 'app-home-page',
  imports: [
    HeaderComponent,
    HeroComponent,
    ServicesSectionComponent,
    CapabilitiesSectionComponent,
    ProcessSectionComponent,
    StatsSectionComponent,
    ContactCtaComponent,
    FooterComponent,
    ChatComponent
  ],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomePageComponent {}
