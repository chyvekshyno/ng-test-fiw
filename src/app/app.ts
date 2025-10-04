import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ServiceCard } from './components/service-card/service-card';
import { PortalSection } from './components/portal-section/portal-section';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ServiceCard, PortalSection],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('foring-service-web');
}
