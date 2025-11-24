export enum DriveMode {
  CHILL = 'Chill Mode',
  INSANE = 'Insane Mode',
  PLAID = 'Plaid Mode'
}

export enum Gear {
  PARK = 'P',
  REVERSE = 'R',
  NEUTRAL = 'N',
  DRIVE = 'D'
}

export interface Song {
  title: string;
  artist: string;
  cover: string;
  duration: number; // in seconds
}

export interface CalendarEvent {
  id: string;
  title: string;
  time: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}
