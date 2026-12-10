from django.core.serializers import serialize
from django.shortcuts import render
from rest_framework import permissions, status
from rest_framework.authentication import SessionAuthentication
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import State, LGA
from .serializers import StateSerializer, LGASerializer


class StateView(APIView):
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    authentication_classes = [SessionAuthentication]
    def get(self, request):
        states = State.objects.all()
        if not states.exists():
            return Response({
                "message":"States data not found",
            }, status=status.HTTP_404_NOT_FOUND)

        serializer = StateSerializer(states, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

class LGAView(APIView):
    def get(self, request):
        lgas = LGA.objects.all()
        if not lgas.exists():
            return Response({
                "message":"States data not found",
            }, status=status.HTTP_404_NOT_FOUND)

        serializer = LGASerializer(lgas, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)

