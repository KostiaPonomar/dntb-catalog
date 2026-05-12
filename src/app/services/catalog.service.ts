import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Publication, Category, NewsItem } from '../models/publication.model';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private http = inject(HttpClient);
  private readonly API = 'http://localhost:3000';

  getPublications(): Observable<Publication[]> {
    return this.http.get<Publication[]>(`${this.API}/publications`);
  }

  getPublication(id: number): Observable<Publication> {
    return this.http.get<Publication>(`${this.API}/publications/${id}`);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.API}/categories`);
  }

  getNews(): Observable<NewsItem[]> {
    return this.http.get<NewsItem[]>(`${this.API}/news`);
  }
}
