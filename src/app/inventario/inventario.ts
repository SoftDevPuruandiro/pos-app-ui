import { Component, ViewChild, ElementRef, OnInit, OnDestroy, inject } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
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
import { Subscription } from 'rxjs';
import { ProductoService } from '../services/producto/producto-service';
import { Producto } from '../models/models';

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
export class Inventario implements OnInit, OnDestroy {
  filtroInventario: string = '';
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  inventario = new MatTableDataSource<Producto>();
  private productoSubscription!: Subscription;
  private productoService = inject(ProductoService);

  modalAgregarStock: any = null;
  modalEditar: any = null;
  modalEliminar: any = null;
  modalAgregarProducto: boolean = false;
  // Se agrega 'activo: true' a la inicialización y se corrige el nombre de los campos
  nuevoProducto: any = { codigo: '', nombre: '', precio_compra: 0, precio_venta: 0, stock: 0, activo: true };
  stockAgregar: number = 0;
  editProducto: any = null;
  confirmProducto: any = null;
  @ViewChild('codigoInput') codigoInput!: ElementRef;

  constructor() {
    this.inventario.filterPredicate = (data: Producto, filter: string) => {
      const filterValue = filter.toLowerCase();
      return (
        data.codigo.toLowerCase().includes(filterValue) ||
        data.nombre.toLowerCase().includes(filterValue)
      );
    };
  }

  ngOnInit() {
    this.obtenerProductos();
  }

  ngOnDestroy(): void {
    if (this.productoSubscription) {
      this.productoSubscription.unsubscribe();
    }
  }

  obtenerProductos() {
    this.productoSubscription = this.productoService.obtenerProductos().subscribe({
      next: (data: Producto[]) => {
        console.log(data)
        this.inventario.data = data;
        this.inventario.sort = this.sort;
        this.inventario.paginator = this.paginator;
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      }
    });
  }

  filtrarInventario() {
    const filtro = this.filtroInventario.trim().toLowerCase();
    this.inventario.filter = filtro;
  }

  limpiarFiltro() {
    this.filtroInventario = '';
    this.inventario.filter = '';
  }

  abrirAgregarProducto() {
    this.modalAgregarProducto = true;
    this.nuevoProducto = { codigo: '', nombre: '', precio_compra: 0, precio_venta: 0, stock: 0, activo: true };
    setTimeout(() => {
      if (this.codigoInput) {
        this.codigoInput.nativeElement.focus();
      }
    }, 50);
  }

  agregarProducto() {
    if (!this.nuevoProducto.codigo || !this.nuevoProducto.nombre || this.nuevoProducto.precio_compra < 0 || this.nuevoProducto.precio_venta < 0 || this.nuevoProducto.stock < 0) return;
    
    this.productoService.registrarProducto(this.nuevoProducto).subscribe({
      next: (res) => {
        console.log('Producto agregado:', res);
        this.obtenerProductos();
        this.modalAgregarProducto = false;
      },
      error: (err) => {
        console.error('Error al agregar producto:', err);
      }
    });
  }

  cancelarAgregarProducto() {
    this.modalAgregarProducto = false;
    this.nuevoProducto = { codigo: '', nombre: '', precio_compra: 0, precio_venta: 0, stock: 0, activo: true };
  }

  abrirAgregarStock(prod: Producto) {
    this.modalAgregarStock = prod;
    this.stockAgregar = 0;
  }

  agregarStock() {
    if (this.stockAgregar > 0) {
      const nuevoStock = this.modalAgregarStock.stock + this.stockAgregar;
      const productoActualizado = { ...this.modalAgregarStock, stock: nuevoStock };

      this.productoService.actualizarProducto(productoActualizado.id, productoActualizado).subscribe({
        next: (res) => {
          console.log('Stock actualizado:', res);
          this.obtenerProductos();
          this.modalAgregarStock = null;
          this.stockAgregar = 0;
        },
        error: (err) => {
          console.error('Error al agregar stock:', err);
        }
      });
    }
  }

  cancelarAgregarStock() {
    this.modalAgregarStock = null;
    this.stockAgregar = 0;
  }

  abrirEditar(prod: Producto) {
    // Se copian todas las propiedades, incluido 'activo'
    this.editProducto = { ...prod };
    this.modalEditar = prod;
  }

  actualizarProducto() {
    if (!this.editProducto) return;
    this.productoService.actualizarProducto(this.editProducto.id, this.editProducto).subscribe({
      next: (res) => {
        console.log('Producto editado:', res);
        this.obtenerProductos();
        this.modalEditar = null;
        this.editProducto = null;
      },
      error: (err) => {
        console.error('Error al editar producto:', err);
      }
    });
  }

  cancelarEditar() {
    this.modalEditar = null;
    this.editProducto = null;
  }

  abrirEliminar(prod: Producto) {
    this.confirmProducto = prod;
    this.modalEliminar = prod;
  }

  confirmarEliminar() {
    if (this.confirmProducto.id) {
      this.productoService.eliminarProducto(this.confirmProducto.id).subscribe({
        next: (res) => {
          console.log('Producto eliminado:', res);
          this.obtenerProductos();
          this.modalEliminar = null;
          this.confirmProducto = null;
        },
        error: (err) => {
          console.error('Error al eliminar producto:', err);
        }
      });
    }
  }

  cancelarEliminar() {
    this.modalEliminar = null;
    this.confirmProducto = null;
  }
}
