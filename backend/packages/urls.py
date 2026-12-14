from .views import PackageViewSet
from rest_framework import routers

router = routers.SimpleRouter()

router.register(r"", PackageViewSet, basename="packages")
urlpatterns = router.urls