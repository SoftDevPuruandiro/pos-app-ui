import { ViewChild, Component, OnInit, OnDestroy, inject } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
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
import { Subscription } from 'rxjs';

import { CorteCajaService } from '../services/corte-caja/corte-caja-service';
import { CorteCaja as CorteCajaModel } from '../models/models';

@Component({
  selector: 'app-corte-caja',
  standalone: true,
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
export class CorteCaja implements OnInit, OnDestroy {
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  cortes = new MatTableDataSource<CorteCajaModel>();
  private cortesSubscription!: Subscription;
  private corteCajaService = inject(CorteCajaService);

  modalGenerar = false;
  nuevoCorte: Partial<CorteCajaModel> = {};

  ngOnInit(): void {
    this.obtenerCortesDeCaja();
  }

  ngOnDestroy(): void {
    if (this.cortesSubscription) {
      this.cortesSubscription.unsubscribe();
    }
  }

  ngAfterViewInit() {
    this.cortes.sort = this.sort;
    this.cortes.paginator = this.paginator;
  }

  private obtenerCortesDeCaja(): void {
    this.cortesSubscription = this.corteCajaService.obtenerCortesDeCaja().subscribe({
      next: (res) => {
        if (res.status && res.data) {
          console.log(res.data)
          this.cortes.data = res.data;
          this.cortes.sort = this.sort;
          this.cortes.paginator = this.paginator;
        } else {
            console.error('La respuesta de la API no contiene datos válidos.');
        }
      },
      error: (error) => {
        console.error('Error al obtener cortes de caja:', error);
      }
    });
  }

  abrirGenerarCorte(): void {
    this.modalGenerar = true;
    this.nuevoCorte = {
      fecha: new Date().toISOString().slice(0, 16).replace('T', ' '),
      usuario_id: 1,
      total_efectivo: 0,
      total_tarjeta: 0,
      total_transferencia: 0,
      observaciones: ''
    };
  }

  generarCorte(): void {
    const total = (this.nuevoCorte.total_efectivo || 0) + (this.nuevoCorte.total_tarjeta || 0) + (this.nuevoCorte.total_transferencia || 0);

    const corteParaEnviar: CorteCajaModel = {
      ...this.nuevoCorte,
      total: total,
      usuario_id: 1,
      fecha: this.nuevoCorte.fecha || '',
      total_efectivo: this.nuevoCorte.total_efectivo || 0,
      total_tarjeta: this.nuevoCorte.total_tarjeta || 0,
      total_transferencia: this.nuevoCorte.total_transferencia || 0
    } as CorteCajaModel;

    this.corteCajaService.crearCorteDeCaja(corteParaEnviar).subscribe({
      next: (res: any) => {
        if (res.status) {
          console.log('Corte de caja generado:', res.data);
          this.obtenerCortesDeCaja();
          this.modalGenerar = false;
        } else {
            console.error('Error al generar corte de caja:', res.message);
        }
      },
      error: (error) => {
        console.error('Error al generar corte de caja:', error);
      }
    });
  }

  cancelarGenerar(): void {
    this.modalGenerar = false;
  }

  imprimirCorte(corte: any) {
    window.print();
  }
}
