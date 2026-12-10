from core.models import LGA, State
from django.core.management.base import BaseCommand
from nigeria_states_lgas import get_all


class Command(BaseCommand):
    help = "Seeds the database with all Nigerian states, FCT, and 774 LGAs"

    def handle(self, *args, **options):
        all_data = (
            get_all()
        )  # Returns a dictionary mapping state names to lists of LGAs
        state_count = 0
        lga_count = 0

        for state_name, lgas in all_data.items():
            # Generate a short unique code (e.g., 'FC' for FCT, first 3 letters for others)
            code = (
                "FC"
                if "FCT" in state_name or "Abuja" in state_name
                else state_name[:3].upper()
            )

            # Handle potential 3-letter code collisions (e.g., Ogun vs Ondo, Kwara vs Katsina)
            if State.objects.filter(code=code).exclude(name=state_name).exists():
                code = state_name[:4].upper()

            state, created = State.objects.get_or_create(
                name=state_name, defaults={"code": code}
            )
            if created:
                state_count += 1

            for lga_name in lgas:
                _, lga_created = LGA.objects.get_or_create(state=state, name=lga_name)
                if lga_created:
                    lga_count += 1

        self.stdout.write(
            self.style.SUCCESS(
                f"Successfully seeded {state_count} new states and {lga_count} new LGAs."
            )
        )
