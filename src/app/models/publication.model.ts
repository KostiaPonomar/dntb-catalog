export type PublicationType = 'book' | 'dissertation' | 'patent';

export interface Publication {
  id: number;
  type: PublicationType;
  title: string;
  authors: string[];
  year: number;
  publisher: string;
  city: string;
  language: string;
  category: string;
  keywords: string[];
  abstract: string;
  available: number;
  total: number;
  udc?: string;

  // book
  pages?: number;
  isbn?: string;

  // dissertation
  degree?: string;
  specialty?: string;
  supervisor?: string;

  // patent
  patentNumber?: string;
  applicationDate?: string;
  issueDate?: string;
  ipc?: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface NewsItem {
  id: number;
  date: string;
  title: string;
  summary: string;
}

export const TYPE_LABELS: Record<PublicationType, string> = {
  book: 'Книга',
  dissertation: 'Дисертація',
  patent: 'Патент'
};
