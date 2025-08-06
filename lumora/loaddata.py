import json
import os
import django

# Setup Django environment
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'lumora.settings')
django.setup()

from personalization.models import QuizQuestion  # update with your app name

# Load JSON data
with open('quiz_questions.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for item in data:
    question = item["question"]
    options = item["options"]
    correct_answer = item["correct_answer"]

    # Avoid duplicates (optional)
    if not QuizQuestion.objects.filter(question=question).exists():
        QuizQuestion.objects.create(
            question=question,
            options=options,
            correct_answer=correct_answer
        )

print("✅ Quiz questions loaded successfully.")