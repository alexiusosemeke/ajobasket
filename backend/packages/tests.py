from django.test import TestCase
from .models import Package
from .serializers import PackageSerializer
# Create your tests here.

class PackageTest(TestCase):

    def test_package_model_exists(self):
        package = Package.objects.create(duration=Package.Duration.THREE_MONTHS, name="2027 Package")
        self.assertTrue(Package.objects.filter(pk=package.pk).exists())
