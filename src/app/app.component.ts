import { Component, inject, type OnDestroy } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TravelSectionsComponent } from './travel-sections.component';
import { Color } from '../enums/Color';
import { MessageType } from '../enums/MessageType';
import { MessageService } from './message.service';
import { LocalStorageService } from './local-storage.service';
import { Collection } from './collection';
import { users, type IUser } from './training';

@Component({
  selector: 'app-root',
  imports: [FormsModule, NgTemplateOutlet, TravelSectionsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
  public readonly messageService = inject(MessageService);
  private readonly storage = inject(LocalStorageService);
  public readonly messageType = MessageType;
  public readonly companyName = 'РУМТИБЕТ';
  public isLoading = true;
  public currentDateTime = new Date().toLocaleString('ru-RU');
  public clickCount = 0;
  public showClock = true;
  public tourLocation = '';
  public tourDate = '';
  public tourParticipants = '';
  public liveText = '';
  public readonly userCollection = new Collection<IUser>(users);
  public readonly colorCollection = new Collection<Color>(Object.values(Color));
  public readonly benefits = [
    {
      title: 'Опытный гид',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/sections/experienced-guide-icon.svg',
    },
    {
      title: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/sections/safe-hiking-icon.svg',
    },
    {
      title: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/sections/affordable-prices-icon.svg',
    },
  ];
  private readonly timerId: ReturnType<typeof setInterval>;
  private readonly loadingTimerId: ReturnType<typeof setTimeout>;

  constructor() {
    this.saveLastVisit();
    this.saveVisitCount();
    this.timerId = setInterval(() => {
      this.currentDateTime = new Date().toLocaleString('ru-RU');
    }, 1000);
    this.loadingTimerId = setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  public ngOnDestroy(): void {
    clearInterval(this.timerId);
    clearTimeout(this.loadingTimerId);
  }

  public isPrimaryColor(color: Color): boolean {
    return color === Color.Red || color === Color.Green || color === Color.Blue;
  }

  public incrementCount(): void {
    this.clickCount += 1;
  }

  public decrementCount(): void {
    if (this.clickCount > 0) {
      this.clickCount -= 1;
    }
  }

  public showMessage(text: string, type: MessageType): void {
    this.messageService.addMessage(text, type);
  }

  public toggleHeaderWidget(): void {
    this.showClock = !this.showClock;
  }

  private saveLastVisit(): void {
    this.storage.setItem('lastVisitDate', new Date().toISOString());
  }

  private saveVisitCount(): void {
    const previousCount = this.storage.getItem<number>('visitCount') ?? 0;
    this.storage.setItem('visitCount', previousCount + 1);
  }
}
