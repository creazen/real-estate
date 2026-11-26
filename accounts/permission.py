from rest_framework.permissions import BasePermission



class AllowPublicCreate(BasePermission):
    """
    يسمح للزائر غير المسجل بإنشاء الطلبات فقط.
    """
    def has_permission(self, request, view):
        return request.method == "POST"

class HasRolePermission(BasePermission):
    permission_key = None

    def has_permission(self, request, view):
        user = request.user

        if not user or not user.is_authenticated:
            return False

        if user.is_superuser:
            return True

        if not user.role:
            return False

        if not self.permission_key:
            return False

        return self.permission_key in user.role.permissions


class CanViewRequests(HasRolePermission):
    permission_key = "requests.view"


class CanManageRequests(HasRolePermission):
    permission_key = "requests.manage"


class CanManageUsers(HasRolePermission):
    permission_key = "users.manage"


class CanManageLanding(HasRolePermission):
    permission_key = "landing.manage"

class CanManageGovernorates(HasRolePermission):
    permission_key = "governorates.manage"