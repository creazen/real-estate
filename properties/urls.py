from django.urls import path

from .views import (
    GovernorateDetailView,
    GovernorateListView,
    PropertyDetailView,
    PropertyImageCreateView,
    PropertyImageDeleteView,
    PropertyListView,
)


urlpatterns = [
    path(
        "governorates/",
        GovernorateListView.as_view(),
        name="governorate-list",
    ),
    path(
        "governorates/<int:pk>/",
        GovernorateDetailView.as_view(),
        name="governorate-detail",
    ),

    path(
        "",
        PropertyListView.as_view(),
        name="property-list",
    ),
    path(
        "<int:pk>/",
        PropertyDetailView.as_view(),
        name="property-detail",
    ),

    path(
        "<int:property_pk>/images/",
        PropertyImageCreateView.as_view(),
        name="property-image-create",
    ),
    path(
        "<int:property_pk>/images/<int:image_pk>/",
        PropertyImageDeleteView.as_view(),
        name="property-image-delete",
    ),
]