from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import get_user_model
from rest_framework.validators import UniqueValidator

User= get_user_model()

class registerSerializer(serializers.ModelSerializer):
    email= serializers.EmailField(
        required= True,
        validators= [UniqueValidator(queryset= User.objects.all())]
        )
    password= serializers.CharField(
        required= True,
        write_only=True,
        validators= [validate_password]
    )
    password2= serializers.CharField(
        write_only= True,
        required= True
    )

    class Meta:
        model= User
        fields=('id', 'username', 'email', 'password', 'password2')

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError(
                {'password2':'password donot match'}
            )
        return attrs

    def create(self, vdata):
        vdata.pop('password2')
        return User.objects.create_user(**vdata)
    