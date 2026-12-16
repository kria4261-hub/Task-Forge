import uuid
from django.db import models
from django.conf import settings

class mainModel(models.Model):
    id= models.UUIDField(primary_key= True,
        editable=False,
        default=uuid.uuid4
        )
    title=models.CharField(max_length=200)
    desc= models.TextField()
    stats= models.BooleanField(default= False)
    dedline= models.DateField()
    owner= models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    def __str__(self):
        return self.title


class projModel(models.Model):
    id= models.UUIDField(default= uuid.uuid4, primary_key=True, editable=False)
    title= models.CharField(max_length=200)
    stats= models.BooleanField(default= False)
    dedline= models.DateField()
    owner= models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='owned_prj',)
    members= models.ManyToManyField(settings.AUTH_USER_MODEL, blank=True, related_name='shared_prj',)

    def __str__(self):
        return self.title

class TaskItem(models.Model):
    project = models.ForeignKey(projModel, on_delete=models.CASCADE)
    title= models.CharField(max_length=200)
    assign_to= models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)

    def __str__(self):
        return self.title