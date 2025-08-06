import json
import os
from django.core.management.base import BaseCommand
from django.conf import settings
from dashboard.models import City, Carbon_emmision, GHGEmission


class Command(BaseCommand):
    help = 'Load Nepal emissions data from JSON file into database'

    def handle(self, *args, **options):
        # Path to the JSON file
        json_file_path = os.path.join(settings.BASE_DIR, 'data', 'nepal_emissions_backup.json')
        
        try:
            # Read the JSON file
            with open(json_file_path, 'r', encoding='utf-8') as file:
                data = json.load(file)
            
            # Get or create Nepal city
            nepal_city, created = City.objects.get_or_create(
                name='Nepal',
                defaults={'country': 'Nepal'}
            )
            
            if created:
                self.stdout.write(
                    self.style.SUCCESS(f'Created city: {nepal_city.name}')
                )
            else:
                self.stdout.write(
                    self.style.SUCCESS(f'Using existing city: {nepal_city.name}')
                )
            
            # Process each emission record
            emissions_data = data.get('NepalEmissions', [])
            co2_created = 0
            ghg_created = 0
            co2_updated = 0
            ghg_updated = 0
            
            for emission in emissions_data:
                year = emission.get('year')
                co2_emission = emission.get('co2_emission_tonnes')
                ghg_emission = emission.get('ghg_emission_tonnes_co2e')
                
                # Create or update CO2 emission record
                if co2_emission is not None:
                    co2_obj, co2_created_flag = Carbon_emmision.objects.get_or_create(
                        city=nepal_city,
                        year=year,
                        defaults={'co2_emission_tonnes': co2_emission}
                    )
                    
                    if co2_created_flag:
                        co2_created += 1
                    else:
                        # Update existing record
                        co2_obj.co2_emission_tonnes = co2_emission
                        co2_obj.save()
                        co2_updated += 1
                
                # Create or update GHG emission record
                if ghg_emission is not None:
                    ghg_obj, ghg_created_flag = GHGEmission.objects.get_or_create(
                        city=nepal_city,
                        year=year,
                        defaults={'ghg_emission_tonnes': ghg_emission}
                    )
                    
                    if ghg_created_flag:
                        ghg_created += 1
                    else:
                        # Update existing record
                        ghg_obj.ghg_emission_tonnes = ghg_emission
                        ghg_obj.save()
                        ghg_updated += 1
            
            # Print summary
            self.stdout.write(
                self.style.SUCCESS(
                    f'Successfully loaded Nepal emissions data:\n'
                    f'  CO2 Emissions: {co2_created} created, {co2_updated} updated\n'
                    f'  GHG Emissions: {ghg_created} created, {ghg_updated} updated\n'
                    f'  Total records processed: {len(emissions_data)}'
                )
            )
            
        except FileNotFoundError:
            self.stdout.write(
                self.style.ERROR(f'JSON file not found at: {json_file_path}')
            )
        except json.JSONDecodeError as e:
            self.stdout.write(
                self.style.ERROR(f'Invalid JSON format: {e}')
            )
        except Exception as e:
            self.stdout.write(
                self.style.ERROR(f'Error loading data: {e}')
            ) 