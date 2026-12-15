from rest_framework import serializers
from .models import Package, PackageCycle, PackageItem, FoodItem


class PackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Package
        exclude = ['created_at']


class PackageCycleSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageCycle
        exclude = ['created_at']

class PackageItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageItem
        fields = '__all__'


class FoodItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = FoodItem
        fields = '__all__'
        read_only_fields = ['created_at']

class ListPackageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackageCycle
        fields = "__all__"