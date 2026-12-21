from accounts.views import CurrentUserView, csrf_cookie
from django.urls import include, path
from packages.views import (
    FoodItemViewSet,
    PackageCycleViewSet,
    PackageItemViewSet,
    PackageViewSet,
)
from subscriptions.views import CreateFoodPlanView, ListFoodPlanView
from rest_framework import routers

router = routers.SimpleRouter()
router.register(r"package", PackageViewSet, basename="packages")
router.register(r"package-cycle", PackageCycleViewSet, basename="package-cycles")
router.register(r"package-item", PackageItemViewSet, basename="package-items")
router.register(r"food-item", FoodItemViewSet, basename="food-items")

urlpatterns = [
    path("csrf/", csrf_cookie, name="csrf-cookie"),
    path("me/", CurrentUserView.as_view(), name="current-user"),
    path("food-plan/join/", view=CreateFoodPlanView.as_view(), name="create-food-plan"),
    path("subscriptions/", view=ListFoodPlanView.as_view(), name="user-subscriptions"),
    *router.urls,
]
