from django.shortcuts import render

from rest_framework import viewsets
from family_app.models import House, Child
from family_app.serializers import ChildSerializer, HouseSerializer

class HouseViewSet(viewsets.ModelViewSet):
    queryset=House.objects.all()            #getting models data from database which is written inside models.py
    serializer_class=HouseSerializer        # getting HouseSerializer data from serializers.py convert into json and vice versa

class ChildViewSet(viewsets.ModelViewSet):
    queryset=Child.objects.all()
    serializer_class=ChildSerializer

def index (request):
    return render (request,'index.html')



