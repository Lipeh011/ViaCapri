import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClientePainel } from './cliente-painel';

describe('ClientePainel', () => {
  let component: ClientePainel;
  let fixture: ComponentFixture<ClientePainel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClientePainel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClientePainel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
