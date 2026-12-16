from django.contrib import admin
from .models import Package, PackageCycle, PackageItem, FoodItem
# Register your models here.


admin.site.register(model_or_iterable=[Package, PackageItem, PackageCycle, FoodItem])
