import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { BrandMarkComponent } from '../../shared/components/brand-mark/brand-mark.component';
import { ContactService } from '../../core/services/contact.service';
import { TranslationService } from '../../core/services/translation.service';
import { LanguageCode } from '../../core/models/language.model';

@Component({
  selector: 'app-header', standalone: true, imports: [BrandMarkComponent],
  templateUrl: './header.component.html', styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeaderComponent {
  readonly menuOpen = signal(false);
  constructor(readonly contact: ContactService, readonly translation: TranslationService) {}
  toggleMenu(): void { this.menuOpen.update(value => !value); }
  closeMenu(): void { this.menuOpen.set(false); }
  changeLanguage(event: Event): void {
    const language = (event.target as HTMLSelectElement).value as LanguageCode;
    void this.translation.setLanguage(language);
  }
}
