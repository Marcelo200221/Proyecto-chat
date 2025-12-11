from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Chat(models.Model):
    nombre = models.TextField(max_length=100, blank=False, null=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"nombre - {self.nombre} | creado - {self.created_at}"

class Mensaje(models.Model):
    id_usuario = models.ForeignKey(User, on_delete=models.CASCADE, related_name="mensajes")
    id_chat = models.ForeignKey(Chat, on_delete=models.CASCADE, related_name="mensajes")
    texto = models.TextField(max_length=None, blank=True, null=True)
    archivo = models.FileField(upload_to="chat_archivos/", blank=True, null=True)
    enlace = models.URLField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"usuario - {self.id_usuario} | chat - {self.id_chat}"
    
class ChatUser(models.Model):
    id_usuario = models.ForeignKey(User, on_delete=models.CASCADE)
    id_chat = models.ForeignKey(Chat, on_delete=models.CASCADE)
    joined_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('id_chat', 'id_usuario')

    def __str__(self):
        return f"chat - {self.id_chat} | usuario - {self.id_usuario}"