from rest_framework.views import APIView
from rest_framework.response import Response

from rest_framework import generics, permissions
from django.contrib.auth import get_user_model
from . serializers import registerSerializer

class MyView(APIView):
    def get(self, request):
        return Response({"username": request.user.username, "email": request.user.email})

User= get_user_model()
class registerView(generics. CreateAPIView):
    queryset= User.objects.all()
    serializer_class= registerSerializer
    permission_classes= [permissions.AllowAny]