from django.urls import path
from .views import DashboardCityView

urlpatterns = [
    path("dashboard/<str:city_name>", DashboardCityView.as_view(), name="city-dashboard"),
]
