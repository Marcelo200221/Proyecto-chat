import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import axios from "axios";
import { environment } from 'src/environments/environment';

export interface ChatUser {
  id: number;
  username: string;
}

export interface Mensaje {
  id: number;
  usuario: string;
  texto: string | null;
  archivo?: string | null;
  enlace?: string | null;
  created_at: string;
}

export interface ChatDetalle {
  id: number;
  nombre: string;
  created_at: string;
  usuarios: ChatUser[];
  mensajes: Mensaje[];
}

export type ChatLoadResponse = ChatDetalle | { chat: ChatDetalle };

const api = axios.create({
  baseURL: environment.apiUrl,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(
  async (config) => {
    const token = await localStorage.getItem('auth_token');
    if (token) {
      config.headers = config.headers || {} as any;
      (config.headers as any).Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token');
    }
    return Promise.reject(error);
  }
);

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private router: Router) {}

  async cargar_chat(id: number): Promise<ChatLoadResponse> {
    const res = await api.get<ChatLoadResponse>(`chat/${id}`);
    return res.data;
  }

  async crear_chat(payload: { usuario1: number; usuario2: number; nombre: string }) {
    try {
      return await api.post("chat/crear", payload);
    } catch (error) {
      console.error("Error al crear el chat", error);
      alert("Error al crear el chat");
      throw error;
    }
  }

  async cargar_nombres_chat(){
    try{
      const res = await api.get(`opciones/chat`)
      return res.data
    } catch(error){
      console.error("Error cargando opciones de chat", error)
    }
  }

  async login(username: string, password: string) {
    try {
      return await api.post("auth/login/", { username, password }).then(response => {
        const access = response.data.token.access;
        const user = response.data.user;

        if (access) {
          localStorage.setItem("auth_token", access);
          localStorage.setItem("user", JSON.stringify(user));
          this.router.navigate(['/chats']);
        }
      });
    } catch (error) {
      console.error("Error al iniciar", error);
      alert("error al iniciar");
      return error;
    }
  }

  async register(username: string, first_name: string, last_name: string, email: string, password: string, password_confirmation: string) {
    const datos_entrada = [username, first_name, last_name, email, password, password_confirmation];
    console.log("Datos de entrada: ", datos_entrada);
    try {
      const res = await api.post("registration", {
        username,
        first_name,
        last_name,
        email,
        password1: password,
        password2: password_confirmation,
      });

      const access = res.data.token.access || res.data.access;

      if (access) {
        localStorage.setItem("auth_token", access);
        this.router.navigate(["/chats"]);
      } else {
        alert("Por favor inicia sesión");
      }
    } catch (error: any) {
      console.error("Error al registrar", error);
      alert("Error al registrar");
    }
  }

  async cargarUsuarios() {
    try {
      const res = await api.get("cargar/usuarios");
      console.log("Usuarios cargados: ", res.data);
      return res.data;
    } catch (error) {
      console.error("Error cargando usuarios", error);
      throw error;
    }
  }

  async enviarMensaje(payload: { id_chat: number; texto?: string; archivo?: File; enlace?: string }): Promise<Mensaje> {
    try {
      const form = new FormData();
      form.append("id_chat", String(payload.id_chat));
      if (payload.texto) form.append("texto", payload.texto);
      if (payload.enlace) form.append("enlace", payload.enlace);
      if (payload.archivo) form.append("archivo", payload.archivo);

      const res = await api.post<Mensaje>("enviar/mensaje", form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    } catch (error) {
      console.error("Error enviando mensaje", error);
      alert("Error enviando mensaje");
      throw error;
    }
  }
}
