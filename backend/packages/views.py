from django.db.models.query import QuerySet
from django.shortcuts import render
from rest_framework import viewsets
from rest_framework.authentication import TokenAuthentication
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.views import APIView
from rest_framework.exceptions import ValidationError

from .models import FoodItem, Package, PackageCycle, PackageItem
from .serializers import (
    FoodItemSerializer,
    PackageCycleSerializer,
    PackageItemSerializer,
    PackageSerializer,
    PackageDetailSerializer,
)

# Create your views here.


class PackageViewSet(viewsets.ModelViewSet):
    # queryset = Package.objects.all()
    permission_classes = [IsAuthenticatedOrReadOnly]
    serializer_class = PackageSerializer
    lookup_value_regex = r"\d+"

    def get_queryset(self):
        queryset = Package.objects.all()
        if self.action == "retrieve":
            return queryset.prefetch_related("items")
        return queryset

    def get_serializer_class(self):
        if self.action == "retrieve":
            return PackageDetailSerializer
        return super().get_serializer_class()


class PackageItemViewSet(viewsets.ModelViewSet):
    queryset = PackageItem.objects.all()
    serializer_class = PackageItemSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class PackageCycleViewSet(viewsets.ModelViewSet):
    queryset = PackageCycle.objects.all()
    serializer_class = PackageCycleSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
    lookup_value_regex = r"\d+"


class FoodItemViewSet(viewsets.ModelViewSet):
    queryset = FoodItem.objects.all()
    serializer_class = FoodItemSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
