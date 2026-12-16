from rest_framework import serializers
from .models import Package, PackageCycle, PackageItem, FoodItem


class PackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Package
        exclude = ["created_at"]


class PackageCycleSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageCycle
        exclude = ["created_at"]


class FoodItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = FoodItem
        fields = "__all__"
        read_only_fields = ["created_at"]


class ListPackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageCycle
        fields = "__all__"


class PackageItemSerializer(serializers.ModelSerializer):
    package = PackageSerializer(read_only=True)
    food_item = FoodItemSerializer(read_only=True)

    class Meta:
        model = PackageItem
        fields = ["id", "quantity", "unit", "package", "food_item"]
