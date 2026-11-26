from django.contrib import admin

from .models import (
    PropertySaleRequest,
    PropertySearchRequest,
)


@admin.register(PropertySaleRequest)
class PropertySaleRequestAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "client_name",
        "phone",
        "property",
        "status",
        "assigned_to",
        "created_at",
    )

    list_filter = (
        "status",
        "created_at",
    )

    search_fields = (
        "client_name",
        "phone",
        "current_area",
    )

    list_select_related = (
        "property",
        "assigned_to",
    )


@admin.register(PropertySearchRequest)
class PropertySearchRequestAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "client_name",
        "phone",
        "property_type",
        "budget",
        "status",
        "assigned_to",
        "created_at",
    )

    list_filter = (
        "status",
        "property_type",
        "created_at",
    )

    search_fields = (
        "client_name",
        "phone",
        "current_area",
        "desired_area",
    )

    list_select_related = (
        "assigned_to",
    )