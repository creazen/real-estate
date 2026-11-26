from django.contrib.auth import get_user_model
from django.db import transaction
from datetime import timedelta
from django.conf import settings

from .models import Role,Invitation
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail
from django.utils.http import urlsafe_base64_encode
from django.utils.encoding import force_bytes
from django.utils import timezone

User = get_user_model()


class RoleService:

    @staticmethod
    @transaction.atomic
    def create_role(name, permissions=None):
        return Role.objects.create(
            name=name,
            permissions=permissions or [],
        )

    @staticmethod
    def update_role(role, name=None, permissions=None):
        if name is not None:
            role.name = name

        if permissions is not None:
            role.permissions = permissions

        role.save(
            update_fields=[
                "name",
                "permissions",
            ]
        )

        return role

    @staticmethod
    def delete_role(role):
        role.delete()


class UserService:

    @staticmethod
    @transaction.atomic
    def create_user(
        username,
        password,
        email=None,
        role=None,
        is_staff=False,
    ):
        user = User(
            username=username,
            email=email or "",
            role=role,
            is_staff=is_staff,
        )

        user.set_password(password)
        user.save()

        return user

    @staticmethod
    def assign_role(user, role):
        user.role = role
        user.save(update_fields=["role"])

        return user

    @staticmethod
    def deactivate_user(user):
        user.is_active = False
        user.save(update_fields=["is_active"])

        return user

    @staticmethod
    def activate_user(user):
        user.is_active = True
        user.save(update_fields=["is_active"])

        return user


class PasswordResetService:

    @staticmethod
    def create_reset_token(*, user):
        uid = urlsafe_base64_encode(
            force_bytes(user.pk)
        )

        token = default_token_generator.make_token(user)

        return uid, token

    @staticmethod
    def verify_reset_token(*, user, token):
        return default_token_generator.check_token(
            user,
            token,
        )

    @staticmethod
    def send_reset_email(*, user, reset_url):
        send_mail(
            "Password Reset",
            (
                "You requested a password reset.\n\n"
                f"Reset your password using this link:\n"
                f"{reset_url}\n\n"
                "If you did not request this, "
                "you can ignore this email."
            ),
            None,
            [user.email],
            fail_silently=False,
        )


class InvitationService:

    @staticmethod
    @transaction.atomic
    def create_invitation(
        *,
        email,
        role,
        created_by,
        expires_in_hours=48,
    ):
        expires_at = (
            timezone.now()
            + timedelta(
                hours=expires_in_hours
            )
        )

        invitation = Invitation.objects.create(
            email=email,
            role=role,
            created_by=created_by,
            expires_at=expires_at,
        )

        return invitation

    @staticmethod
    def get_valid_invitation(*, token):
        invitation = (
            Invitation.objects
            .select_related("role")
            .filter(
                token=token,
                used=False,
            )
            .first()
        )

        if not invitation:
            return None

        if invitation.expires_at <= timezone.now():
            return None

        return invitation

    @staticmethod
    @transaction.atomic
    def use_invitation(*, invitation, username, password):
        invitation = (
            Invitation.objects
            .select_for_update()
            .select_related("role")
            .get(pk=invitation.pk)
        )

        if invitation.used:
            raise ValueError("Invitation has already been used.")

        if invitation.expires_at <= timezone.now():
            raise ValueError("Invitation has expired.")

        user = UserService.create_user(
            username=username,
            password=password,
            email=invitation.email,
            role=invitation.role,
        )

        invitation.used = True
        invitation.save(update_fields=["used"])

        return user
    @staticmethod
    def send_invitation_email(*, invitation):
        frontend_url = getattr(
            settings,
            "FRONTEND_URL",
            "http://localhost:5173",
        )

        invitation_url = (
            f"{frontend_url}/accept-invitation/"
            f"?token={invitation.token}"
        )

        send_mail(
            "You have been invited",
            (
                "You have been invited to join "
                "the real estate management system.\n\n"
                "Open the following link to create "
                "your account:\n\n"
                f"{invitation_url}\n\n"
                "This invitation will expire on:\n"
                f"{invitation.expires_at}\n\n"
                "If you did not expect this invitation, "
                "you can ignore this email."
            ),
            None,
            [invitation.email],
            fail_silently=False,
        )