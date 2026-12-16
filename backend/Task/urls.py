from django.urls import path
from .views import ListTask, DetailTask,projectDetail, projectList, projectShare, projectTask, projectTaskDetail

urlpatterns=[
    path('', ListTask.as_view(), name='task-list'),
    path('tasks/<uuid:pk>', DetailTask.as_view(), name='detail-view'),
    path('project', projectList.as_view(), name='project-list'),
    path('project/<uuid:pk>', projectDetail.as_view(), name='project-detail'),
    path('project/<uuid:pk>/share', projectShare.as_view(), name='project-share'), 
    path('project/<uuid:pk>/task', projectTask.as_view(), name='project-task'),
    path('project/<uuid:pk>/task/<int:task_pk>', projectTaskDetail.as_view(), name='project-task-detail'),
]