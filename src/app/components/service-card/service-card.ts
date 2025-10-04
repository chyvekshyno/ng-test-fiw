import { Component, Input, HostBinding, input } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-service-card',
  imports: [],
  templateUrl: './service-card.html',
  styleUrl: './service-card.scss',
  host: {
    'role': 'button',
    '[style.gridArea]': 'area()',
    '[style.display]': '"block"'
  }
})
export class ServiceCard {
  title = input<string>('');
  area = input<string>('');
  icon = input<string>('');
  url = input<string>('');

  constructor(private router: Router){}

  navigate() {
    if (this.router) {
      this.router.navigate([this.url])
    }
  }
}
