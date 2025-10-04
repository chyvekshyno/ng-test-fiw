import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PortalDashboard } from './portal-dashboard';

describe('PortalDashboard', () => {
  let component: PortalDashboard;
  let fixture: ComponentFixture<PortalDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PortalDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PortalDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
