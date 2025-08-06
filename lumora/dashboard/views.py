import json
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.utils import timezone
from .models import City, EnvironmentData, Carbon_emmision, GHGEmission
from .utils import fetch_environment_data
from .ai import get_ai_response  # Your AI call function

class DashboardCityView(APIView):
    def get(self, request, city_name):
        try:
            # 1. Get or create City
            city_obj, _ = City.objects.get_or_create(name=city_name, defaults={"country": "Nepal"})

            # 2. Fetch environment data dict from your utility function
            data_dict = fetch_environment_data(city_name)

            current_year = timezone.now().year

            # 3. Handle None values safely for emissions
            co2_val = data_dict.get("co2_emission_tonnes") or 0
            ghg_val = data_dict.get("ghg_emission_tonnes") or 0

            # 4. Ensure Carbon_emmision exists
            co2_obj, _ = Carbon_emmision.objects.get_or_create(
                city=city_obj,
                year=current_year,
                defaults={"co2_emission_tonnes": co2_val}
            )

            # 5. Ensure GHGEmission exists
            ghg_obj, _ = GHGEmission.objects.get_or_create(
                city=city_obj,
                year=current_year,
                defaults={"ghg_emission_tonnes": ghg_val}
            )

            # 6. Create EnvironmentData instance
            env_data = EnvironmentData(
                city=city_obj,
                timestamp=timezone.now(),
                aqi=data_dict["aqi"],
                temperature=data_dict["temperature"],
                humidity=data_dict["humidity"],
                uv_index=0,
                co2_emission_tonnes=co2_obj,
                ghg_emission_tonnes=ghg_obj,
            )
            env_data.save()

            # 7. Build custom AI prompt with current city & air quality data
            prompt = f"""
You are an expert environmental analyst helping provide data for a city dashboard.

Given the city name: {city_name}, please provide the following responses as JSON strings with no extra explanations or text:

1. "response1": Short, pun-filled, fun, and emoji-rich bullet points (about 4) with practical tips for improving the environment and air quality in {city_name}, considering the current AQI of {data_dict['aqi']}, PM2.5 level {data_dict.get('pm25', 0)}, and PM10 level {data_dict.get('pm10', 0)}.

2. "response2": Short, fun, and healthy lifestyle tips (about 4) with emojis for residents of {city_name} to improve their health in polluted conditions matching the same AQI and particulate matter values.

3. "response3": A concise fun or pun fact about pollution or nature related to {city_name} in under 30 words.

4. "response4": A JSON dictionary showing major causes of air pollution in {city_name} with approximate percentage contributions that sum to 100%.

Return a final JSON object with these 4 keys: response1, response2, response3, response4.
Each response should be a JSON string (except response4, which is a JSON dictionary).

Example output format:

{{
  "response1": "🌱 Tip 1\\n🚗 Tip 2\\n🏡 Tip 3\\n💧 Tip 4",
  "response2": "🥦 Tip 1\\n🏃‍♂️ Tip 2\\n💧 Tip 3\\n😴 Tip 4",
  "response3": "Did you know? ...",
  "response4": {{
    "Vehicular Emissions": 40,
    "Industrial Emissions": 30,
    "Burning of Fossil Fuels": 20,
    "Open Burning of Waste": 10
  }}
}}

Make sure the JSON is valid and parseable.
"""

            # 8. Call AI with the prompt
            ai_raw_response = get_ai_response(prompt)

            # 9. Parse AI response JSON safely
            try:
                print("Raw AI response:", repr(ai_raw_response))
                ai_data = json.loads(ai_raw_response)
            except json.JSONDecodeError as e:
                print("JSON decoding failed:", e)
                ai_data = {
                    "response1": "🌱 Plant trees! Use public transport! 🚌",
                    "response2": "🏃‍♂️ Exercise indoors! Use air purifiers! 💪",
                    "response3": "🌿 Nature always bounces back! 🌍",
                    "response4": {"Vehicular Emissions": 50, "Industrial Emissions": 30, "Others": 20}
                }

            # 10. Prepare final response
            final_response = {
                "data": data_dict,
                "ai": ai_data
            }

            return Response(final_response, status=status.HTTP_200_OK)

        except Exception as e:
            return Response(
                {"error": f"Failed to fetch environment data: {str(e)}"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
