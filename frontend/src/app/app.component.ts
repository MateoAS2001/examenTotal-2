import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo">ST</div>
        <div>
          <h1 style="margin:0">Support Ticket</h1>
          <div class="small">Frontend Angular minimal — CRUD y búsqueda</div>
        </div>
      </div>
      <div>
        <small class="small">API: http://localhost:8080/api/v1/support-tickets</small>
      </div>
    </div>

    <div class="card">
      <app-ticket-form (saved)="onSaved()"></app-ticket-form>
    </div>

    <div style="height:12px"></div>

    <div class="card">
      <app-ticket-list></app-ticket-list>
    </div>
  </div>
  `
})
export class AppComponent {
  onSaved(){
    // placeholder for parent actions if needed
  }
}
