from django.db import transaction

from .models import (
    PropertySaleRequest,
    PropertySearchRequest,
)


class SaleRequestService:
    @staticmethod
    @transaction.atomic
    def create_request(
        client_name,
        client_age,
        phone,
        current_area,
        property,
        email=None,
        assigned_to=None,
    ):
        request = PropertySaleRequest.objects.create(
            client_name=client_name,
            client_age=client_age,
            phone=phone,
            current_area=current_area,
            email=email,
            property=property,
            assigned_to=assigned_to,
        )
        return request
    @staticmethod
    def update_status(request, status):
        request.status = status
        request.save(update_fields=["status"])

        return request

    @staticmethod
    def assign_request(request, user):
        request.assigned_to = user
        request.save(update_fields=["assigned_to"])

        return request


class SearchRequestService:

    @staticmethod
    @transaction.atomic
    def create_request(
        client_name,
        client_age,
        phone,
        current_area,
        property_type,
        desired_area,
        budget,
        required_specs="",
        notes="",
        assigned_to=None,
    ):
        return PropertySearchRequest.objects.create(
            client_name=client_name,
            client_age=client_age,
            phone=phone,
            current_area=current_area,
            property_type=property_type,
            desired_area=desired_area,
            budget=budget,
            required_specs=required_specs,
            notes=notes,
            assigned_to=assigned_to,
        )

    @staticmethod
    def update_status(request, status):
        request.status = status
        request.save(update_fields=["status"])

        return request

    @staticmethod
    def assign_request(request, user):
        request.assigned_to = user
        request.save(update_fields=["assigned_to"])

        return request