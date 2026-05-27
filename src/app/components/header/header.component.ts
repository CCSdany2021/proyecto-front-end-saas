import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  logo = 'Mi Portafolio';
  
  menuItems = [
    { label: 'Inicio', route: '/' },
    { label: 'Sobre mí', route: '#sobre-mi' },
    { label: 'Habilidades', route: '#habilidades' },
    { label: 'Proyectos', route: '#proyectos' },
    { label: 'Contacto', route: '/contacto' }
  ];
}