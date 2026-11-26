from rest_framework import serializers

from .models import PropertySaleRequest, PropertySearchRequest
from properties.serializers import PropertySerializer


class PropertySaleRequestSerializer(serializers.ModelSerializer):
    property = PropertySerializer(read_only=True)
    assigned_to = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = PropertySaleRequest
        fields = (
            "id",
            "client_name",
            "email",
            "client_age",
            "phone",
            "current_area",
            "governorate",
            "property",
            "status",
            "assigned_to",
            "created_at",
            "updated_at",
        )

class PropertySearchRequestSerializer(serializers.ModelSerializer):
    assigned_to = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = PropertySearchRequest
        fields = (
                "id",
                "client_name",
                "email",
                "client_age",
                "phone",
                "current_area",
                "governorate",
                "property_type",
                "desired_area",
                "budget",
                "required_specs",
                "notes",
                "status",
                "assigned_to",
                "created_at",
                "updated_at",
            )