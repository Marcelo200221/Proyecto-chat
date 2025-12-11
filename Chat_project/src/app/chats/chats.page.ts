import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput, IonSelect, IonSelectOption, IonItem, IonList } from '@ionic/angular/standalone';
import { Api } from '../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-chats',
  templateUrl: './chats.page.html',
  styleUrls: ['./chats.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonButton, IonInput, IonSelect, IonSelectOption, IonItem, IonList,  CommonModule, FormsModule]
})
export class ChatsPage implements OnInit {

  nombre: string='';
  usuario1?: number;
  usuario2?: number;

  usuarios: any[] = [];
  chats: any[] = [];
  crearChat: boolean=false;

  constructor(private api: Api, private router: Router) { }

  async ngOnInit() {
    const usuario_activo = localStorage.getItem("user")
    const usuario_act = usuario_activo ? JSON.parse(usuario_activo) : null;
    console.log(usuario_act?.id);
    this.usuario1 = usuario_act?.id;
    this.usuarios = await this.api.cargarUsuarios()
    this.chats = await this.api.cargar_nombres_chat()
    console.log("Opciones de chats para usuario:", this.chats)
    console.log("Usuarios cargados en vista chats: ", this.usuarios)
  }

  async irAChat(id: Number){
    this.router.navigate([`/chat/${id}`])
  }


  async crear_chat(){
    try{
      if(this.usuario1 === this.usuario2){
        alert("No se puede seleccionar el mismo usuario para crear un chat")
        return;
      }
      if(!this.usuario1 || !this.usuario2){
        alert("Debes seleccionar ambos usuarios y un nombre")
        return;
      }
      const payload: {usuario1: number; usuario2: number; nombre: string} = {
        usuario1: this.usuario1,
        usuario2: this.usuario2,
        nombre: this.nombre
      }
      await this.api.crear_chat(payload)
      this.crearChat = false;
    } catch(error){
      console.error("Error creando chat", error)
    }
  }

  anadir_chat(){
    this.crearChat = true;
  }

  cancelar(){
    this.crearChat = false;
  }

  
}
