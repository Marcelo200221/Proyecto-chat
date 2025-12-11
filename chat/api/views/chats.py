from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q, F
from django.db import IntegrityError
from rest_framework.views import APIView

from api.models import Chat
from api.models import ChatUser
from api.models import Mensaje
from django.contrib.auth.models import User
from api.serializers import (
    ChatDetalleSerializer,
    ChatCreationSerializer,
    MensajeCreateSerializer,
    MensajeSerializer,
)

@api_view(["GET"])
def load_chat(request, pk):
    try:
        chat = Chat.objects.get(pk=pk)
    except Chat.DoesNotExist:
        return Response(
            {'error': 'El chat al que se intenta acceder no existe'}, 
            status=status.HTTP_404_NOT_FOUND 
        )
    
    serializer = ChatDetalleSerializer(chat)
    return Response(serializer.data, status=status.HTTP_200_OK)

@api_view(["POST"])
def create_chat(request):
    serializer = ChatCreationSerializer(data=request.data)

    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = serializer.validated_data
    nombre = data["nombre"]
    usuario_creador = data["usuario_creador_obj"]
    usuario_seleccionado = data["usuario_seleccionado_obj"]

    # Crear chat
    chat = Chat.objects.create(nombre=nombre)

    # Agregar usuarios
    ChatUser.objects.create(id_chat=chat, id_usuario=usuario_creador)
    ChatUser.objects.create(id_chat=chat, id_usuario=usuario_seleccionado)

    return Response(
        {"message": "Chat creado correctamente", "chat_id": chat.id},
        status=status.HTTP_201_CREATED,
    )

@api_view(["POST"])
def enviar_mensaje(request):
    usuario = request.user

    if usuario is None or not usuario.is_authenticated:
        return Response(
            {"error": "Usuario no autenticado"},
            status=status.HTTP_401_UNAUTHORIZED,
        )

    serializer = MensajeCreateSerializer(
        data=request.data,
        context={"user": usuario},
    )

    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    data = serializer.validated_data

    mensaje = Mensaje.objects.create(
        id_usuario=usuario,
        id_chat=data["chat_obj"],
        texto=data.get("texto"),
        archivo=data.get("archivo"),
        enlace=data.get("enlace"),
    )

    return Response(MensajeSerializer(mensaje).data, status=status.HTTP_201_CREATED)

@api_view(["GET"])
def cargar_nombre_chat(request):
    usuario = request.user
    if usuario is None or not usuario.is_authenticated:
        return Response(
            {"error": "Usuario no autenticado"},
            status=status.HTTP_401_UNAUTHORIZED,
        )
    
    chat_user = ChatUser.objects.filter(id_usuario=usuario)

    data = []
    for cu in chat_user:
        lista = {
            "id": cu.id_chat.id,
            "nombre": cu.id_chat.nombre
        }
        data.append(lista)

    return Response(
        data
    )
    




    






