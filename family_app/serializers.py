from rest_framework import serializers
from family_app.models import House, Child
class ChildSerializer(serializers.ModelSerializer):
    class Meta:
        model = Child
        fields = ['id', 'name', 'age', 'house']

class HouseSerializer(serializers.ModelSerializer):
    children = ChildSerializer(many=True, read_only=True)  # reverse relation

    class Meta:
        model = House
        fields = [
            'id',
            'house_number',
            'village',
            'phone_number',
            'father_name',
            'father_age',
            'mother_name',
            'mother_age',
            'children',  # show all related children
        ]
        











        
