import re
from typing import Dict, List


class JDParser:

    COMMON_SKILLS = {

        "python",
        "java",
        "c++",
        "sql",
        "aws",
        "azure",
        "gcp",
        "docker",
        "kubernetes",
        "fastapi",
        "django",
        "flask",
        "spark",
        "airflow",
        "kafka",
        "hadoop",
        "machine learning",
        "deep learning",
        "nlp",
        "llm",
        "tensorflow",
        "pytorch",
        "react",
        "nodejs",
        "mongodb",
        "postgresql"
    }

    @staticmethod
    def parse(
        job_description: str
    ) -> Dict:

        text = job_description.lower()

        # -----------------------------
        # Experience Extraction
        # -----------------------------

        exp_match = re.search(
            r"(\d+)\+?\s*years",
            text
        )

        required_experience = 0

        if exp_match:

            required_experience = int(
                exp_match.group(1)
            )

        # -----------------------------
        # Skill Extraction
        # -----------------------------

        required_skills: List[str] = []

        for skill in (
            JDParser.COMMON_SKILLS
        ):

            if skill in text:

                required_skills.append(
                    skill
                )

        # -----------------------------
        # Role Extraction
        # -----------------------------

        first_line = (
            job_description
            .strip()
            .split("\n")[0]
        )

        role = first_line.strip()

        return {

            "role": role,

            "required_skills":
                required_skills,

            "required_experience":
                required_experience
        }