from django.db import models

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