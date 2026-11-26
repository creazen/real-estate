from rest_framework import serializers

from .models import WebsiteServiceSettings


class WebsiteServiceSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = WebsiteServiceSettings
        fields = [
            "buying_enabled",
            "selling_enabled",
            "updated_at",
        ]
        read_only_fields = ["updated_at"]