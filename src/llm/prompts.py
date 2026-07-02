from typing import Dict


class RecruiterPrompts:

    @staticmethod
    def candidate_evaluation_prompt(
        candidate_context: str,
        job_description: str
    ) -> str:

        return f"""
You are a Senior Technical Recruiter with 15+ years of experience.

Your task is to evaluate how well a candidate matches a job description.

Evaluate the candidate across:

1. Technical Skill Alignment
2. Career Progression
3. Experience Relevance
4. Behavioral Signals
5. Overall Hiring Recommendation

JOB DESCRIPTION:

{job_description}

CANDIDATE PROFILE:

{candidate_context}

Return ONLY valid JSON.

Required format:

{{
    "semantic_fit_score": 0,
    "technical_fit": 0,
    "career_alignment": 0,
    "behavioral_fit": 0,
    "overall_recommendation": "",
    "justification": ""
}}

Scoring Rules:

- Scores must be between 0 and 100.
- Be strict.
- Do not inflate scores.
- Justification must be concise (2-3 sentences).
- Recommendation must be one of:

  "Strong Match"
  "Moderate Match"
  "Weak Match"

Return JSON only.
"""