from django.db import models
from django.conf import settings
from packages.models import PackageCycle
# Create your models here.

class FoodPlan(models.Model):

    class Status(models.TextChoices):
        ENROLLED = "enrolled", "Enrolled"
        CANCELLED = "cancelled", "Cancelled"
        COMPLETED = "completed", "Completed"
        REVIEWING = "reviewing", "Reviewing"
        PROCESSING = "processing", "Processing"

    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="food_plans"
    )

    package_cycle = models.ForeignKey(
        PackageCycle,
        on_delete=models.PROTECT,
        related_name="food_plans"
    )

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.ENROLLED
    )

    enrolled_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["customer", "package_cycle"],
                name="unique_customer_per_package_cycle"
            )
        ]

        ordering = ["-enrolled_at"]

    def __str__(self):
        return f"{self.customer.email} - {self.package_cycle.name}"
