from django.contrib import admin

from .models import Property, PropertyImage


@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "property_type",
        "area",
        "asking_price",
        "created_at",
    )

    list_filter = (
        "property_type",
    )

    search_fields = (
        "description",
    )


@admin.register(PropertyImage)
class PropertyImageAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "property",
        "created_at",
    )

    search_fields = (
        "property__description",
    )