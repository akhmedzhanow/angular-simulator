import { Component, inject } from '@angular/core';
import { MessageService } from './message.service';
import { MessageType } from '../enums/MessageType';

@Component({
  selector: 'app-travel-sections',
  templateUrl: './travel-sections.component.html',
  styleUrl: './travel-sections.component.scss',
})
export class TravelSectionsComponent {
  private readonly messageService = inject(MessageService);

  public showRatingMessage(): void {
    this.messageService.addMessage('Направления получены', MessageType.Success);
  }

  public showMaterialsMessage(): void {
    this.messageService.addMessage('Материалы недоступны', MessageType.Error);
  }

  public readonly destinations = [
    { image: '/sections/destination-mountain-lake.jpg', name: 'Озеро возле гор', description: 'романтическое приключение', rating: '4.9', price: '480 $' },
    { image: '/sections/destination-starry-mountains.jpg', name: 'Ночь в горах', description: 'в компании друзей', rating: '4.5', price: '500 $' },
    { image: '/sections/destination-mountain-rock.jpg', name: 'Растяжка в горах', description: 'для тех, кто заботится о себе', rating: '5.0', price: '230 $' },
  ];

  public readonly articles = [
    { image: '/sections/blog-italian-coast.jpg', title: 'Красивая Италия, какая она в реальности?', description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации.' },
    { image: '/sections/blog-airplane-flight.jpg', title: 'Долой сомнения! Весь мир открыт для вас!', description: 'Для современного мира базовый вектор развития предполагает независимые способы реализации соответствующих условий активизации ... независимые способы реализации соответствующих...' },
    { image: '/sections/blog-solo-travel-street.jpg', title: 'Как подготовиться к путешествию в одиночку?', description: 'Для современного мира базовый вектор развития предполагает.' },
    { image: '/sections/blog-taj-mahal.jpg', title: 'Индия ... летим?', description: 'Для современного мира базовый.' },
  ];
}
