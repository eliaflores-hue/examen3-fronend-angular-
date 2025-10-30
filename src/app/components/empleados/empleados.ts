import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empleados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empleados.html',
  styleUrls: ['./empleados.scss']
})
export class EmpleadosComponent {
  guardar(event: Event): void {
    event.preventDefault();
    const form = event.target as HTMLFormElement;
    const data = new FormData(form);
    const empleado = {
      nombre: String(data.get('nombre') ?? ''),
      apellido: String(data.get('apellido') ?? ''),
      correo: String(data.get('correo') ?? ''),
      salario: Number(data.get('salario') ?? 0),
    };
    console.log(empleado);
    form.reset();
  }
}
