from django.shortcuts import render
from rest_framework.permissions import IsAuthenticated, IsAuthenticatedOrReadOnly
from rest_framework.views import APIView
from rest_framework import viewsets
from .serializers import PackageSerializer, PackageItemSerializer, PackageCycleSerializer, FoodItemSerializer
from .models import Package, PackageItem, PackageCycle, FoodItem
# Create your views here.

class PackageViewSet(viewsets.ModelViewSet):
    queryset = Package.objects.all()
    permission_classes = [IsAuthenticatedOrReadOnly]
    serializer_class = PackageSerializer
    # Package uses Django's integer primary key; reject arbitrary detail segments
    # such as /api/v1/package/package/ at URL resolution time.
    lookup_value_regex = r"\d+"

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
