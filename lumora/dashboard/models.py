from django.db import models
from django.contrib.auth.models import User

class City(models.Model):
    name = models.CharField(max_length=100)
    country = models.CharField(max_length=100)
    data_portal_id = models.IntegerField(null=True, blank=True)

    def __str__(self):
        return f"{self.name}, {self.country}"

    
class Carbon_emmision(models.Model):
    city = models.ForeignKey(City, on_delete=models.CASCADE)
    year = models.IntegerField()
    co2_emission_tonnes = models.FloatField()

    def __str__(self):
        return f"CO2 Emission for {self.city.name} in {self.year}: {self.co2_emission_tonnes} tonnes"

class GHGEmission(models.Model):
    city = models.ForeignKey(City, on_delete=models.CASCADE)
    year = models.IntegerField()
    ghg_emission_tonnes = models.FloatField()

    def __str__(self):
        return f"GHG Emission for {self.city.name} in {self.year}: {self.ghg_emission_tonnes} tonnes"

class EnvironmentData(models.Model):
    city = models.ForeignKey(City, on_delete=models.CASCADE)
    timestamp = models.DateTimeField(auto_now_add=True)
    aqi = models.IntegerField()
    temperature = models.FloatField()
    humidity = models.FloatField()
    uv_index = models.FloatField()
    co2_emission_tonnes = models.ForeignKey(Carbon_emmision, on_delete=models.CASCADE, null=True, blank=True)
    ghg_emission_tonnes = models.ForeignKey(GHGEmission, on_delete=models.CASCADE, null=True, blank=True)   
    city_reported_co2e_ton = models.FloatField(null=True, blank=True)

    def __str__(self):
        return f"Data for {self.city.name} at {self.timestamp}"
