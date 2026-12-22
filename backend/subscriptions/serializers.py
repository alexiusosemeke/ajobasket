from django.db import transaction
from packages.serializers import PackageCycleSerializer, PackageSerializer
from phonenumber_field.serializerfields import PhoneNumberField
from rest_framework import serializers

from .models import FoodPlan, PackageCycle


class CreateFoodPlanSerializer(serializers.ModelSerializer):
    phone_number = PhoneNumberField(write_only=True)
    package_cycle = serializers.PrimaryKeyRelatedField(
        queryset=PackageCycle.objects.select_related("package").filter(
            status=PackageCycle.Status.OPEN
        )
    )

    class Meta:
        model = FoodPlan
        fields = [
            "id",
            "phone_number",
            "package_cycle",
            "collection_method",
            "delivery_address",
            "status",
            "enrolled_at",
        ]
        read_only_fields = ["id", "status", "enrolled_at"]

    def validate_package_cycle(self, cycle):
        if not cycle.is_enrollment_open:
            raise serializers.ValidationError(
                "Enrolment for this package cycle is currently closed."
            )

        if cycle.max_participants is not None:
            active_count = cycle.food_plans.exclude(
                status=FoodPlan.Status.CANCELLED
            ).count()
            if active_count >= cycle.max_participants:
                raise serializers.ValidationError(
                    "This package cycle has reached its maximum number of participants."
                )

        return cycle

    def validate(self, attrs):
        user = self.context["request"].user
        cycle = attrs["package_cycle"]
        method = attrs.get("collection_method")
        address = attrs.get("delivery_address")
        phone_number = attrs.get("phone_number")

        if method == FoodPlan.CollectionMethod.DELIVERY and not address:
            raise serializers.ValidationError(
                {"delivery_address": "Delivery address is required for delivery."}
            )
        if method == FoodPlan.CollectionMethod.PICKUP:
            attrs["delivery_address"] = None

        if FoodPlan.objects.filter(customer=user, phone_number=phone_number).exists():
            raise serializers.ValidationError(
                {"phone_number": "You are already enrolled in this package cycle"}
            )

        if FoodPlan.objects.filter(customer=user, package_cycle=cycle).exists():
            raise serializers.ValidationError(
                {"package_cycle": "You are already enrolled in this package cycle."}
            )

        return attrs

    def create(self, validated_data):
        user = self.context["request"].user

        with transaction.atomic():
            cycle = PackageCycle.objects.select_for_update().get(
                pk=validated_data["package_cycle"].pk
            )

            if cycle.max_participants is not None:
                active_count = cycle.food_plans.exclude(
                    status=FoodPlan.Status.CANCELLED
                ).count()
                if active_count >= cycle.max_participants:
                    raise serializers.ValidationError(
                        {"package_cycle": "This package cycle just filled up."}
                    )

            return FoodPlan.objects.create(
                customer=user,
                **validated_data,
            )


class FoodPlanCycleSerializer:
    # package = PackageCycleSerializer(read_only=True)

    class Meta:
        model = PackageCycle
        fields = "__all__"


class ListFoodPlanSerializer(serializers.ModelSerializer):
    package_cycle = PackageCycleSerializer(read_only=True)
    status_display = serializers.CharField(
        source="get_status_display",
        read_only=True,
    )
    collection_method_display = serializers.CharField(
        source="get_collection_method_display",
        read_only=True,
    )

    class Meta:
        model = FoodPlan
        fields = [
            "id",
            "package_cycle",
            "phone_number",
            "collection_method",
            "collection_method_display",
            "delivery_address",
            "status",
            "status_display",
            "enrolled_at",
            "updated_at",
        ]
