import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortalSection } from './portal-section';

describe('PortalSection', () => {
  let component: PortalSection;
  let fixture: ComponentFixture<PortalSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortalSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortalSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
