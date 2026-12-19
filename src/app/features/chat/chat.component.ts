import { HttpClient } from '@angular/common/http';
import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject, Injector, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { TranslationService } from '../../core/services/translation.service';

@Component({
  selector: 'app-chat',
  imports: [FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChatComponent {
  private readonly http = inject(HttpClient);
  readonly translation = inject(TranslationService);
  readonly messages = signal<{ text: string; mine: boolean }[]>([]);
  readonly pending = signal(false);
  readonly failed = signal(false);
  open = false;
  draft = '';
  private readonly conversationId = this.getOrCreateConversationId();

  private readonly injector = inject(Injector);
  private readonly history = viewChild.required<ElementRef<HTMLElement>>('history');

  focus(element: HTMLElement) {
    afterNextRender(() => element.focus(), { injector: this.injector });
  }

  private scrollToLatest() {
    afterNextRender(() => {
      const log = this.history().nativeElement;
      log.scrollTop = log.scrollHeight;
    }, { injector: this.injector });
  }

  async send() {
    const message = this.draft.trim();
    if (!message || this.pending()) return;

    this.pending.set(true);
    this.failed.set(false);
    this.draft = '';
    this.messages.update(items => [...items, { text: message, mine: true }]);
    this.scrollToLatest();
    try {
      const { reply } = await firstValueFrom(
        this.http.post<{ reply: string }>(
          '/api/task-agent/chat',
          { message, conversationId: this.conversationId },
          { timeout: 60000 }
        )
      );
      if (typeof reply !== 'string' || !reply.trim()) throw new Error('Empty reply');
      this.messages.update(items => [...items, { text: reply, mine: false }]);
    } catch {
      this.messages.update(items => items.slice(0, -1));
      this.draft = message;
      this.failed.set(true);
    } finally {
      this.pending.set(false);
      this.scrollToLatest();
    }
  }

  private getOrCreateConversationId(): string {
    const storageKey = 'till9-chat-conversation-id';
    const existing = sessionStorage.getItem(storageKey);
    if (existing) return existing;

    const conversationId = crypto.randomUUID();
    sessionStorage.setItem(storageKey, conversationId);
    return conversationId;
  }
}
