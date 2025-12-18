import { Component, AfterViewInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements AfterViewInit {

  employees = [
    { name: 'John', role: 'Developer', status: 'Office' },
    { name: 'Priya', role: 'Designer', status: 'WFH' },
    { name: 'Rahul', role: 'Tester', status: 'Leave' },
    { name: 'Anita', role: 'Manager', status: 'Office' }
  ];

  ngAfterViewInit(): void {
    this.createPieChart();
  }

  createPieChart() {
    const ctx = document.getElementById('workModeChart') as HTMLCanvasElement;

    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['Office', 'WFH','Leave'],
        datasets: [{
          data: [65, 35, 2],
          backgroundColor: ['#3b82f6', '#22c55e','#FFA500' ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'bottom' }
        }
      }
    });
  }
}
