from .views import PackageViewSet
from rest_framework import routers

router = routers.SimpleRouter()

router.register(r"packages", PackageViewSet)
urlpatterns = router.urls