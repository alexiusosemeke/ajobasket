from rest_framework.serializers import ModelSerializer, Serializer
from .models import State, LGA

class StateSerializer(ModelSerializer):
    class Meta:
        model = State
        fields = '__all__'

class LGASerializer(ModelSerializer):
    class Meta:
        model = LGA
        field = '__all__'
