from rest_framework import serializers

from .models import (
    Property,
    PropertyImage,
    Governorate,
)


class PropertyImageSerializer(serializers.ModelSerializer):

    class Meta:
        model = PropertyImage
        fields = (
            "id",
            "image",
            "created_at",
        )


class PropertySerializer(serializers.ModelSerializer):

    images = PropertyImageSerializer(
        many=True,
        read_only=True,
    )

    governorate = serializers.StringRelatedField(
        read_only=True,
    )

    class Meta:
        model = Property
        fields = (
            "id",
            "property_type",
            "governorate",
            "location",
            "area",
            "description",
            "asking_price",
            "status",
            "images",
            "created_at",
            "updated_at",
        )


class GovernorateSerializer(serializers.ModelSerializer):

    class Meta:
        model = Governorate
        fields = (
            "id",
            "name",
        )