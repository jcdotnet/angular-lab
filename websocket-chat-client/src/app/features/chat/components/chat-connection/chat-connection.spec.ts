import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatConnection } from './chat-connection';

describe('ChatConnection', () => {
  let component: ChatConnection;
  let fixture: ComponentFixture<ChatConnection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatConnection],
    }).compileComponents();

    fixture = TestBed.createComponent(ChatConnection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
