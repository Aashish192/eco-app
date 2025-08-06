from django.urls import path
from .views import ProductList, CreateOrder

urlpatterns = [
    path('products/', ProductList.as_view()),
    path('order/', CreateOrder.as_view()),
]
