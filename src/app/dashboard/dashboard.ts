import { Component, AfterViewInit, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import Chart from 'chart.js/auto';
import { DashboardService } from '../services/dashboard/dashboard-service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit, AfterViewInit {
  private dashboardService = inject(DashboardService);
  private chartsInitialized = false;

  ventasChart: any;
  productosChart: any;
  utilidadesChart: any;

  ngOnInit() {
    // Suscribirse a los servicios para obtener los datos
    this.dashboardService.getVentasSemanales().subscribe(response => {
      if (response.status) {
        // Traducir las etiquetas de los días al español
        const labelsEs = this.translateLabelsToSpanish(response.labels);
        this.renderVentasChart(labelsEs, response.data);
      }
    });

    this.dashboardService.getProductosMenorStock().subscribe(response => {
      if (response.status) {
        const labels = response.data.map((p: any) => p.nombre);
        const data = response.data.map((p: any) => p.stock);
        this.renderProductosChart(labels, data);
      }
    });

    this.dashboardService.getUtilidadesDiarias().subscribe(response => {
      if (response.status) {
        // Traducir las etiquetas de los días al español
        const labelsEs = this.translateLabelsToSpanish(response.labels);
        this.renderUtilidadesChart(labelsEs, response.data);
      }
    });
  }

  ngAfterViewInit() {
    this.chartsInitialized = true;
  }

  private translateLabelsToSpanish(labels: string[]): string[] {
    const translationMap: { [key: string]: string } = {
      'Monday': 'Lunes',
      'Tuesday': 'Martes',
      'Wednesday': 'Miércoles',
      'Thursday': 'Jueves',
      'Friday': 'Viernes',
      'Saturday': 'Sábado',
      'Sunday': 'Domingo'
    };
    return labels.map(label => translationMap[label] || label);
  }

  private renderVentasChart(labels: string[], data: number[]) {
    if (this.chartsInitialized) {
      if (this.ventasChart) {
        this.ventasChart.destroy();
      }
      this.ventasChart = new Chart('ventasChart', {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Ventas Semanales',
            data: data,
            backgroundColor: '#1abc9c',
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            title: { display: false }
          }
        }
      });
    }
  }

  private renderProductosChart(labels: string[], data: number[]) {
    if (this.chartsInitialized) {
      if (this.productosChart) {
        this.productosChart.destroy();
      }
      this.productosChart = new Chart('productosChart', {
        type: 'bar',
        data: {
          labels: labels,
          datasets: [{
            label: 'Stock Restante',
            data: data,
            backgroundColor: '#3498db',
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false },
            title: { display: false }
          }
        }
      });
    }
  }

  private renderUtilidadesChart(labels: string[], data: number[]) {
    if (this.chartsInitialized) {
      if (this.utilidadesChart) {
        this.utilidadesChart.destroy();
      }
      this.utilidadesChart = new Chart('utilidadesChart', {
        type: 'line',
        data: {
          labels: labels,
          datasets: [{
            label: 'Utilidades Diarias',
            data: data,
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            borderColor: 'rgb(255, 99, 132)',
            borderWidth: 1,
            tension: 0.4
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: true },
            title: { display: true, text: 'Utilidades por Día' }
          },
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }
      });
    }
  }
}
