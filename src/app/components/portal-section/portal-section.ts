import { Component, ElementRef, inject, input } from '@angular/core';
import { ServiceCard } from '../service-card/service-card';
import { SectionService } from '../../services/section-service';

@Component({
  selector: 'app-portal-section',
  template: `
    <h2>{{ title() }}</h2>
    <div 
      class="section-grid-container"
      [style.gridTemplateAreas]='gridTemplateAreas()'
      [style.gridTemplateColumns]='gridTemplateColumns()'
      [style.gridTemplateRows]='gridTemplateRows()'
      >
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './portal-section.scss',
  host: {
    '[attr.id]': 'id()'
  }
})
export class PortalSection {
  id = input<string>('');
  title = input<string>('');
  gridTemplateAreas = input<string>('');
  gridTemplateColumns = input<string>('1fr');
  gridTemplateRows = input<string>('auto');

  private el = inject(ElementRef<HTMLElement>)
  private services = inject(SectionService)
}
