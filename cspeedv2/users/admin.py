# accounts/admin.py
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User
from django.utils.translation import gettext_lazy as _

class UserAdmin(BaseUserAdmin):
    # Admin panelinde listede gösterilecek alanlar
    list_display = ("email", "first_name", "last_name", "tckno", "is_staff", "is_active")
    list_filter = ("is_staff", "is_active", "is_superuser")

    # Kullanıcı detay sayfasında gösterilecek alanlar
    fieldsets = (
        (None, {"fields": ("email", "password")}),
        (_("Personal info"), {"fields": ("first_name", "last_name", "tckno")}),
        (_("Permissions"), {"fields": ("is_active", "is_staff", "is_superuser", "groups", "user_permissions")}),
        (_("Important dates"), {"fields": ("last_login",)}),
    )

    # Yeni kullanıcı oluştururken gösterilecek alanlar
    add_fieldsets = (
        (None, {
            "classes": ("wide",),
            "fields": ("email", "first_name", "last_name", "tckno", "password1", "password2", "is_staff", "is_active"),
        }),
    )

    search_fields = ("email", "first_name", "last_name", "tckno")
    ordering = ("email",)
    filter_horizontal = ("groups", "user_permissions",)

# Register the custom User model with this admin
admin.site.register(User, UserAdmin)
