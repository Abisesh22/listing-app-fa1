export interface Car {
  id?: string;
  title: string;
  make: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  description: string;
  imageUrl: string;
  createdAt?: Date;
}
