export interface RoutineStep {
  id: string;
  time: string;
  text: string;
  photoUri?: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}

export type IndependenceLevel = 'alone' | 'reminder' | 'help';

export interface IndependenceItem {
  id: string;
  skill: string;
  level: IndependenceLevel;
}

export interface Communication {
  yes: string;
  no: string;
  help: string;
  pain: string;
  bathroom: string;
  other: string;
}

export interface Food {
  likes: string;
  dislikes: string;
  allergies: string;
  avoid: string;
}

export interface Safety {
  wandering: string;
  water: string;
  traffic: string;
  other: string;
}

export interface Profile {
  id: string;
  name: string;
  photoUri?: string;
  age: string;
  preferredName: string;
  supportNote: string;
  communication: Communication;
  routines: RoutineStep[];
  food: Food;
  triggers: string;
  earlySigns: string;
  helps: string;
  avoid: string;
  safety: Safety;
  medication: string;
  contacts: EmergencyContact[];
  independence: IndependenceItem[];
  updatedAt: string;
}

export type SectionKey =
  | 'communication'
  | 'routines'
  | 'food'
  | 'triggers'
  | 'helps'
  | 'medication'
  | 'independence';

export interface HandoffTask {
  id: string;
  text: string;
}

export interface Handoff {
  id: string;
  profileID: string;
  helperName: string;
  date: string;
  start: string;
  end: string;
  plan: string;
  mood: string;
  sleep: string;
  notes: string;
  tasks: HandoffTask[];
  sections: SectionKey[];
  createdAt: string;
}

export type TextScale = 'small' | 'medium' | 'large';

export interface Settings {
  textScale: TextScale;
  lockEnabled: boolean;
  onboarded: boolean;
  firstShareCelebrated: boolean;
  lastExport?: string;
}
