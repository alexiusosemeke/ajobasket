from django.db import models
from django.core.exceptions import ValidationError
from django.utils import timezone

# Create your models here.

class Package(models.Model):
    class Duration(models.IntegerChoices):
        THREE_MONTHS = 3, "3 Months"
        SIX_MONTHS = 6, "6 Months"
        TWELVE_MONTHS = 12, "12 Months"

    name = models.CharField(max_length=100, unique=True)
    package_image = models.ImageField(upload_to='packages/', default='packages.png', blank=True, null=True)
    duration = models.PositiveSmallIntegerField(choices=Duration.choices, default=Duration.THREE_MONTHS)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class FoodItem(models.Model):
    class Category(models.TextChoices):
        GRAINS = "grains", "Grains & Cereals"
        LEGUMES = "legumes", "Beans & Legumes"
        OILS = "oils", "Cooking Oils"
        TUBERS = "tubers", "Tubers"
        PROTEIN = "protein", "Protein"
        OTHER = "other", "Other"


    name = models.CharField(max_length=150, unique=True)
    category = models.CharField(choices=Category.choices, default=Category.OTHER, max_length=20)
    description = models.TextField(blank=True)
    image = models.ImageField(upload_to='food_items/', blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class PackageItem(models.Model):
    class Unit(models.TextChoices):
        KG = "kg", "Kilograms"
        GRAM = "g", "Grams"
        LITRE = "litre", "Litres"
        ML = "ml", "Millilitres"
        PIECE = "piece", "Pieces"
        PACK = "pack", "Packs"
        BAG = "bag", "Bags"
        BOTTLE = "bottle", "Bottles"
        CRATE = "crate", "Crates"
        BUNCH = "bunch", "Bunches"

    package = models.ForeignKey(Package, on_delete=models.CASCADE, related_name="items")
    food_item = models.ForeignKey(FoodItem, on_delete=models.PROTECT, related_name="package_items")
    quantity = models.DecimalField(max_digits=8, decimal_places=2)
    unit = models.CharField(max_length=10, choices=Unit.choices)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["package", "food_item"],
                name="unique_food_item_per_package"
            )
        ]

    def __str__(self):
        return f"{self.food_item.name} - {self.package.name}"



class PackageCycle(models.Model):

    class Status(models.TextChoices):
        DRAFT = "draft", "Draft"
        OPEN = "open", "Open for Enrolment"
        PAUSED = "paused", "Paused"
        CANCELLED = "cancelled", "Cancelled"

    package = models.ForeignKey(
        Package,
        on_delete=models.PROTECT,
        related_name="cycles"
    )

    name = models.CharField(max_length=150)

    enrollment_opens_at = models.DateTimeField()
    enrollment_closes_at = models.DateTimeField()

    start_date = models.DateTimeField()
    end_date = models.DateTimeField()

    status = models.CharField(
        max_length=15,
        choices=Status.choices,
        default=Status.DRAFT
    )

    max_participants = models.PositiveIntegerField(
        null=True,
        blank=True
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["package", "name"],
                name="unique_package_cycle_name"
            ),
            models.CheckConstraint(
                condition=models.Q(
                    enrollment_opens_at__lt=models.F(
                        "enrollment_closes_at"
                    )
                ),
                name="cycle_enrollment_window_valid"
            ),
            models.CheckConstraint(
                condition=models.Q(
                    enrollment_closes_at__lte=models.F(
                        "start_date"
                    )
                ),
                name="cycle_enrollment_before_start"
            ),
            models.CheckConstraint(
                condition=models.Q(
                    start_date__lt=models.F("end_date")
                ),
                name="cycle_start_before_end"
            ),
        ]

        ordering = ["-start_date"]

    def clean(self):
        super().clean()

        errors = {}

        if (
            self.enrollment_opens_at
            and self.enrollment_closes_at
            and self.enrollment_opens_at >= self.enrollment_closes_at
        ):
            errors["enrollment_closes_at"] = (
                "Enrolment closing must be after enrolment opening."
            )

        if (
            self.enrollment_closes_at
            and self.start_date
            and self.enrollment_closes_at > self.start_date
        ):
            errors["start_date"] = (
                "The cycle must start after enrolment closes."
            )

        if (
            self.start_date
            and self.end_date
            and self.start_date >= self.end_date
        ):
            errors["end_date"] = (
                "The cycle end date must be after its start date."
            )

        if errors:
            raise ValidationError(errors)

    @property
    def is_enrollment_open(self):
        now = timezone.now()

        return (
            self.status == self.Status.OPEN
            and self.enrollment_opens_at <= now
            and now < self.enrollment_closes_at
        )

    def __str__(self):
        return f"{self.name} - {self.package.name}"


from django.conf import settings
from django.db import models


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
