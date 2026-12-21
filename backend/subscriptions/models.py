from django.db import models
from django.conf import settings
from packages.models import PackageCycle
from phonenumber_field.modelfields import PhoneNumberField
# Create your models here.


class FoodPlan(models.Model):
    class Status(models.TextChoices):
        ENROLLED = "enrolled", "Enrolled"
        CANCELLED = "cancelled", "Cancelled"
        COMPLETED = "completed", "Completed"
        REVIEWING = "reviewing", "Reviewing"
        PROCESSING = "processing", "Processing"

    class CollectionMethod(models.TextChoices):
        DELIVERY = "delivery", "Delivery"
        PICKUP = "pickup", "Pickup"

    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.PROTECT, related_name="food_plans"
    )

    package_cycle = models.ForeignKey(
        PackageCycle, on_delete=models.PROTECT, related_name="food_plans"
    )

    phone_number = PhoneNumberField(
        region="NG",
    )

    collection_method = models.CharField(
        max_length=15,
        choices=CollectionMethod.choices,
        default=CollectionMethod.PICKUP,
    )
    delivery_address = models.TextField(blank=True, null=True)

    status = models.CharField(
        max_length=15, choices=Status.choices, default=Status.ENROLLED
    )

    enrolled_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [  # noqa: RUF012
            models.UniqueConstraint(
                fields=["customer", "package_cycle"],
                name="unique_customer_per_package_cycle",
                violation_error_message=(
                    "You are already enrolled for this package cycle"
                ),
            ),
            models.UniqueConstraint(
                fields=["phone_number", "package_cycle"],
                name="unique_phone_per_package_cycle",
                violation_error_message=(
                    "This phone number is already registered for this package cycle."
                ),
            ),
        ]

        ordering = ["-enrolled_at"]

    def __str__(self):
        return f"{self.customer.email} - {self.package_cycle.name}"
