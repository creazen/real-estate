from django.core.exceptions import ValidationError
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.parsers import FormParser, MultiPartParser
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permission import (
    CanManageGovernorates,
    CanManageRequests,
)

from .models import (
    Property,
    PropertyImage,
    Governorate,
)
from .serializers import (
    PropertySerializer,
    PropertyImageSerializer,
    GovernorateSerializer,
)
from .service import PropertyService


class PropertyListView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]

        return [CanManageRequests()]

    def get(self, request):
        properties = (
            Property.objects
            .select_related("governorate")
            .prefetch_related("images")
            .filter(status="available")
        )

        serializer = PropertySerializer(
            properties,
            many=True,
        )

        return Response(serializer.data)

    def post(self, request):
        governorate = get_object_or_404(
            Governorate,
            pk=request.data.get("governorate"),
            is_active=True,
        )

        property_instance = PropertyService.create_property(
            property_type=request.data.get(
                "property_type"
            ),
            governorate=governorate,
            location=request.data.get(
                "location"
            ),
            area=request.data.get(
                "area"
            ),
            description=request.data.get(
                "description"
            ),
            asking_price=request.data.get(
                "asking_price"
            ),
            status=request.data.get(
                "status",
                "available",
            ),
        )

        return Response(
            PropertySerializer(
                property_instance
            ).data,
            status=status.HTTP_201_CREATED,
        )


class PropertyDetailView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]

        return [CanManageRequests()]

    def get(self, request, pk):
        property_instance = get_object_or_404(
            Property.objects
            .select_related("governorate")
            .prefetch_related("images"),
            pk=pk,
            status="available",
        )

        return Response(
            PropertySerializer(
                property_instance
            ).data
        )

    def put(self, request, pk):
        property_instance = get_object_or_404(
            Property,
            pk=pk,
        )

        governorate_id = request.data.get(
            "governorate"
        )

        governorate = None

        if governorate_id is not None:
            governorate = get_object_or_404(
                Governorate,
                pk=governorate_id,
                is_active=True,
            )

        property_instance = PropertyService.update_property(
            property=property_instance,
            property_type=request.data.get(
                "property_type"
            ),
            governorate=governorate,
            location=request.data.get(
                "location"
            ),
            area=request.data.get(
                "area"
            ),
            description=request.data.get(
                "description"
            ),
            asking_price=request.data.get(
                "asking_price"
            ),
            status=request.data.get(
                "status"
            ),
        )

        return Response(
            PropertySerializer(
                property_instance
            ).data
        )

    def delete(self, request, pk):
        property_instance = get_object_or_404(
            Property,
            pk=pk,
        )
        PropertyService.delete_property(
            property_instance
        )

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )


class PropertyImageCreateView(APIView):
    permission_classes = [CanManageRequests]

    parser_classes = [
        MultiPartParser,
        FormParser,
    ]

    def post(self, request, property_pk):
        property_instance = get_object_or_404(
            Property,
            pk=property_pk,
        )

        image = request.FILES.get("image")

        if not image:
            return Response(
                {
                    "detail": "Image is required."
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            property_image = PropertyService.add_image(
                property=property_instance,
                image=image,
            )

        except ValidationError as exc:
            return Response(
                {
                    "detail": exc.message,
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            PropertyImageSerializer(
                property_image
            ).data,
            status=status.HTTP_201_CREATED,
        )


class PropertyImageDeleteView(APIView):
    permission_classes = [CanManageRequests]

    def delete(
        self,
        request,
        property_pk,
        image_pk,
    ):
        property_image = get_object_or_404(
            PropertyImage,
            pk=image_pk,
            property_id=property_pk,
        )

        PropertyService.delete_image(
            property_image
        )

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )


class GovernorateListView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [AllowAny()]

        return [CanManageGovernorates()]

    def get(self, request):
        governorates = Governorate.objects.filter(
            is_active=True
        ).order_by("name")

        serializer = GovernorateSerializer(
            governorates,
            many=True,
        )

        return Response(serializer.data)

    def post(self, request):
        serializer = GovernorateSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        governorate = serializer.save()

        return Response(
            GovernorateSerializer(
                governorate
            ).data,
            status=status.HTTP_201_CREATED,
        )


class GovernorateDetailView(APIView):

    permission_classes = [CanManageGovernorates]

    def get(self, request, pk):
        governorate = get_object_or_404(
            Governorate,
            pk=pk,
        )

        return Response(
            GovernorateSerializer(
                governorate
            ).data
        )

    def put(self, request, pk):
        governorate = get_object_or_404(
            Governorate,
            pk=pk,
        )

        serializer = GovernorateSerializer(
            governorate,
            data=request.data,
        )

        serializer.is_valid(
            raise_exception=True
        )

        governorate = serializer.save()

        return Response(
            GovernorateSerializer(
                governorate
            ).data
        )

    def patch(self, request, pk):
        governorate = get_object_or_404(
            Governorate,
            pk=pk,
        )

        serializer = GovernorateSerializer(
            governorate,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(
            raise_exception=True
        )

        governorate = serializer.save()

        return Response(
            GovernorateSerializer(
                governorate
            ).data
        )

    def delete(self, request, pk):
        governorate = get_object_or_404(
            Governorate,
            pk=pk,
        )

        governorate.delete()
        return Response(
            status=status.HTTP_204_NO_CONTENT
        )