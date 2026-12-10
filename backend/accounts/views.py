from django.http import JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.csrf import ensure_csrf_cookie
from rest_framework.generics import RetrieveAPIView
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView

from .serializers import CurrentUserSerializer

@ensure_csrf_cookie
def csrf_cookie(request):
    """Set a CSRF cookie for the browser SPA before its first write request."""
    return JsonResponse({"csrfToken": get_token(request)})


class CurrentUserView(RetrieveAPIView):
    """Return the authenticated user's basic account details."""

    permission_classes = (IsAuthenticated,)
    serializer_class = CurrentUserSerializer

    def get_object(self):
        return self.request.user
