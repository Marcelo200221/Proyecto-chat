import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput } from '@ionic/angular/standalone';
import { Api } from '../services/api';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput,  CommonModule, FormsModule]
})
export class LoginPage implements OnInit {

  username: string=''
  password: string=''

  constructor(private api: Api) { }

  ngOnInit() {
  }

  async iniciarSesion(){
    try{
      await this.api.login(this.username, this.password)
      console.log("Sesión iniciada correctamente")
      alert("Sesión iniciada correctamente")
    } catch(error){
      console.error("Error al iniciar sesión", error)
      alert("Error al iniciar sesión")
    }
  }

}
