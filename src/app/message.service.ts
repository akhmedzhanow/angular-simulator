import { Injectable, signal } from '@angular/core';
import { MessageType } from '../enums/MessageType';
import { type IMessage } from './message.interface';

@Injectable({ providedIn: 'root' })
export class MessageService {
  private readonly messageState = signal<IMessage[]>([]);
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private nextId = 1;

  public readonly messages = this.messageState.asReadonly();

  public addMessage(text: string, type: MessageType): void {
    const id = this.nextId++;
    this.messageState.update((messages) => [{ id, text, type }, ...messages]);
    const timer = setTimeout(() => this.closeMessage(id), 5000);
    this.timers.set(id, timer);
  }

  public closeMessage(id: number): void {
    this.messageState.update((messages) => messages.filter((message) => message.id !== id));
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }
}
