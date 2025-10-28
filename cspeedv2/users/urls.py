from django.urls import path
from .views import  SignUpView,LoginView,GetCredentials,SignOutView,updateUserCredentials
urlpatterns = [
    path('signup' , SignUpView.as_view()), 
    path('login' , LoginView.as_view()), 
    path('self' , GetCredentials.as_view()), 
    path('logout' , SignOutView.as_view()), 
    path('update' , updateUserCredentials.as_view()),    

    
]