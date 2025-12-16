import { Component, OnInit } from '@angular/core';
import { TicketService } from '../ticket.service';
import { SupportTicketResponse } from '../models';

@Component({
  selector: 'app-ticket-list',
  template: `
  <div>
    <div class="controls">
      <input class="input" placeholder="Buscar (q)" [(ngModel)]="q" />
      <select class="input" [(ngModel)]="currency">
        <option value="">Moneda</option>
        <option>USD</option>
        <option>PEN</option>
      </select>
      <button class="btn" (click)="load()">Buscar</button>
      <div style="flex:1"></div>
      <div class="small">Total: {{total}}</div>
    </div>

    <table class="table">
      <thead>
        <tr>
          <th>Ticket</th>
          <th>Requester</th>
          <th>Cost</th>
          <th>Currency</th>
          <th>Status</th>
          <th>Created</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr *ngFor="let t of tickets">
          <td>{{t.ticketNumber}}</td>
          <td>{{t.requesterName}}</td>
          <td>{{t.estimatedCost | number:'1.2-2'}}</td>
          <td>{{t.currency}}</td>
          <td>{{t.status}}</td>
          <td class="small">{{t.createdAt | date:'short'}}</td>
          <td>
            <button class="btn" (click)="edit(t)">Editar</button>
            <button class="btn" style="background:#b91c1c;margin-left:8px" (click)="remove(t.id)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <div style="display:flex;align-items:center;gap:8px;margin-top:12px">
      <button class="btn" (click)="prev()" [disabled]="page===0">Anterior</button>
      <div class="small">Página: {{page + 1}}</div>
      <button class="btn" (click)="next()" [disabled]="(page+1)*size >= total">Siguiente</button>
      <div style="flex:1"></div>
      <select class="input" [(ngModel)]="size" (change)="load()">
        <option [value]="5">5</option>
        <option [value]="10">10</option>
        <option [value]="20">20</option>
      </select>
    </div>
  </div>
  `
})
export class TicketListComponent implements OnInit{
  tickets: SupportTicketResponse[] = [];
  q = '';
  currency = '';
  total = 0;
  page = 0;
  size = 10;

  constructor(private svc: TicketService){ }

  ngOnInit(): void { this.load(); }

  load(){
    this.svc.search(this.q, undefined, this.currency, undefined, undefined, this.page, this.size).subscribe(r => {
      this.tickets = r.content || r;
      this.total = r.totalElements || this.tickets.length;
    }, err => console.error(err));
  }

  edit(t?: SupportTicketResponse){
    if(!t) return;
    this.svc.setSelected(t);
  }

  remove(id?: number){
    if(!id) return;
    if(!confirm('Eliminar ticket?')) return;
    this.svc.delete(id).subscribe(()=> this.load(), err => console.error(err));
  }

  prev(){ if(this.page>0){ this.page--; this.load(); } }
  next(){ if((this.page+1)*this.size < this.total){ this.page++; this.load(); } }
}
