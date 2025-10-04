import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-portal-section-bookmark',
  imports: [],
  templateUrl: './portal-section-bookmark.html',
  styleUrl: './portal-section-bookmark.scss'
})
export class PortalSectionBookmark {
  @Input() id: string = '';
  @Input() title: string = '';
}
