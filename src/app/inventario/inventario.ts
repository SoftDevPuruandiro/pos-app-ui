import { ViewChild, ElementRef } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inventario',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatPaginatorModule,
    MatIconModule,
    MatButtonModule,
    MatDialogModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './inventario.html',
  styleUrl: './inventario.scss'
})
export class Inventario {
  filtroInventario: string = '';
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  inventarioData = [
    { codigo: 'A001', nombre: 'Manzana', precioCompra: 7, precioVenta: 10, stock: 50 },
    { codigo: 'A002', nombre: 'Plátano', precioCompra: 5, precioVenta: 8, stock: 30 },
    { codigo: 'A003', nombre: 'Naranja', precioCompra: 9, precioVenta: 12, stock: 40 },
    { codigo: 'B001', nombre: 'Leche', precioCompra: 15, precioVenta: 20, stock: 20 },
    { codigo: 'B002', nombre: 'Pan', precioCompra: 3, precioVenta: 5, stock: 100 },
    { codigo: 'C001', nombre: 'Café', precioCompra: 22, precioVenta: 30, stock: 15 }
  ];
  inventario = new MatTableDataSource(this.inventarioData);
  constructor() {
    this.inventario.filterPredicate = (data: any, filter: string) => {
      return (
        data.codigo.toLowerCase().includes(filter) ||
        data.nombre.toLowerCase().includes(filter)
      );
    };
  }
  filtrarInventario() {
    const filtro = this.filtroInventario.trim().toLowerCase();
    this.inventario.filter = filtro;
  }

  limpiarFiltro() {
    this.filtroInventario = '';
    this.inventario.filter = '';
  }
  ngAfterViewInit() {
    this.inventario.sort = this.sort;
    this.inventario.paginator = this.paginator;
  }

  modalAgregarStock: any = null;
  modalEditar: any = null;
  modalEliminar: any = null;
  modalAgregarProducto: boolean = false;
  nuevoProducto: any = { codigo: '', nombre: '', precioCompra: 0, precioVenta: 0, stock: 0 };
  stockAgregar: number = 0;
  editProducto: any = null;
  confirmProducto: any = null;
  @ViewChild('codigoInput') codigoInput!: ElementRef;
  abrirAgregarProducto() {
    this.modalAgregarProducto = true;
    this.nuevoProducto = { codigo: '', nombre: '', precioCompra: 0, precioVenta: 0, stock: 0 };
    setTimeout(() => {
      if (this.codigoInput) {
        this.codigoInput.nativeElement.focus();
      }
    }, 50);
  }

  agregarProducto() {
    if (!this.nuevoProducto.codigo || !this.nuevoProducto.nombre || this.nuevoProducto.precioCompra < 0 || this.nuevoProducto.precioVenta < 0 || this.nuevoProducto.stock < 0) return;
    this.inventarioData.push({ ...this.nuevoProducto });
    this.inventario.data = this.inventarioData;
    this.modalAgregarProducto = false;
    this.nuevoProducto = { codigo: '', nombre: '', precioCompra: 0, precioVenta: 0, stock: 0 };
  }

  cancelarAgregarProducto() {
    this.modalAgregarProducto = false;
    this.nuevoProducto = { codigo: '', nombre: '', precioCompra: 0, precioVenta: 0, stock: 0 };
  }

  abrirAgregarStock(prod: any) {
    this.modalAgregarStock = prod;
    this.stockAgregar = 0;
  }
  agregarStock() {
    if (this.stockAgregar > 0) {
    this.modalAgregarStock.stock += this.stockAgregar;
    this.inventario._updateChangeSubscription();
    this.modalAgregarStock = null;
    this.stockAgregar = 0;
    }
  }
  cancelarAgregarStock() {
    this.modalAgregarStock = null;
    this.stockAgregar = 0;
  }

  abrirEditar(prod: any) {
    this.editProducto = { ...prod };
    this.modalEditar = prod;
  }
  actualizarProducto() {
    Object.assign(this.modalEditar, this.editProducto);
    this.inventario._updateChangeSubscription();
    this.modalEditar = null;
    this.editProducto = null;
  }
  cancelarEditar() {
    this.modalEditar = null;
    this.editProducto = null;
  }

  abrirEliminar(prod: any) {
    this.confirmProducto = prod;
    this.modalEliminar = prod;
  }
  confirmarEliminar() {
  this.inventarioData = this.inventarioData.filter(p => p.codigo !== this.confirmProducto.codigo);
  this.inventario.data = this.inventarioData;
  this.modalEliminar = null;
  this.confirmProducto = null;
  }
  cancelarEliminar() {
    this.modalEliminar = null;
    this.confirmProducto = null;
  }
}
