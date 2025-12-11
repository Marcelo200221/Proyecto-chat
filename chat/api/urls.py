from django.urls import path, include
from api.views import chats, usuarios

urlpatterns = [
    path("chat/<int:pk>", chats.load_chat, name="cargar-chat"),
    path("chat/crear", chats.create_chat, name= "crear-chat"),
    path("cargar/usuarios", usuarios.listar_usuarios, name="listar-usuarios"),
    path("enviar/mensaje", chats.enviar_mensaje, name="enviar-mensaje"),
    path("opciones/chat", chats.cargar_nombre_chat, name="cargar-chats"),
]