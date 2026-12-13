from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import MyView, registerView

urlpatterns = [
    path("", TokenObtainPairView.as_view()),
    path("refresh/", TokenRefreshView.as_view()),
    path("me/", MyView.as_view()),
    path('register/', registerView.as_view(), name='register' ),
]