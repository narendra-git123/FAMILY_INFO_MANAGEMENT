from django.db import models

class House(models.Model):
    house_number = models.CharField(max_length=20)
    village = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=15)
    
    father_name = models.CharField(max_length=100)
    father_age = models.IntegerField()  
    
    mother_name = models.CharField(max_length=100)
    mother_age = models.IntegerField()

    def __str__(self):
        return f"House {self.house_number} {self.village} {self.phone_number}"
    
class Child(models.Model):
    house = models.ForeignKey(House, on_delete=models.CASCADE,related_name='children')
    name = models.CharField(max_length=100)
    age = models.IntegerField()

    def __str__(self):
        return f"{self.name}"