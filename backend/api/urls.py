from django.urls import path

from accounts.views import CurrentUserView, csrf_cookie
from rest_framework import routers

from packages.views import PackageViewSet

router = routers.SimpleRouter()
router.register(r"packages", PackageViewSet, basename="package")

urlpatterns = [
    path('csrf/', csrf_cookie, name='csrf-cookie'),
    path('me/', CurrentUserView.as_view(), name='current-user'),
    *router.urls
]
