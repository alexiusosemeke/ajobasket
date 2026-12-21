from django.db.models import QuerySet
from django.shortcuts import render
from rest_framework import status, viewsets, generics, permissions, authentication
from rest_framework.response import Response
from .models import FoodPlan
from .serializers import CreateFoodPlanSerializer, ListFoodPlanSerializer

# Create your views here.


class CreateFoodPlanView(generics.CreateAPIView):
    queryset = FoodPlan.objects.all()
    serializer_class = CreateFoodPlanSerializer
    permission_classes = [permissions.IsAuthenticated]
    # authentication_classes = [authentication.TokenAuthentication]


class ListFoodPlanView(generics.ListAPIView):
    serializer_class = ListFoodPlanSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self) -> QuerySet[FoodPlan]:
        return (
            FoodPlan.objects.filter(customer=self.request.user)
            .select_related(
                "package_cycle__package",
            )
            .order_by("-created_at")
        )
