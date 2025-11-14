from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import *

urlpatterns = [
    path('register/', Register_View.as_view(), name='register-user'),
    path('login/', Login_View.as_view(), name='login-user'),
    path('logout/', Logout_View.as_view(), name='logout-user'),

    
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]