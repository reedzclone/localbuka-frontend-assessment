export interface Restaurant {
  id: string;
  name: string;
  cuisineType: string;
  rating: number;
  photoUrl: string;
  tags: string[];
  isFavorited: boolean;
}

export interface PointsTransaction {
  id: string;
  type: 'CHECK_IN' | 'REVIEW';
  points: number;
  restaurantName: string;
  createdAt: string;
}
