import { ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-corte-caja',
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './corte-caja.html',
  styleUrl: './corte-caja.scss'
})
export class CorteCaja {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  cortesData = [
    {
      id: 1,
      fecha: '2025-09-01 10:00',
      usuario: 'admin',
      ventas: 12,
      total: 1200,
      efectivo: 800,
      tarjeta: 400
    },
    {
      id: 2,
      fecha: '2025-09-01 18:00',
      usuario: 'cajero',
      ventas: 8,
      total: 900,
      efectivo: 500,
      tarjeta: 400
    }
  ];
  cortes = new MatTableDataSource(this.cortesData);
  ngAfterViewInit() {
    this.cortes.sort = this.sort;
    this.cortes.paginator = this.paginator;
  }

  ventasPendientes = [
    { id: 101, producto: 'Manzana', cantidad: 5, total: 50 },
    { id: 102, producto: 'Leche', cantidad: 2, total: 40 }
  ];

  modalGenerar = false;
  nuevoCorte = {
    fecha: '',
    usuario: 'admin',
    ventas: 0,
    total: 0,
    efectivo: 0,
    tarjeta: 0
  };

  abrirGenerarCorte() {
    this.modalGenerar = true;
    this.nuevoCorte = {
      fecha: new Date().toISOString().slice(0,16).replace('T',' '),
      usuario: 'admin',
      ventas: this.ventasPendientes.length,
      total: this.ventasPendientes.reduce((acc, v) => acc + v.total, 0),
      efectivo: 0,
      tarjeta: 0
    };
  }
  generarCorte() {
    this.cortesData = [
      ...this.cortesData,
      { ...this.nuevoCorte, id: this.cortesData.length + 1 }
    ];
    this.cortes.data = this.cortesData;
    this.ventasPendientes = [];
    this.modalGenerar = false;
  }
  cancelarGenerar() {
    this.modalGenerar = false;
  }

  imprimirCorte(corte: any) {
    window.print(); // Simulación de impresión
  }
}
