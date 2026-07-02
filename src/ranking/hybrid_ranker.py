from typing import Dict, Any


class HybridRanker:

    @staticmethod
    def rank_candidate(
        candidate: Dict[str, Any],
        semantic_score: float,
        parsed_jd: Dict[str, Any]
    ):

        profile = candidate.get(
            "profile",
            {}
        )

        skills = candidate.get(
            "skills",
            []
        )

        signals = candidate.get(
            "redrob_signals",
            {}
        )

        # ---------------------------------
        # Semantic Score
        # ---------------------------------

        semantic = semantic_score * 100

        # ---------------------------------
        # Experience Score
        # ---------------------------------

        required_experience = (
            parsed_jd.get(
                "required_experience",
                1
            )
        )

        candidate_exp = profile.get(
            "years_of_experience",
            0
        )

        experience_score = min(
            100,
            (
                candidate_exp /
                max(
                    1,
                    required_experience
                )
            ) * 100
        )

        # ---------------------------------
        # JD-Aware Skill Score
        # ---------------------------------

        required_skills = set(

            skill.lower()

            for skill in parsed_jd.get(
                "required_skills",
                []
            )
        )

        candidate_skill_names = set()

        skill_points = []

        proficiency_map = {

            "beginner": 25,

            "intermediate": 60,

            "advanced": 100
        }

        for skill in skills:

            skill_name = (
                skill.get(
                    "name",
                    ""
                )
                .lower()
            )

            candidate_skill_names.add(
                skill_name
            )

            proficiency = (
                skill.get(
                    "proficiency",
                    ""
                )
                .lower()
            )

            prof_score = (
                proficiency_map.get(
                    proficiency,
                    50
                )
            )

            duration_score = min(
                100,
                (
                    skill.get(
                        "duration_months",
                        0
                    )
                    / 60
                ) * 100
            )

            endorsement_score = min(
                100,
                skill.get(
                    "endorsements",
                    0
                ) * 5
            )

            strength_score = (

                prof_score * 0.5

                +

                duration_score * 0.3

                +

                endorsement_score * 0.2
            )

            skill_points.append(
                strength_score
            )

        # ---------------------------------
        # Skill Relevance
        # ---------------------------------

        matched_skills = (

            required_skills
            &
            candidate_skill_names
        )

        if required_skills:

            relevance_score = (

                len(
                    matched_skills
                )
                /
                len(
                    required_skills
                )

            ) * 100

        else:

            relevance_score = 50

        if skill_points:

            average_strength_score = (

                sum(skill_points)
                /
                len(skill_points)
            )

        else:

            average_strength_score = 0

        skill_score = (

            relevance_score * 0.7

            +

            average_strength_score * 0.3
        )

        # ---------------------------------
        # Assessment Score
        # ---------------------------------

        assessments = signals.get(
            "skill_assessment_scores",
            {}
        )

        if assessments:

            assessment_score = (

                sum(
                    assessments.values()
                )
                /
                len(
                    assessments
                )
            )

        else:

            assessment_score = 0

        # ---------------------------------
        # Recruiter Score
        # ---------------------------------

        recruiter_score = (

            min(
                100,
                signals.get(
                    "saved_by_recruiters_30d",
                    0
                ) * 10
            )

            * 0.30

            +

            signals.get(
                "recruiter_response_rate",
                0
            )

            * 100

            * 0.30

            +

            min(
                100,
                signals.get(
                    "search_appearance_30d",
                    0
                ) / 3
            )

            * 0.20

            +

            signals.get(
                "offer_acceptance_rate",
                0
            )

            * 100

            * 0.20
        )

        # ---------------------------------
        # Activity Score
        # ---------------------------------

        github_score = min(
            100,
            max(
                0,
                signals.get(
                    "github_activity_score",
                    0
                ) * 10
            )
        )

        profile_score = signals.get(
            "profile_completeness_score",
            0
        )

        interview_score = (

            signals.get(
                "interview_completion_rate",
                0
            )

            * 100
        )

        activity_score = (

            github_score * 0.4

            +

            profile_score * 0.3

            +

            interview_score * 0.3
        )

        # ---------------------------------
        # Final Score
        # ---------------------------------

        final_score = (

            semantic * 0.50

            +

            experience_score * 0.20

            +

            skill_score * 0.20

            +

            assessment_score * 0.05

            +

            recruiter_score * 0.03

            +

            activity_score * 0.02
        )

        return {

            "semantic_score":
                round(
                    semantic,
                    2
                ),

            "experience_score":
                round(
                    experience_score,
                    2
                ),

            "skill_score":
                round(
                    skill_score,
                    2
                ),

            "assessment_score":
                round(
                    assessment_score,
                    2
                ),

            "recruiter_score":
                round(
                    recruiter_score,
                    2
                ),

            "activity_score":
                round(
                    activity_score,
                    2
                ),

            "final_score":
                round(
                    final_score,
                    2
                )
        }