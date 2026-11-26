from django.contrib.auth import get_user_model
from rest_framework import serializers

from .models import Role,Invitation


User = get_user_model()


class RoleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Role
        fields = (
            "id",
            "name",
            "permissions",
        )


class UserSerializer(serializers.ModelSerializer):
    role = RoleSerializer(read_only=True)

    class Meta:
        model = User
        fields = (
            "id",
            "username",
            "email",
            "role",
            "is_staff",
            "is_active",
        )


class UserCreateSerializer(serializers.Serializer):
    username = serializers.CharField(max_length=150)
    password = serializers.CharField(
        write_only=True,
        min_length=8,
    )
    email = serializers.EmailField(
        required=False,
        allow_blank=True,
    )
    role_id = serializers.IntegerField(
        required=False,
        allow_null=True,
    )
    is_staff = serializers.BooleanField(default=False)

    def validate_role_id(self, value):
        if value is None:
            return value

        if not Role.objects.filter(pk=value).exists():
            raise serializers.ValidationError(
                "Role does not exist."
            )

        return value

class PasswordResetRequestSerializer(serializers.Serializer):
    email = serializers.EmailField()

class PasswordResetConfirmSerializer(serializers.Serializer):
    uid = serializers.CharField()
    token = serializers.CharField()
    new_password = serializers.CharField(
        write_only=True,
        min_length=8,
    )


class InvitationCreateSerializer(serializers.Serializer):
    email = serializers.EmailField()

    role_id = serializers.IntegerField()

    expires_in_hours = serializers.IntegerField(
        required=False,
        min_value=1,
        max_value=168,
        default=48,
    )

    def validate_role_id(self, value):
        if not Role.objects.filter(pk=value).exists():
            raise serializers.ValidationError(
                "Role does not exist."
            )

        return value

class InvitationSerializer(serializers.ModelSerializer):
    role = RoleSerializer(read_only=True)

    class Meta:
        model = Invitation
        fields = (
            "id",
            "email",
            "role",
            "token",
            "expires_at",
            "used",
            "created_by",
            "created_at",
        )
        read_only_fields = (
            "id",
            "token",
            "expires_at",
            "used",
            "created_by",
            "created_at",
        )
class InvitationAcceptSerializer(serializers.Serializer):
    token = serializers.UUIDField()

    username = serializers.CharField(
        max_length=150
    )

    password = serializers.CharField(
        write_only=True,
        min_length=8,
    )