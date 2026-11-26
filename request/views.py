from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.parsers import FormParser, MultiPartParser, JSONParser
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.permission import (
    AllowPublicCreate,
    CanManageRequests,
    CanViewRequests,
)

from properties.models import Property

from .models import (
    PropertySaleRequest,
    PropertySearchRequest,
)

from .serializers import (
    PropertySaleRequestSerializer,
    PropertySearchRequestSerializer,
)

from .service import (
    SaleRequestService,
    SearchRequestService,
)

User = get_user_model()


class SaleRequestListView(APIView):
    parser_classes = (MultiPartParser, FormParser, JSONParser)

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewRequests()]

        if self.request.method == "POST":
            return [AllowPublicCreate()]

        return [CanManageRequests()]

    def get(self, request):
        requests = (
            PropertySaleRequest.objects
            .select_related("property", "assigned_to")
            .prefetch_related("property__images")
            .all()
        )

        serializer = PropertySaleRequestSerializer(
            requests,
            many=True,
        )

        return Response(serializer.data)

    def post(self, request):
        property_id = request.data.get("property_id")

        property_instance = get_object_or_404(
            Property,
            pk=property_id,
            status="available",
        )

        request_instance = SaleRequestService.create_request(
            client_name=request.data.get("client_name"),
            client_age=request.data.get("client_age"),
            phone=request.data.get("phone"),
            current_area=request.data.get("current_area"),
            email=request.data.get("email"),
            property=property_instance,
            assigned_to=None,
        )

        return Response(
            PropertySaleRequestSerializer(request_instance).data,
            status=status.HTTP_201_CREATED,
        )


class SaleRequestDetailView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewRequests()]

        return [CanManageRequests()]

    def get(self, request, pk):
        request_instance = get_object_or_404(
            PropertySaleRequest.objects
            .select_related("property", "assigned_to")
            .prefetch_related("property__images"),
            pk=pk,
        )

        return Response(
            PropertySaleRequestSerializer(request_instance).data
        )

    def patch(self, request, pk):
        request_instance = get_object_or_404(
            PropertySaleRequest,
            pk=pk,
        )

        if "status" in request.data:
            request_instance = SaleRequestService.update_status(
                request_instance,
                request.data["status"],
            )

        if "assigned_to" in request.data:
            user = get_object_or_404(
                User,
                pk=request.data["assigned_to"],
            )

            request_instance = SaleRequestService.assign_request(
                request_instance,
                user,
            )

        return Response(
            PropertySaleRequestSerializer(request_instance).data
        )


class SearchRequestListView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewRequests()]

        if self.request.method == "POST":
            return [AllowPublicCreate()]

        return [CanManageRequests()]

    def get(self, request):
        requests = (
            PropertySearchRequest.objects
            .select_related("assigned_to")
            .all()
        )

        serializer = PropertySearchRequestSerializer(
            requests,
            many=True,
        )

        return Response(serializer.data)
    def post(self, request):
        request_instance = SearchRequestService.create_request(
            client_name=request.data.get("client_name"),
            client_age=request.data.get("client_age"),
            phone=request.data.get("phone"),
            current_area=request.data.get("current_area"),
            property_type=request.data.get("property_type"),
            desired_area=request.data.get("desired_area"),
            budget=request.data.get("budget"),
            required_specs=request.data.get(
                "required_specs",
                "",
            ),
            notes=request.data.get(
                "notes",
                "",
            ),
            assigned_to=None,
        )

        return Response(
            PropertySearchRequestSerializer(request_instance).data,
            status=status.HTTP_201_CREATED,
        )


class SearchRequestDetailView(APIView):

    def get_permissions(self):
        if self.request.method == "GET":
            return [CanViewRequests()]

        return [CanManageRequests()]

    def get(self, request, pk):
        request_instance = get_object_or_404(
            PropertySearchRequest.objects
            .select_related("assigned_to"),
            pk=pk,
        )

        return Response(
            PropertySearchRequestSerializer(request_instance).data
        )

    def patch(self, request, pk):
        request_instance = get_object_or_404(
            PropertySearchRequest,
            pk=pk,
        )

        if "status" in request.data:
            request_instance = SearchRequestService.update_status(
                request_instance,
                request.data["status"],
            )

        if "assigned_to" in request.data:
            user = get_object_or_404(
                User,
                pk=request.data["assigned_to"],
            )

            request_instance = SearchRequestService.assign_request(
                request_instance,
                user,
            )

        return Response(
            PropertySearchRequestSerializer(request_instance).data
        )