import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Habilidad {
  nombre: string;
}

interface Proyecto {
  titulo: string;
  descripcion: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  heroBienvenida = 'Hola, soy Desarrollador Web';
  heroTexto = 'Diseño y construyo experiencias digitales modernas.';

  sobreMiTexto = 'Soy estudiante de tecnología en sistemas apasionado por el desarrollo web front-end. Me gusta crear interfaces limpias y funcionales.';

  habilidades: Habilidad[] = [
    { nombre: 'HTML5' },
    { nombre: 'CSS3' },
    { nombre: 'Sass' },
    { nombre: 'JavaScript' },
    { nombre: 'TypeScript' },
    { nombre: 'Angular' }
  ];

  proyectos: Proyecto[] = [
    {
      titulo: 'Proyecto 1',
      descripcion: 'Sitio web responsive con HTML y CSS.'
    },
    {
      titulo: 'Proyecto 2',
      descripcion: 'Landing page con animaciones CSS.'
    },
    {
      titulo: 'Proyecto 3',
      descripcion: 'Formulario de contacto validado.'
    }
  ];
}