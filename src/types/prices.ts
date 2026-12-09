export interface PriceItem {
  name: string;
  min: number;
  max?: number;
  unit?: string;
}

export interface Package {
  name: string;
  price: number;
  description?: string;
  features: string[];
  popular?: boolean;
}