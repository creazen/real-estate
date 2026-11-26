from django.urls import path

from .views import (
    RoleListCreateView,
    RoleDetailView,

    UserListCreateView,
    UserDetailView,
    UserEditView,
    UserDeleteView,

    PasswordResetRequestView,
    PasswordResetConfirmView,

    InvitationListCreateView,
    InvitationDetailView,
    InvitationAcceptView,
)

from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)


urlpatterns = [
    path(
        "token/",
        TokenObtainPairView.as_view(),
        name="token_obtain_pair",
    ),

    path(
        "token/refresh/",
        TokenRefreshView.as_view(),
        name="token_refresh",
    ),

    # =========================
    # Roles
    # =========================

    path(
        "roles/",
        RoleListCreateView.as_view(),
        name="role-list-create",
    ),

    path(
        "roles/<int:pk>/",
        RoleDetailView.as_view(),
        name="role-detail",
    ),

    # =========================
    # Users
    # =========================

    path(
        "users/",
        UserListCreateView.as_view(),
        name="user-list-create",
    ),

    path(
        "users/<int:pk>/",
        UserDetailView.as_view(),
        name="user-detail",
    ),

    path(
        "users/<int:pk>/edit/",
        UserEditView.as_view(),
        name="user-edit",
    ),

    path(
        "users/<int:pk>/delete/",
        UserDeleteView.as_view(),
        name="user-delete",
    ),

    # =========================
    # Password Reset
    # =========================

    path(
        "password-reset/",
        PasswordResetRequestView.as_view(),
        name="password-reset",
    ),

    path(
        "password-reset/confirm/",
        PasswordResetConfirmView.as_view(),
        name="password-reset-confirm",
    ),

    # =========================
    # Invitations
    # =========================

    path(
        "invitations/",
        InvitationListCreateView.as_view(),
        name="invitation-list-create",
    ),

    path(
        "invitations/<uuid:token>/",
        InvitationDetailView.as_view(),
        name="invitation-detail",
    ),

    path(
        "invitations/accept/",
        InvitationAcceptView.as_view(),
        name="invitation-accept",
    ),
]