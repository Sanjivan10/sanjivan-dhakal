export enum Sender {
  User = 'user',
  Bot = 'bot',
  System = 'system'
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: Date;
  isError?: boolean;
  isLoading?: boolean;
  sources?: Array<{
    title: string;
    uri: string;
  }>;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
}