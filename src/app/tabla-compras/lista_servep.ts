import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ListaServep {
  
  private items: any[] = [];

  actualizarItems(nuevosItems: any[]) {
    this.items = nuevosItems;
  }

  getItems(): any[] {
    return this.items;
  }

}