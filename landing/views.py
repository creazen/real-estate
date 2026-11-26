from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permission import CanManageLanding

from .serializers import LandingPageSettingsSerializer
from .service import LandingService


class LandingSettingsView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]

        return [CanManageLanding()]

    def get(self, request):
        settings = LandingService.get_settings()

        return Response(
            LandingPageSettingsSerializer(settings).data
        )

    def put(self, request):
        settings = LandingService.get_settings()

        serializer = LandingPageSettingsSerializer(
            settings,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(
            raise_exception=True
        )

        settings = LandingService.update_settings(
            settings,
            **serializer.validated_data,
        )

        return Response(
            LandingPageSettingsSerializer(settings).data
        )