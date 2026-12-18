from rest_framework import serializers
from .models import Package, PackageCycle, PackageItem, FoodItem


class FoodItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = FoodItem
        fields = "__all__"
        read_only_fields = ["created_at"]


class PackageItemSerializer(serializers.ModelSerializer):
    food_item = FoodItemSerializer(read_only=True)

    class Meta:
        model = PackageItem
        fields = "__all__"


class PackageCycleSerializer(serializers.ModelSerializer):
    is_enrollment_open = serializers.BooleanField(read_only=True)
    duration_in_days = serializers.IntegerField(read_only=True)
    duration_in_months = serializers.IntegerField(read_only=True)
    monthly_contribution = serializers.DecimalField(
        max_digits=12, decimal_places=2, read_only=True
    )

    class Meta:
        model = PackageCycle
        fields = "__all__"


class PackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Package
        fields = ["id", "name", "package_image"]


class PackageDetailSerializer(serializers.ModelSerializer):
    items = PackageItemSerializer(many=True, read_only=True)
    cycles = PackageCycleSerializer(many=True, read_only=True)

    class Meta:
        model = Package
        fields = [
            "id",
            "name",
            "package_image",
            "items",
            "cycles",
        ]
