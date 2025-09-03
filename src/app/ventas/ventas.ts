import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-ventas',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    MatIconModule,
  MatAutocompleteModule,
  MatSelectModule
  ],
  templateUrl: './ventas.html',
  styleUrl: './ventas.scss'
})
export class Ventas {
  metodoPago: string = 'Efectivo';
  @ViewChild('searchInput') searchInput!: ElementRef;

  productos = [
    { codigo: 'A001', nombre: 'Manzana', precio: 10 },
    { codigo: 'A002', nombre: 'Plátano', precio: 8 },
    { codigo: 'A003', nombre: 'Naranja', precio: 12 },
    { codigo: 'B001', nombre: 'Leche', precio: 20 },
    { codigo: 'B002', nombre: 'Pan', precio: 5 },
    { codigo: 'C001', nombre: 'Café', precio: 30 }
  ];

  venta: Array<{ codigo: string; nombre: string; precio: number; cantidad: number }> = [];

  searchControl = new FormControl('');
  filteredProductos: any[] = [];

  ngAfterViewInit() {
    setTimeout(() => {
      this.searchInput?.nativeElement.focus();
    }, 100);
    this._keepSearchFocus();
  }

  _keepSearchFocus() {
    document.addEventListener('click', (e: any) => {
      const input = this.searchInput?.nativeElement;
      if (!input) return;
      // Si el click no es en el input ni en una opción del autocomplete, vuelve a enfocar
      if (!input.contains(e.target) && !document.querySelector('.mat-autocomplete-panel')?.contains(e.target)) {
        setTimeout(() => input.focus(), 100);
      }
    });
  }

  ngOnInit() {
    this.searchControl.valueChanges.subscribe(value => {
      this.filteredProductos = this._filter(value || '');
    });
  }

  _filter(value: any): any[] {
    const filterValue = typeof value === 'string' ? value.toLowerCase() : '';
    return this.productos.filter(option =>
      option.nombre.toLowerCase().includes(filterValue) || option.codigo.toLowerCase().includes(filterValue)
    );
  }

  agregarProducto(prod: any) {
    const existente = this.venta.find(p => p.codigo === prod.codigo);
    if (existente) {
      existente.cantidad++;
      this.venta = [...this.venta]; // Forzar render
    } else {
      this.venta = [...this.venta, { ...prod, cantidad: 1 }];
    }
    this.searchControl.setValue('');
    this.filteredProductos = [];
    setTimeout(() => {
      this.searchInput?.nativeElement.focus();
    }, 100);
  }

  onEnter() {
    if (this.filteredProductos.length > 0) {
      this.agregarProducto(this.filteredProductos[0]);
    }
  }

  aumentarCantidad(prod: any) {
    prod.cantidad++;
  }

  disminuirCantidad(prod: any) {
    if (prod.cantidad > 1) prod.cantidad--;
  }

  eliminarProducto(prod: any) {
    this.venta = this.venta.filter(p => p.codigo !== prod.codigo);
  }

  get totalProductos() {
    return this.venta.reduce((acc, p) => acc + p.cantidad, 0);
  }

  get totalDinero() {
    return this.venta.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
  }

  finalizarVenta() {
    // Aquí iría la lógica para guardar la venta
    this.venta = [];
    this.metodoPago = 'Efectivo';
  }

  cancelarVenta() {
    this.venta = [];
    this.metodoPago = 'Efectivo';
  }
}
