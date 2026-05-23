export interface User {
  uid: string;
  username: string;
  email: string;
  trustScore: number;
  isVip: boolean;
  vipLevel: number;
  resources: {
    gold: number;
    wood: number;
    stone: number;
    iron: number;
  };
  allianceId?: string;
  allianceRank?: AllianceRank;
  createdAt: any;
  lastOnline: any;
}

export enum AllianceRank {
  R1_RAIDER = "Raider",
  R2_VETERAN = "Veteran",
  R3_WAR_CAPTAIN = "War Captain",
  R4_JARL = "Jarl",
  R5_HIGH_JARL = "High Jarl",
}

export interface Building {
  id: string;
  type: string;
  level: number;
  ownerId: string;
  position: { x: number; y: number };
  lastCollection?: any;
}

export interface Alliance {
  id: string;
  name: string;
  tag: string;
  leaderId: string;
  memberCount: number;
  description: string;
  createdAt: any;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: any;
  type: 'global' | 'alliance' | 'private';
  metadata?: {
    gifUrl?: string;
    emoji?: string;
  };
}
