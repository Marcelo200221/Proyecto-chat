from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.db.models import Q, F
from django.db import IntegrityError
from rest_framework.views import APIView
from django.contrib.auth.models import User

@api_view(["GET"])
def listar_usuarios(request):
    usuario = User.objects.all()

    data = []
    for u in usuario:
        lista = {
            "id": u.id,
            "username": u.username,
            "first_name": u.first_name,
            "last_name": u.last_name,
            "email": u.email
        }
        data.append(lista)
    
    return Response(data)
