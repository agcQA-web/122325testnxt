export interface Property {
  id: string;
  title: string;
  location: string;
  images: string[];
  price: number;
  rating: number;
  reviewCount: number;
  category: string;
  isSuperhost: boolean;
  availableDates?: string;
}

export type FilterCategory = 
  | "All"
  | "Beachfront"
  | "Cabins"
  | "Trending"
  | "Amazing Views"
  | "Caves"
  | "Lakefront"
  | "Mansions"
  | "Countryside"
  | "Tiny Homes"
  | "Islands"
  | "Treehouses";
