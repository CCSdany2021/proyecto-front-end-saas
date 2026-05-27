import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  titulo = 'Contacto';
  texto = '¿Tienes un proyecto en mente? Escríbeme.';

  enviarMensaje(formulario: any) {
    if (formulario.valid) {
      console.log('Mensaje enviado');
      alert('¡Gracias por tu mensaje!');
      formulario.resetForm();
    }
  }
}

