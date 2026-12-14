from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from . models import mainModel, projModel
from django.contrib.auth import get_user_model
from . serializers import TaskSerializer, ProjectSerializer
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from django.db.models import Q

class ListTask(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request):
        task=mainModel.objects.filter(owner=self.request.user)
        serializer= TaskSerializer(task, many=True)
        return Response(serializer.data)
    
    def post(self,request):
        serializer=TaskSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(owner=self.request.user)
            return Response(serializer.data, status= status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class DetailTask(APIView):
    permission_classes = [IsAuthenticated]
    def get(self,request,pk):
        task= get_object_or_404(mainModel, pk=pk)
        serializer= TaskSerializer(task)
        return Response(serializer.data)

    def put (self, request, pk):
        tsk= get_object_or_404(mainModel, pk=pk)
        serializer= TaskSerializer(tsk, data=request.data)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def patch (self, request, pk):
        tsk= get_object_or_404(mainModel, pk=pk)
        serializer= TaskSerializer(tsk, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        tsk= get_object_or_404(mainModel, pk=pk)
        tsk.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


def user_project(user):
    return projModel.objects.filter(Q(owner= user) | Q(members= user)).distinct()

class projectList(APIView):
    permission_classes = [IsAuthenticated]

    serializer_class= ProjectSerializer
    permission_classes= [IsAuthenticated]
    def get(self, request):
        prj= projModel.objects.filter(owner=self.request.user)
        serializer= ProjectSerializer(user_project(request.user),many=True)
        return Response(serializer.data)

    def post(self, request):
        serializer= ProjectSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(owner=self.request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class projectDetail(APIView):
    permission_classes = [IsAuthenticated]
    def get(self, request, pk):
        prj= get_object_or_404(projModel, pk=pk, owner=request.user)
        serializer=ProjectSerializer(prj)
        return Response(serializer.data)

    def patch(self, request, pk):
        prj=get_object_or_404(projModel, pk=pk, owner=request.user)
        serializer= ProjectSerializer(prj, data=request.data, partial=True)

        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def delete(self, request, pk):
        prj= get_object_or_404(projModel, pk=pk, owner=request.user)
        prj.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class projectShare(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, pk):
        project = get_object_or_404(projModel, pk=pk, owner=request.user)
        email= request.data.get('email')
        if not email:
            return Response(status=status.HTTP_400_BAD_REQUEST)
        user = get_user_model().objects.filter(email__iexact= email)
        project.members.add(user[0])
        return Response(status=status.HTTP_204_NO_CONTENT)

