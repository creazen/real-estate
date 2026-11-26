from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import WebsiteServiceSettingsSerializer
from .services import WebsiteService


class WebsiteServiceSettingsView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]

        return [IsAuthenticated()]

    def get(self, request):
        settings = WebsiteService.get_settings()
        serializer = WebsiteServiceSettingsSerializer(settings)

        return Response(serializer.data)

    def put(self, request):
        serializer = WebsiteServiceSettingsSerializer(
            data=request.data
        )

        serializer.is_valid(raise_exception=True)

        settings = WebsiteService.update_settings(
            buying_enabled=serializer.validated_data["buying_enabled"],
            selling_enabled=serializer.validated_data["selling_enabled"],
        )

        return Response(
            WebsiteServiceSettingsSerializer(settings).data
        )