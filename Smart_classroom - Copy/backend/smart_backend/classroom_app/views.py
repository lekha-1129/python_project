from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .db import quiz_collection, results


@csrf_exempt
def create_quiz(request):
    if request.method == "POST":
        data = json.loads(request.body)

        quiz_collection.delete_many({})

        quiz_collection.insert_one({
            "questions": data["questions"]
        })

        return JsonResponse({"msg": "Quiz saved"})


def get_quiz(request):
    quiz = list(quiz_collection.find({}, {"_id": 0}))

    if len(quiz) == 0:
        return JsonResponse({"questions": []})

    return JsonResponse({
        "questions": quiz[0]["questions"]
    })


@csrf_exempt
def submit_quiz(request):
    if request.method == "POST":
        data = json.loads(request.body)

        score = 0

        for q in data["questions"]:
            if str(q["selected"]) == str(q["correct"]):
                score += 1

        results.insert_one({
            "name": data["name"],
            "score": score,
            "total": len(data["questions"])
        })

        return JsonResponse({"score": score})


def get_results(request):
    r = list(results.find({}, {"_id": 0}))

    return JsonResponse({
        "results": r
    })