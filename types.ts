export enum AppView {
  LOGIN = 'LOGIN',
  WELCOME = 'WELCOME',
  MAIN = 'MAIN'
}

export interface Song {
  id: string;
  title: string;
  note: string;
  url: string; // URL to audio file
}

export interface Photo {
  id: string;
  url: string;
  caption: string;
}

export interface DecorationProps {
  className?: string;
}