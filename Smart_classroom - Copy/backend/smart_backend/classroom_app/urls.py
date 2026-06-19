from django.urls import path
from . import views

urlpatterns = [
    path('create-quiz/',views.create_quiz),
    path('get-quiz/',views.get_quiz),
    path('submit-quiz/',views.submit_quiz),
    path('get-results/',views.get_results),
]