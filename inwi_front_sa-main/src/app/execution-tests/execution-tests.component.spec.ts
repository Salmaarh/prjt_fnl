import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExecutionTestsComponent } from './execution-tests.component';

describe('ExecutionTestsComponent', () => {
  let component: ExecutionTestsComponent;
  let fixture: ComponentFixture<ExecutionTestsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExecutionTestsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ExecutionTestsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
