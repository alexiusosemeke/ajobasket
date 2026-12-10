from django.db import migrations


def create_existing_profiles(apps, schema_editor):
    User = apps.get_model("accounts", "User")
    Profile = apps.get_model("accounts", "Profile")
    database = schema_editor.connection.alias
    Profile.objects.using(database).bulk_create(
        [
            Profile(user_id=user_id)
            for user_id in User.objects.using(database).values_list("pk", flat=True)
        ],
        ignore_conflicts=True,
    )


class Migration(migrations.Migration):
    dependencies = [
        ("accounts", "0002_profile"),
    ]

    operations = [
        migrations.RunPython(create_existing_profiles, migrations.RunPython.noop),
    ]
