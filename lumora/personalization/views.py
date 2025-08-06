import json
import uuid
from io import BytesIO
from PIL import Image
import pytesseract
import torch
import torchvision.transforms as transforms
from torchvision.models import resnet50
from django.core.cache import cache
from django.views.decorators.csrf import csrf_exempt
from django.utils.decorators import method_decorator
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, generics
from rest_framework.permissions import AllowAny
from rest_framework.parsers import MultiPartParser, FormParser
from .models import (
    UserScoreQuiz,
    ImageSubmission,
    QuizQuestion,
    UserScoreCarbonFootPrint
)
from .serializer import (
    UserAnswerSerializer,
    UserScoreQuizSerializer,
    ImageSubmissionSerializer,
    UserScoreCarbonFootPrintSerializer
)
from .image_recognition_utils import get_resnet_prediction
import hashlib

# Set Tesseract path if on Windows
pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe'

CACHE_TIMEOUT = 15 * 60

# Load ResNet50 model
model = resnet50(pretrained=True)
model.eval()

# Load ImageNet class mapping
with open(r"C:\Users\Aashish\Documents\Programming\hakathon\lumora\personalization\imagenet_class_index.json") as f:
    idx_to_label = {int(key): value[1] for key, value in json.load(f).items()}


def get_image_labels(image: Image.Image, topk=5):
    preprocess = transforms.Compose([
        transforms.Resize(256),
        transforms.CenterCrop(224),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225],
        ),
    ])
    input_tensor = preprocess(image).unsqueeze(0)
    with torch.no_grad():
        outputs = model(input_tensor)
    probabilities = torch.nn.functional.softmax(outputs[0], dim=0)
    top_prob, top_catid = torch.topk(probabilities, topk)
    return [idx_to_label.get(c.item(), "unknown") for c in top_catid]



@method_decorator(csrf_exempt, name='dispatch')
class QuizQuestionsView(APIView):
    def get(self, request):
        questions_qs = QuizQuestion.objects.order_by('?')[:10]
        questions = [{
            "id": q.id,  # add unique id here
            "question": q.question,
            "options": q.options,
            "correct_answer": q.correct_answer,
        } for q in questions_qs]

        quiz_id = str(uuid.uuid4())
        cache.set(quiz_id, questions, CACHE_TIMEOUT)

        visible_questions = [{
            "id": q["id"],  # include the id in visible questions
            "question": q["question"],
            "options": q["options"]
        } for q in questions]

        return Response({
            "quiz_id": quiz_id,
            "questions": visible_questions
        })

@method_decorator(csrf_exempt, name='dispatch')
class SubmitQuizView(APIView):
    def post(self, request):
        serializer = UserAnswerSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        user_email = serializer.validated_data["user_email"]
        user_answers = serializer.validated_data["answers"]
        quiz_id = serializer.validated_data.get("quiz_id")

        if not quiz_id:
            return Response({"error": "quiz_id is required."}, status=status.HTTP_400_BAD_REQUEST)

        questions = cache.get(quiz_id)
        if not questions:
            return Response({"error": "Invalid or expired quiz_id."}, status=status.HTTP_400_BAD_REQUEST)

        correct_answers_map = {str(q['id']): q['correct_answer'] for q in questions}

        score = 0
        for qid, user_answer in user_answers.items():
            if qid in correct_answers_map and user_answer == correct_answers_map[qid]:
                score += 1

        user_score, _ = UserScoreQuiz.objects.get_or_create(user_email=user_email)
        user_score.score = (user_score.score or 0) + score
        user_score.save()

        return Response({
            "message": "Quiz submitted.",
            "score": score,
            "total_score": user_score.score,
            "user_email": user_email,
        })



class QuizRankAPIView(generics.ListAPIView):
    queryset = UserScoreQuiz.objects.order_by('-score', '-last_updated')
    serializer_class = UserScoreQuizSerializer
    permission_classes = [AllowAny]

class UserQuizScoreAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        user_email = request.query_params.get("email")
        if not user_email:
            return Response({"error": "Email query parameter is required."}, status=400)

        user_score = UserScoreQuiz.objects.filter(user_email=user_email).first()
        total_score = user_score.score if user_score else 0

        return Response({"total_quiz_score": total_score})

class AnalyzeCarbonImage(APIView):
    parser_classes = [MultiPartParser, FormParser]

    def post(self, request):
        serializer = ImageSubmissionSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        image_file = request.FILES.get('image')
        if not image_file:
            return Response({"error": "No image file uploaded."}, status=status.HTTP_400_BAD_REQUEST)

        # Compute SHA256 hash
        image_bytes = image_file.read()
        image_hash = hashlib.sha256(image_bytes).hexdigest()
        image_file.seek(0)  # Reset pointer for future use

        # Check if image has already been submitted
        if ImageSubmission.objects.filter(image_hash=image_hash).exists():
            return Response({"error": "Duplicate image detected. Please upload a different image."}, status=status.HTTP_400_BAD_REQUEST)

        try:
            pil_image = Image.open(image_file)
            pil_image.verify()  # Validate image file
            image_file.seek(0)
            pil_image = Image.open(image_file).convert("RGB")
        except Exception as e:
            return Response({"error": f"Invalid image file: {str(e)}"}, status=status.HTTP_400_BAD_REQUEST)

        # Get top labels from ResNet50
        labels = get_image_labels(pil_image, topk=5)
        label_text = ", ".join(labels).lower()

        keywords_scores = {
            "tree": (10, "Tree detected, great for environment!"),
            "plant": (10, "Plant detected, nice!"),
            "acorn": (8, "Acorn detected, seed of a tree!"),
            "pot": (4, "Pot detected, could mean gardening!"),
            "sapling": (9, "Young plant detected, nice effort!"),
            "potted_plant": (7, "Potted plant detected, green thumbs!"),
            "flowerpot": (5, "Flowerpot detected, nice gardening!"),
            "bicycle": (2, "Bicycle detected, eco-friendly transport!"),
            "bike": (2, "Bike detected, good for environment!"),
            "solar": (8, "Solar energy detected!"),
            "wind": (8, "Wind energy detected!"),
            "recycling": (5, "Recycling detected!"),
            "public transport": (4, "Public transport detected!"),
            "electric car": (6, "Electric car detected!"),
            "gardening": (7, "Gardening detected!"),
            "compost": (6, "Compost detected!"),
            "energy saving": (5, "Energy saving detected!"),
        }

        total_score = 0
        descriptions = []

        for keyword, (pts, desc) in keywords_scores.items():
            if keyword in label_text:
                total_score += pts
                descriptions.append(desc)

        if not descriptions:
            descriptions.append("Thanks for contributing! Every eco-action counts.")

        short_description = " ".join(descriptions)

        # Save with image hash
        submission = serializer.save(
            description=short_description,
            points_awarded=total_score,
            image_hash=image_hash
        )

        user_email = serializer.validated_data.get("user_email")
        total_carbon_score = None
        if user_email:
            user_score, _ = UserScoreCarbonFootPrint.objects.get_or_create(user_email=user_email)
            user_score.score = (user_score.score or 0) + total_score
            user_score.save()
            total_carbon_score = user_score.score

        return Response({
            "points_awarded": total_score,
            "description": short_description,
            "labels": labels,
            "total_carbon_score": total_carbon_score,
            "data": ImageSubmissionSerializer(submission).data,
        }, status=status.HTTP_200_OK)

class UserCarbonScoreAPIView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        user_email = request.query_params.get("email")
        if not user_email:
            return Response({"error": "Email query parameter is required."}, status=400)

        user_score = UserScoreCarbonFootPrint.objects.filter(user_email=user_email).first()
        total_score = user_score.score if user_score else 0

        return Response({"total_carbon_score": total_score})
    
class CarbonFootprintLeaderboardView(generics.ListAPIView):
    queryset = UserScoreCarbonFootPrint.objects.order_by('-score', '-last_updated')
    serializer_class = UserScoreCarbonFootPrintSerializer
    permission_classes = [AllowAny]