from rest_framework import serializers
from . models import mainModel, projModel, TaskItem

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model= mainModel
        fields=["id", "title","desc","stats","dedline"]

class ProjectSerializer(serializers.ModelSerializer):
    class Meta:
        model=projModel
        fields= ["id", "title","stats","dedline"]

    def get_is_owner(self, project):
        return project.owner == self.context['request'].user

class TaskItemSerializer(serializers.ModelSerializer):
    class Meta:
        model= TaskItem
        fields= ['id', 'title']