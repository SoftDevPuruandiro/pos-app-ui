import { Component, ViewChild, ElementRef, OnInit, OnDestroy, inject } from '@angular/core';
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
import { ProductoService } from '../services/producto/producto-service';
import { VentaService } from '../services/ventas/venta-service';
import { Producto } from '../models/models';
import { Venta, VentaDetalle } from '../models/models'; // Se importan las interfaces Venta y VentaDetalle
import { Subscription } from 'rxjs';

interface ItemVenta extends Producto {
  cantidad: number;
}

@Component({
  selector: 'app-ventas',
  standalone: true,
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
export class Ventas implements OnInit, OnDestroy {
  metodoPago: string = 'Efectivo';
  @ViewChild('searchInput') searchInput!: ElementRef;

  productos: Producto[] = [];
  venta: ItemVenta[] = [];
  searchControl = new FormControl('');
  filteredProductos: Producto[] = [];
  private productoSubscription!: Subscription;
  private productoService = inject(ProductoService);
  private ventaService = inject(VentaService);

  constructor() {}

  ngOnInit() {
    this.obtenerProductos();
    this.searchControl.valueChanges.subscribe(value => {
      this.filteredProductos = this._filter(value || '');
    });
  }

  ngOnDestroy(): void {
    if (this.productoSubscription) {
      this.productoSubscription.unsubscribe();
    }
  }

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
      if (!input.contains(e.target) && !document.querySelector('.mat-autocomplete-panel')?.contains(e.target)) {
        setTimeout(() => input.focus(), 100);
      }
    });
  }

  private obtenerProductos() {
    this.productoSubscription = this.productoService.obtenerProductos().subscribe({
      next: (data: Producto[]) => {
        this.productos = data;
        this.filteredProductos = data;
      },
      error: (err) => {
        console.error('Error al obtener productos:', err);
      }
    });
  }

  private _filter(value: any): Producto[] {
    const filterValue = typeof value === 'string' ? value.toLowerCase() : '';
    return this.productos.filter(option =>
      option.nombre.toLowerCase().includes(filterValue) || (option.codigo?.toLowerCase() || '').includes(filterValue)
    );
  }

  agregarProducto(prod: Producto) {
    const existente = this.venta.find(p => p.codigo === prod.codigo);
    if (existente) {
      existente.cantidad++;
      this.venta = [...this.venta];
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

  aumentarCantidad(prod: ItemVenta) {
    prod.cantidad++;
  }

  disminuirCantidad(prod: ItemVenta) {
    if (prod.cantidad > 1) prod.cantidad--;
  }

  eliminarProducto(prod: ItemVenta) {
    this.venta = this.venta.filter(p => p.codigo !== prod.codigo);
  }

  get totalProductos() {
    return this.venta.reduce((acc, p) => acc + p.cantidad, 0);
  }

  get totalDinero() {
    return this.venta.reduce((acc, p) => acc + p.precio_venta * p.cantidad, 0);
  }

  finalizarVenta() {
    if (this.venta.length === 0) {
      return;
    }

    const detallesVenta: VentaDetalle[] = this.venta.map(item => ({
      producto_id: item.id!,
      cantidad: item.cantidad,
      precio_unitario: item.precio_venta,
      subtotal: item.precio_venta * item.cantidad,
      venta_id: 0
    }));

    // Se formatea la fecha al formato YYYY-MM-DD HH:mm:ss que MySQL espera
    const now = new Date();
    const pad = (num: number) => (num < 10 ? '0' : '') + num;
    const formattedDate = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const ventaPayload: Venta = {
      total: this.totalDinero,
      metodo_pago: this.metodoPago,
      fecha: formattedDate,
      usuario_id: 1, // Este valor debe ser dinámico una vez que se implemente la autenticación.
      detalles: detallesVenta
    };
    
    this.ventaService.registrarVenta(ventaPayload).subscribe({
      next: (res) => {
        console.log('Venta registrada con éxito:', res);
        this.venta = [];
        this.metodoPago = 'Efectivo';
        this.searchInput?.nativeElement.focus();
      },
      error: (err) => {
        console.error('Error al registrar la venta:', err);
      }
    });
  }

  cancelarVenta() {
    this.venta = [];
    this.metodoPago = 'Efectivo';
    this.searchInput?.nativeElement.focus();
  }
}
