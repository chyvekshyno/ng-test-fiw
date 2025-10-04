import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortalSectionNavbar } from './portal-section-navbar';

describe('PortalSectionNavbar', () => {
  let component: PortalSectionNavbar;
  let fixture: ComponentFixture<PortalSectionNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortalSectionNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortalSectionNavbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
