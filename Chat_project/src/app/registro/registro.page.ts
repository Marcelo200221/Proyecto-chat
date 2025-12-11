import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput } from '@ionic/angular/standalone';
import { Api } from '../services/api';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput, CommonModule, FormsModule]
})
export class RegistroPage implements OnInit {
  nombreUsuario: string='';
  nombre: string='';
  apellido: string='';
  correo: string='';
  contrasena1: string='';
  contrasena2: string='';

  constructor(private api: Api) { }

  ngOnInit() {
  }

  async registrar_usuario(nombreUsuario: string, nombre: string, apellido: string, correo: string, contrasena1: string, contrasena2: string){
    if(contrasena1 === contrasena2){
      await this.api.register(nombreUsuario, nombre, apellido, correo, contrasena1, contrasena2)
    } else {
      alert("Las contraseñas ingresadas no coinciden")
    }
  }

}
