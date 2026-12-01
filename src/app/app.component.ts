import { Component, type OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Color } from '../enums/Color';
import { Collection } from './collection';
import { users, type IUser } from './training';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnDestroy {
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
      icon: '/sections/guide.svg',
    },
    {
      title: 'Безопасный поход',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/sections/safety.svg',
    },
    {
      title: 'Лояльные цены',
      description:
        'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.',
      icon: '/sections/price.svg',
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

  public toggleHeaderWidget(): void {
    this.showClock = !this.showClock;
  }

  private saveLastVisit(): void {
    localStorage.setItem('lastVisitDate', new Date().toISOString());
  }

  private saveVisitCount(): void {
    const previousCount = Number(localStorage.getItem('visitCount')) || 0;
    localStorage.setItem('visitCount', String(previousCount + 1));
  }
}
