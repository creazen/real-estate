from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404
from django.utils.encoding import force_str
from django.utils.http import urlsafe_base64_decode

from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Role, Invitation
from .permission import CanManageUsers
from .serializers import (
    RoleSerializer,
    UserCreateSerializer,
    UserSerializer,
    PasswordResetRequestSerializer,
    PasswordResetConfirmSerializer,
    InvitationCreateSerializer,
    InvitationSerializer,
    InvitationAcceptSerializer,
)
from .service import (
    RoleService,
    UserService,
    PasswordResetService,
    InvitationService,
)


User = get_user_model()


# ==========================================================
# Roles
# ==========================================================


class RoleListCreateView(APIView):
    permission_classes = [CanManageUsers]

    def get(self, request):
        roles = Role.objects.all()

        serializer = RoleSerializer(
            roles,
            many=True,
        )

        return Response(serializer.data)

    def post(self, request):
        serializer = RoleSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        role = RoleService.create_role(
            name=serializer.validated_data["name"],
            permissions=serializer.validated_data.get(
                "permissions",
                [],
            ),
        )

        return Response(
            RoleSerializer(role).data,
            status=status.HTTP_201_CREATED,
        )


class RoleDetailView(APIView):
    permission_classes = [CanManageUsers]

    def get(self, request, pk):
        role = get_object_or_404(
            Role,
            pk=pk,
        )

        return Response(
            RoleSerializer(role).data
        )

    def put(self, request, pk):
        role = get_object_or_404(
            Role,
            pk=pk,
        )

        serializer = RoleSerializer(
            role,
            data=request.data,
        )

        serializer.is_valid(
            raise_exception=True
        )

        role = RoleService.update_role(
            role=role,
            name=serializer.validated_data.get(
                "name"
            ),
            permissions=serializer.validated_data.get(
                "permissions"
            ),
        )

        return Response(
            RoleSerializer(role).data
        )

    def patch(self, request, pk):
        role = get_object_or_404(
            Role,
            pk=pk,
        )

        serializer = RoleSerializer(
            role,
            data=request.data,
            partial=True,
        )

        serializer.is_valid(
            raise_exception=True
        )

        role = RoleService.update_role(
            role=role,
            name=serializer.validated_data.get(
                "name"
            ),
            permissions=serializer.validated_data.get(
                "permissions"
            ),
        )

        return Response(
            RoleSerializer(role).data
        )

    def delete(self, request, pk):
        role = get_object_or_404(
            Role,
            pk=pk,
        )

        RoleService.delete_role(role)

        return Response(
            status=status.HTTP_204_NO_CONTENT
        )


# ==========================================================
# Users
# ==========================================================


class UserListCreateView(APIView):
    permission_classes = [CanManageUsers]

    def get(self, request):
        users = (
            User.objects
            .select_related("role")
            .all()
        )

        serializer = UserSerializer(
            users,
            many=True,
        )

        return Response(serializer.data)
    def post(self, request):
        serializer = UserCreateSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        role = None

        role_id = serializer.validated_data.get(
            "role_id"
        )

        if role_id:
            role = Role.objects.get(
                pk=role_id
            )

        user = UserService.create_user(
            username=serializer.validated_data[
                "username"
            ],
            password=serializer.validated_data[
                "password"
            ],
            email=serializer.validated_data.get(
                "email"
            ),
            role=role,
            is_staff=serializer.validated_data.get(
                "is_staff",
                False,
            ),
        )

        return Response(
            UserSerializer(user).data,
            status=status.HTTP_201_CREATED,
        )


class UserDetailView(APIView):
    permission_classes = [CanManageUsers]

    def get(self, request, pk):
        user = get_object_or_404(
            User.objects.select_related("role"),
            pk=pk,
        )

        return Response(
            UserSerializer(user).data
        )


class UserEditView(APIView):
    permission_classes = [CanManageUsers]

    def patch(self, request, pk):
        user = get_object_or_404(
            User,
            pk=pk,
        )

        serializer = UserCreateSerializer(
            data=request.data,
            partial=True,
        )

        serializer.is_valid(
            raise_exception=True
        )

        data = serializer.validated_data

        if "username" in data:
            username = data["username"]

            if (
                User.objects
                .filter(username=username)
                .exclude(pk=user.pk)
                .exists()
            ):
                return Response(
                    {
                        "detail": (
                            "Username already exists."
                        )
                    },
                    status=status.HTTP_400_BAD_REQUEST,
                )

            user.username = username

        if "email" in data:
            user.email = data["email"]

        if "is_staff" in data:
            user.is_staff = data["is_staff"]

        if "role_id" in data:
            role_id = data["role_id"]

            if role_id is None:
                UserService.assign_role(
                    user,
                    None,
                )
            else:
                role = get_object_or_404(
                    Role,
                    pk=role_id,
                )

                UserService.assign_role(
                    user,
                    role,
                )

        if "password" in data:
            user.set_password(
                data["password"]
            )

        user.save()

        user = (
            User.objects
            .select_related("role")
            .get(pk=user.pk)
        )

        return Response(
            UserSerializer(user).data
        )


class UserDeleteView(APIView):
    permission_classes = [CanManageUsers]

    def delete(self, request, pk):
        user = get_object_or_404(
            User,
            pk=pk,
        )

        if user.pk == request.user.pk:
            return Response(
                {
                    "detail": (
                        "You cannot deactivate "
                        "your own account."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        UserService.deactivate_user(user)

        return Response(
            {
                "detail": (
                    "User has been deactivated successfully."
                )
            },
            status=status.HTTP_200_OK,
        )


# ==========================================================
# Password Reset
# ==========================================================
class PasswordResetRequestView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = PasswordResetRequestSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        email = serializer.validated_data["email"]

        user = User.objects.filter(
            email=email,
            is_active=True,
        ).first()

        if user and user.email:
            uid, token = (
                PasswordResetService.create_reset_token(
                    user=user
                )
            )

            reset_url = (
                "http://localhost:5173/admin/reset-password/"
                f"?uid={uid}&token={token}"
            )

            PasswordResetService.send_reset_email(
                user=user,
                reset_url=reset_url,
            )

        return Response(
            {
                "detail": (
                    "If an account exists with this email, "
                    "a password reset link has been sent."
                )
            },
            status=status.HTTP_200_OK,
        )


class PasswordResetConfirmView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = PasswordResetConfirmSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        uid = serializer.validated_data["uid"]
        token = serializer.validated_data["token"]
        new_password = serializer.validated_data[
            "new_password"
        ]

        try:
            user_id = force_str(
                urlsafe_base64_decode(uid)
            )

            user = User.objects.get(
                pk=user_id,
                is_active=True,
            )

        except (
            TypeError,
            ValueError,
            OverflowError,
            User.DoesNotExist,
        ):
            return Response(
                {
                    "detail": (
                        "Invalid password reset link."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        if not PasswordResetService.verify_reset_token(
            user=user,
            token=token,
        ):
            return Response(
                {
                    "detail": (
                        "Invalid or expired "
                        "password reset link."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        user.set_password(new_password)

        user.save(
            update_fields=["password"]
        )

        return Response(
            {
                "detail": (
                    "Password has been reset successfully."
                )
            },
            status=status.HTTP_200_OK,
        )


# ==========================================================
# Invitations
# ==========================================================


class InvitationListCreateView(APIView):
    permission_classes = [CanManageUsers]

    def get(self, request):
        invitations = (
            Invitation.objects
            .select_related("role", "created_by")
            .order_by("-created_at")
        )

        serializer = InvitationSerializer(
            invitations,
            many=True,
        )

        return Response(serializer.data)

    def post(self, request):
        serializer = InvitationCreateSerializer(
            data=request.data
        )

        if not serializer.is_valid():
            print("INVITATION VALIDATION ERROR:")
            print(serializer.errors)

            return Response(
                serializer.errors,
                status=status.HTTP_400_BAD_REQUEST,
            )

        role = Role.objects.get(
            pk=serializer.validated_data["role_id"]
        )
        invitation = InvitationService.create_invitation(
            email=serializer.validated_data["email"],
            role=role,
            created_by=request.user,
            expires_in_hours=serializer.validated_data[
                "expires_in_hours"
            ],
        )

        InvitationService.send_invitation_email(
            invitation=invitation
        )

        return Response(
            InvitationSerializer(invitation).data,
            status=status.HTTP_201_CREATED,
        )


class InvitationDetailView(APIView):
    permission_classes = [AllowAny]

    def get(self, request, token):
        invitation = (
            InvitationService.get_valid_invitation(
                token=token
            )
        )

        if not invitation:
            return Response(
                {
                    "detail": (
                        "Invalid or expired invitation."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        return Response(
            {
                "email": invitation.email,
                "role": invitation.role.name,
                "expires_at": invitation.expires_at,
            }
        )


class InvitationAcceptView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = InvitationAcceptSerializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        invitation = (
            InvitationService.get_valid_invitation(
                token=serializer.validated_data[
                    "token"
                ]
            )
        )

        if not invitation:
            return Response(
                {
                    "detail": (
                        "Invalid or expired invitation."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        username = serializer.validated_data[
            "username"
        ]

        if User.objects.filter(
            username=username
        ).exists():
            return Response(
                {
                    "detail": (
                        "Username already exists."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        if User.objects.filter(
            email__iexact=invitation.email
        ).exists():
            return Response(
                {
                    "detail": (
                        "An account with this email "
                        "already exists."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        user = InvitationService.use_invitation(
            invitation=invitation,
            username=username,
            password=serializer.validated_data[
                "password"
            ],
        )

        return Response(
            {
                "detail": (
                    "Account created successfully."
                ),
                "user": UserSerializer(user).data,
            },
            status=status.HTTP_201_CREATED,
        )