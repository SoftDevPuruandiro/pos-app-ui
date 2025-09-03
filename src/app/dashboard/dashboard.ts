import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements AfterViewInit {
  ngAfterViewInit() {
    // Ventas por día, semana y mes
    new Chart('ventasChart', {
      type: 'bar',
      data: {
        labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo', 'Semana', 'Mes'],
        datasets: [{
          label: 'Ventas',
          data: [120, 150, 100, 180, 200, 250, 170, 1170, 4800],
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

    // Top 10 productos más vendidos
    new Chart('productosChart', {
      type: 'bar',
      data: {
        labels: ['Coca-Cola', 'Pepsi', 'Pan', 'Leche', 'Galletas', 'Agua', 'Café', 'Azúcar', 'Arroz', 'Aceite'],
        datasets: [{
          label: 'Cantidad Vendida',
          data: [320, 280, 260, 240, 220, 210, 200, 190, 180, 170],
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
