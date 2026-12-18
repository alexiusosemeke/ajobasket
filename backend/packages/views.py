from rest_framework import viewsets, status
from rest_framework.authentication import TokenAuthentication
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import (
    IsAuthenticated,
    IsAuthenticatedOrReadOnly,
    AllowAny,
)
from rest_framework.response import Response

from .models import FoodItem, Package, PackageCycle, PackageItem
from .serializers import (
    FoodItemSerializer,
    PackageCycleSerializer,
    PackageDetailSerializer,
    PackageItemSerializer,
    PackageSerializer,
)

# Create your views here.


class PackageViewSet(viewsets.ModelViewSet):
    queryset = Package.objects.all()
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

    @action(
        methods=["GET"],
        detail=True,
        url_path="package_detail",
        permission_classes=[IsAuthenticatedOrReadOnly],
    )
    def package_detail(self, request, pk=None):
        package = self.get_object()
        serializer = PackageSerializer(package)
        return Response(serializer.data, status=status.HTTP_200_OK)


class PackageItemViewSet(viewsets.ModelViewSet):
    queryset = PackageItem.objects.all()
    serializer_class = PackageItemSerializer
    permission_classes = [AllowAny]


class PackageCycleViewSet(viewsets.ModelViewSet):
    queryset = PackageCycle.objects.all()
    serializer_class = PackageCycleSerializer
    permission_classes = [AllowAny]
    lookup_value_regex = r"\d+"


class FoodItemViewSet(viewsets.ModelViewSet):
    queryset = FoodItem.objects.all()
    serializer_class = FoodItemSerializer
    permission_classes = [AllowAny]
