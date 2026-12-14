from django.contrib import admin
from .models import Ingredient,MenuItem,MenuVariant
class MenuVariantInline(admin.TabularInline):
 model=MenuVariant
 extra=0
@admin.register(MenuItem)
class MenuItemAdmin(admin.ModelAdmin):
 list_display=("name","is_available","display_order","updated_at")
 list_filter=("is_available",)
 search_fields=("name","description")
 prepopulated_fields={"slug":("name",)}
 filter_horizontal=("ingredients",)
 inlines=[MenuVariantInline]
 fields=("name","slug","description","image","tag","ingredients","is_available","display_order")
@admin.register(Ingredient)
class IngredientAdmin(admin.ModelAdmin):
 list_display=("name","description")
 search_fields=("name",)
admin.site.site_header="Burger Baazi Menu Admin"
admin.site.site_title="Burger Baazi Admin"
admin.site.index_title="Manage menu items and ingredients"
