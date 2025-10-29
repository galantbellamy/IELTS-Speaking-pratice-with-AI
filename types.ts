
export enum ConversationStatus {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
  ERROR = 'ERROR'
}

export interface Accent {
  id: string;
  name: string;
  voiceName: string;
  flag: string;
}

export enum TurnSpeaker {
  USER = 'USER',
  MODEL = 'MODEL'
}

export interface TranscriptionTurn {
  speaker: TurnSpeaker;
  text: string;
}
