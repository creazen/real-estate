from django.urls import path

from .views import (
    SaleRequestDetailView,
    SaleRequestListView,
    SearchRequestDetailView,
    SearchRequestListView,
)


urlpatterns = [
    path(
        "sale/",
        SaleRequestListView.as_view(),
        name="sale-request-list",
    ),
    path(
        "sale/<int:pk>/",
        SaleRequestDetailView.as_view(),
        name="sale-request-detail",
    ),
    path(
        "search/",
        SearchRequestListView.as_view(),
        name="search-request-list",
    ),
    path(
        "search/<int:pk>/",
        SearchRequestDetailView.as_view(),
        name="search-request-detail",
    ),
]