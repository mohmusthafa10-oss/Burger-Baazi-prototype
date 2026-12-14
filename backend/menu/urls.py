from django.urls import path
from .views import PublicMenuList,PublicMenuDetail,AdminIngredientList,AdminIngredientDetail
urlpatterns=[path("menu/",PublicMenuList.as_view()),path("menu/<slug:slug>/",PublicMenuDetail.as_view()),path("admin/ingredients/",AdminIngredientList.as_view()),path("admin/ingredients/<int:pk>/",AdminIngredientDetail.as_view())]
