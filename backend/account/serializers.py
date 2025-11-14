from rest_framework.serializers import ModelSerializer
from django.contrib.auth.models import User
from rest_framework import serializers
from django.contrib.auth import authenticate

class Register_Serializer(ModelSerializer):
    password = serializers.CharField(write_only=True)
    confirm_password =serializers.CharField(write_only = True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password','confirm_password']

        # password validate
    def validate(self, attrs):
        if attrs['password'] != attrs['confirm_password']:
            raise serializers.ValidationError('password does not match')
        
        # password length
        password = attrs.get('password','')
        if len(password) < 8:
            raise serializers.ValidationError('password must be 8 characters!')
        
        return attrs

       
    def create(self, validated_data):
        # pass hide
        password = validated_data.pop('password')
        validated_data.pop('confirm_password')

        user = User.objects.create_user(
            username=validated_data['username'],
            email= validated_data['email'],
            password=password
        )

        return user
    

class Login_Serializer(serializers.Serializer):

    username = serializers.CharField()
    password = serializers.CharField(write_only = True)

    def validate(self, data):
        user = authenticate(**data)
        if user and user.is_active:
            return {"user": user}

        raise serializers.ValidationError('Invalid user')
        