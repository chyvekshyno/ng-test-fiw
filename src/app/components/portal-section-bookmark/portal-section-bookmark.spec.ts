import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortalSectionBookmark } from './portal-section-bookmark';

describe('PortalSectionBookmark', () => {
  let component: PortalSectionBookmark;
  let fixture: ComponentFixture<PortalSectionBookmark>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortalSectionBookmark]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortalSectionBookmark);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
