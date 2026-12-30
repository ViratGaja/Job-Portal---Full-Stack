from rest_framework.permissions import BasePermission, SAFE_METHODS

class IsAdminOrReadOnly(BasePermission):#basepermission - build in base class for write custom access rules
    """
    - Anyone (or logged-in users) can READ (GET, HEAD, OPTIONS).
    - Only Admin users (is_staff=True) can WRITE (POST, PUT, PATCH, DELETE).
    """
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)