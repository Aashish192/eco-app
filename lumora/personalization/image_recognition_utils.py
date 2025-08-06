import torch
import torchvision.transforms as transforms
from torchvision.models import resnet50
from PIL import Image
import json
import os

# Load model once
model = resnet50(pretrained=True)
model.eval()

# Fix the labels path - use absolute path to your data folder
LABELS_PATH = r"C:\Users\Aashish\Documents\Programming\hakathon\lumora\personalization\imagenet_class_index.json"

with open(LABELS_PATH, 'r') as f:
    idx_to_label = {int(k): v[1] for k, v in json.load(f).items()}

# Transform for input image
transform = transforms.Compose([
    transforms.Resize(256),
    transforms.CenterCrop(224),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225],
    ),
])


def get_resnet_prediction(image: Image.Image, topk=5):
    image = transform(image).unsqueeze(0)

    with torch.no_grad():
        output = model(image)

    probabilities = torch.nn.functional.softmax(output[0], dim=0)
    top_probs, top_classes = torch.topk(probabilities, topk)

    results = []
    for prob, class_id in zip(top_probs, top_classes):
        label = idx_to_label.get(class_id.item(), 'unknown')
        results.append((label, round(prob.item(), 4)))
    return results
