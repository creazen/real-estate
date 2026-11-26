from django.urls import path

from .views import WebsiteServiceSettingsView


urlpatterns = [
    path(
        "services/",
        WebsiteServiceSettingsView.as_view(),
        name="website-service-settings",
    ),
]