from rest_framework import serializers
from .models import City, EnvironmentData

class CitySerializer(serializers.ModelSerializer):
    class Meta:
        model = City
        fields = '__all__'

class EnvironmentDataSerializer(serializers.ModelSerializer):
    city = CitySerializer()

    class Meta:
        model = EnvironmentData
        fields = '__all__'