export interface TarotCard {
  id: number;
  name: string;
  type: 'major' | 'minor';
  suit?: string;
}

export interface LenormandCard {
  id: number;
  name: string;
}

export interface PileCard {
  card: TarotCard | LenormandCard;
  deck: 'tarot' | 'lenormand';
  picked?: boolean;
}

export interface DrawnCard {
  card: TarotCard | LenormandCard;
  deck: 'tarot' | 'lenormand';
  revealed: boolean;
}
