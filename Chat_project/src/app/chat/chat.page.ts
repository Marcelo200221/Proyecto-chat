import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ViewWillEnter, ViewWillLeave } from '@ionic/angular';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButton, IonItem } from '@ionic/angular/standalone';
import { Api, ChatDetalle, ChatUser, Mensaje, ChatLoadResponse } from '../services/api';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.page.html',
  styleUrls: ['./chat.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, IonInput, IonButton, IonItem, CommonModule, FormsModule]
})
export class ChatPage implements OnInit, OnDestroy, ViewWillEnter, ViewWillLeave {
  usuarios: ChatUser[] = [];
  mensajes: Mensaje[] = [];
  chat?: ChatDetalle;
  mensaje = '';
  chatId?: number;
  usuarioActivo?: number;
  cargando = false;
  private refreshInterval?: any;

  constructor(private api: Api, private route: ActivatedRoute) {}

  async ngOnInit() {
    const chatIdParam = this.route.snapshot.paramMap.get('id');
    const parsedId = chatIdParam ? Number(chatIdParam) : undefined;
    this.chatId = Number.isFinite(parsedId) ? parsedId : undefined;

    const usuario_activo = localStorage.getItem('user');
    const usuario_act = usuario_activo ? JSON.parse(usuario_activo) : null;
    this.usuarioActivo = usuario_act?.id;
    await this.cargarChat();
  }

  ionViewWillEnter() {
    this.iniciarRefresco();
  }

  ionViewWillLeave() {
    this.detenerRefresco();
  }

  ngOnDestroy() {
    this.detenerRefresco();
  }

  private normalizarRespuesta(info: ChatLoadResponse): ChatDetalle {
    if ((info as any)?.chat) {
      return (info as { chat: ChatDetalle }).chat;
    }
    return info as ChatDetalle;
  }

  async cargarChat(mostrarLoader: boolean = true) {
    if (mostrarLoader) {
      this.cargando = true;
    }
    try {
      const info = await this.api.cargar_chat(this.chatId ?? 1);
      const detalle = this.normalizarRespuesta(info);
      this.chat = detalle;
      this.chatId = detalle.id;
      this.usuarios = detalle.usuarios;
      this.mensajes = detalle.mensajes;
      console.log(info)
    } catch (error) {
      console.error('No hay chat para cargar', error);
      alert('No hay chat para cargar');
    } finally {
      if (mostrarLoader) {
        this.cargando = false;
      }
    }
  }

  private iniciarRefresco() {
    if (this.refreshInterval || !this.chatId) return;
    this.refreshInterval = setInterval(() => {
      this.cargarChat(false);
    }, 5000);
  }

  private detenerRefresco() {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
      this.refreshInterval = undefined;
    }
  }

  async enviarMensaje() {
    const texto = this.mensaje.trim();
    if (!texto || !this.chatId) return;

    try {
      const nuevo = await this.api.enviarMensaje({ id_chat: this.chatId, texto });
      this.mensajes = [...this.mensajes, nuevo];
      this.mensaje = '';
      this.cargarChat(false);
    } catch (error) {
      console.error('Error enviando mensaje', error);
      alert('Error enviando mensaje');
    }
  }
}
