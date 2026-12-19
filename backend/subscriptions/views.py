from django.shortcuts import render
from rest_framework import status, viewsets, generics, permissions, authentication
from rest_framework.response import Response
from .models import FoodPlan
from .serializers import CreateFoodPlanSerializer
# Create your views here.


class CreateFoodPlanView(generics.CreateAPIView):
    queryset = FoodPlan.objects.all()
    serializer_class = CreateFoodPlanSerializer
    permission_classes = [permissions.IsAuthenticated]
    # authentication_classes = [authentication.TokenAuthentication]
