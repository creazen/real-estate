from django.contrib import admin
from django.urls import include, path

from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path("admin/", admin.site.urls),

    

    path(
        "api/accounts/",
        include("accounts.urls"),
    ),
    path(
        "api/properties/",
        include("properties.urls"),
    ),
    path(
        "api/requests/",
        include("request.urls"),
    ),
    path(
        "api/landing/",
        include("landing.urls"),
    ),
    path("api/dashboard/", include("dashboard.urls")),
]






urlpatterns += static(
    settings.MEDIA_URL,
    document_root=settings.MEDIA_ROOT,
)