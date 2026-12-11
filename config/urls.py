"""
URL configuration for config project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.2/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from django.urls import path, include
from rest_framework import routers

from django.views.generic import RedirectView  # Adicione esta linha
from catalogo.views import CatalogoListCreate,CatalogoDetail ,buscar_resposta

router = routers.DefaultRouter()
router.register(r'catalogo', CatalogoListCreate)

admin.site.site_header = "FixMap - Administração"
admin.site.site_title = "Portal FixMap"
admin.site.index_title = "Bem-vindo ao Painel de Controle Django do FixMap"

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', RedirectView.as_view(url='/admin/', permanent=False)),
    path('api/catalogo/', CatalogoListCreate.as_view(), name='catalogo-list'),
    path('api/catalogo/<int:pk>/', CatalogoDetail.as_view(),name='catalogo-detail'),
    path('api/buscar-resposta/', buscar_resposta, name='buscar-resposta'),
]
