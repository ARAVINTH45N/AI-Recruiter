from typing import Dict


class JDParser:

    @staticmethod
    def parse(
        job_description: str
    ) -> Dict:

        jd_lower = (
            job_description.lower()
        )

        common_skills = [

            "python",
            "java",
            "aws",
            "azure",
            "gcp",
            "spark",
            "kafka",
            "airflow",
            "docker",
            "kubernetes",
            "sql",
            "fastapi",
            "django",
            "flask",
            "machine learning",
            "deep learning"
        ]

        found_skills = [

            skill

            for skill in common_skills

            if skill in jd_lower
        ]

        experience = 1

        import re

        match = re.search(
            r"(\d+)\+?\s*years",
            jd_lower
        )

        if match:

            experience = int(
                match.group(1)
            )

        return {

            "required_skills":
            found_skills,

            "required_experience":
            experience
        }