import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { Subscription } from 'rxjs';
import { TicketService } from '../ticket.service';
import { SupportTicketRequest } from '../models';

@Component({
  selector: 'app-ticket-form',
  template: `
  <div>
    <h3>{{ editing ? 'Editar ticket' : 'Crear ticket' }}</h3>
    <div class="form-row">
      <input class="input" placeholder="Ticket number" [(ngModel)]="model.ticketNumber" />
      <input class="input" placeholder="Requester" [(ngModel)]="model.requesterName" />
    </div>
    <div class="form-row">
      <input class="input" placeholder="Category" [(ngModel)]="model.category" />
      <input class="input" type="number" placeholder="Estimated cost" [(ngModel)]="model.estimatedCost" />
      <select class="input" [(ngModel)]="model.currency">
        <option value="">Moneda</option>
        <option>USD</option>
        <option>PEN</option>
      </select>
    </div>
    <div class="form-row">
      <input class="input" type="date" [(ngModel)]="model.dueDate" />
      <div style="flex:1"></div>
      <button class="btn" (click)="save()">{{ editing ? 'Actualizar' : 'Guardar' }}</button>
      <button class="btn" style="background:#6b7280;margin-left:8px" *ngIf="editing" (click)="cancel()">Cancelar</button>
    </div>
  </div>
  `
})
export class TicketFormComponent implements OnInit, OnDestroy{
  @Output() saved = new EventEmitter<void>();
  model: SupportTicketRequest = {ticketNumber:'', requesterName:'', category:'', estimatedCost:0, currency:'', dueDate: ''};
  editing = false;
  sub?: Subscription;

  constructor(private svc: TicketService){}

  ngOnInit(): void {
    this.sub = this.svc.selected$.subscribe(s => {
      if(s){ this.model = {...s}; this.editing = !!s.id; }
      else { this.reset(); }
    });
  }

  ngOnDestroy(): void { this.sub?.unsubscribe(); }

  reset(){
    this.model = {ticketNumber:'', requesterName:'', category:'', estimatedCost:0, currency:'', dueDate: ''};
    this.editing = false;
  }

  save(){
    if(!this.model.ticketNumber){ alert('ticketNumber requerido'); return; }
    if(this.editing && this.model.id){
      this.svc.update(this.model.id, this.model).subscribe(()=>{
        alert('Actualizado');
        this.svc.setSelected(null);
        this.saved.emit();
      }, err => { console.error(err); alert('Error al actualizar'); });
    } else {
      this.svc.create(this.model).subscribe(()=>{
        alert('Creado');
        this.reset();
        this.saved.emit();
      }, err => { console.error(err); alert('Error al crear'); });
    }
  }

  cancel(){ this.svc.setSelected(null); this.reset(); }
}
