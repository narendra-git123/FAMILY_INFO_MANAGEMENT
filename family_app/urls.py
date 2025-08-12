
from django.urls import path, include
from rest_framework.routers import DefaultRouter 
from family_app.views import HouseViewSet, ChildViewSet,index 

router=DefaultRouter()
router.register(r'houses',HouseViewSet)
router.register(r'children',ChildViewSet)

urlpatterns = [
    path('', index, name='index'),             # Serve index.html on base URL
    path('', include(router.urls))             # Include API routes
]


