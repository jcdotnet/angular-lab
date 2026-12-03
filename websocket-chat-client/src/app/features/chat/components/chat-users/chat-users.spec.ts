import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChatUsers } from './chat-users';

describe('ChatUsers', () => {
  let component: ChatUsers;
  let fixture: ComponentFixture<ChatUsers>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatUsers],
    }).compileComponents();

    fixture = TestBed.createComponent(ChatUsers);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
