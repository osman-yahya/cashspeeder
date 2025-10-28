from django.urls import path
from .views import CountryHierarchyAPIView
urlpatterns = [
    path('all' , CountryHierarchyAPIView.as_view()), 
    
]