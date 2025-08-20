export interface Card {
  id: string;
  position: number;
  color: string;
  title: string;
  barcode: string;
  image?: string;
  format: string;
}

export interface CardProvider {
  id: string;
  name: string;
  color: string;
  image: string;
  countries: string[];
}
