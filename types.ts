
export interface Book {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  pages?: number;
  rating?: number;
  description?: string;
  isRead?: boolean;
}

export interface QuizOption {
  id: string;
  title: string;
  imageUrl: string;
  colorBg: string;
}
