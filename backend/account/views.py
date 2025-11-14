
from rest_framework.views import APIView
from rest_framework.response import Response
from.serializers import *
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated,AllowAny

class Register_View(APIView):

    permission_classes = [AllowAny]
    def post(self, request):


        serializer = Register_Serializer(data = request.data)

        if serializer.is_valid():
            serializer.save()

            return Response('Sucessfully register')
        
        else :
            return Response (serializer.errors)
        
        
class Login_View(APIView):
    permission_classes = [AllowAny]

    def post(self, request):

        serializer = Login_Serializer(data = request.data)

        if serializer.is_valid():
            
            user = serializer.validated_data['user']

            refresh = RefreshToken.for_user(user)

            return Response ({
                "message":"Successfully Login",
                "username" : user.username,
                "refresh": str(refresh),              
                "access": str(refresh.access_token)    
                })
        
        else:

            return Response (serializer.errors)
        
class Logout_View(APIView):

    permission_classes = [IsAuthenticated]

    def post(self, request):

        try:
            token = RefreshToken(request.data["refresh"])
            token.blacklist()  
            return Response({"message": "Logout successful"})
        
        except:
            return Response({"error": "Invalid token"})

