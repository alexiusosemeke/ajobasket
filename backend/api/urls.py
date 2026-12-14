from django.urls import path
from rest_framework import routers

from accounts.views import CurrentUserView, csrf_cookie
from packages.views import PackageCycleViewSet, PackageViewSet, PackageItemViewSet, FoodItemViewSet

router = routers.SimpleRouter()
router.register(r"package", PackageViewSet, basename="packages")
router.register(r"package-cycle", PackageCycleViewSet, basename="package-cycles")
router.register(r"package-item", PackageItemViewSet, basename="package-items")
router.register(r"food-item", FoodItemViewSet, basename="food-items")

urlpatterns = [
    path('csrf/', csrf_cookie, name='csrf-cookie'),
    path('me/', CurrentUserView.as_view(), name='current-user'),
    *router.urls,
]
