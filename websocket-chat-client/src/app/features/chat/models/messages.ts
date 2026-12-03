import { MessageType } from './message-type';

export interface ChatMessage {
  username: string;
  message: string;
}

export interface JoinLeaveMessage {
  username: string;
}

// Union
// export interface Message {
//   type: MessageType;
//   payload: ChatMessage | JoinLeaveMessage;
// }

// Discriminated union
export type Message = {
  type: MessageType.Chat;
  payload: ChatMessage;
} | {
  type: MessageType.Join;
  payload: JoinLeaveMessage;
} | {
  type: MessageType.Leave;
  payload: JoinLeaveMessage;
};