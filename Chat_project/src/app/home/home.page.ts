import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton],
})
export class HomePage {
  usuario: any[] = [];
  constructor(private router: Router) {}
  ngOnInit(){
    const usuario_cargado = localStorage.getItem("user");
    const usuario_parseado = usuario_cargado ? JSON.parse(usuario_cargado) :  null;
    this.usuario = usuario_parseado?.username
    if(!this.usuario){
      this.router.navigate(["/login"])
    }
    console.log(this.usuario)
  }

  irAChats(){
    this.router.navigate(["/chats"])
  }
}
