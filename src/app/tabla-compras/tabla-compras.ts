import { Component, Input } from '@angular/core';  // Input con mayúscula
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';     // RouterModule con mayúscula

@Component({
  selector: 'app-tabla-compras',
  imports: [CommonModule, RouterModule],            // Agrégalo aquí también
  templateUrl: './tabla-compras.html',
  styleUrl: './tabla-compras.css',
})
export class TablaCompras {

  @Input() items: any[] = [];   // Input con mayúscula

}