import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../environments/environment';
import { SupportTicketRequest, SupportTicketResponse } from './models';

@Injectable({providedIn: 'root'})
export class TicketService {
  base = environment.apiBaseUrl;
  private _selected = new BehaviorSubject<SupportTicketRequest | null>(null);
  selected$ = this._selected.asObservable();

  constructor(private http: HttpClient) {}

  setSelected(ticket: SupportTicketRequest | null){
    this._selected.next(ticket);
  }

  search(q?: string, status?: string, currency?: string, minCost?: number, maxCost?: number, page=0, size=20): Observable<any>{
    let params = new HttpParams();
    if(q) params = params.set('q', q);
    if(status) params = params.set('status', status);
    if(currency) params = params.set('currency', currency);
    if(minCost != null) params = params.set('minCost', String(minCost));
    if(maxCost != null) params = params.set('maxCost', String(maxCost));
    params = params.set('page', String(page));
    params = params.set('size', String(size));
    return this.http.get<any>(this.base, {params});
  }

  getById(id: number){
    return this.http.get<SupportTicketResponse>(`${this.base}/${id}`);
  }

  create(payload: SupportTicketRequest): Observable<SupportTicketResponse>{
    return this.http.post<SupportTicketResponse>(this.base, payload);
  }

  update(id: number, payload: SupportTicketRequest): Observable<SupportTicketResponse>{
    return this.http.put<SupportTicketResponse>(`${this.base}/${id}`, payload);
  }

  delete(id: number){
    return this.http.delete(`${this.base}/${id}`);
  }
}
