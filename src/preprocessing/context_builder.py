from typing import Dict, Any


class CandidateContextBuilder:

    @staticmethod
    def build(candidate: Dict[str, Any]) -> str:

        profile = candidate.get("profile", {})
        skills = candidate.get("skills", [])
        education = candidate.get("education", [])
        career = candidate.get("career_history", [])
        certifications = candidate.get("certifications", [])
        signals = candidate.get("redrob_signals", {})

        sections = []

        sections.append(
            f"""
Candidate Name: {profile.get('anonymized_name','')}

Headline: {profile.get('headline','')}

Summary:
{profile.get('summary','')}

Experience:
{profile.get('years_of_experience','')} years

Current Title:
{profile.get('current_title','')}

Current Company:
{profile.get('current_company','')}
"""
        )

        # Skills

        skill_text = []

        for skill in skills:

            skill_text.append(
                f"{skill.get('name','')} "
                f"({skill.get('proficiency','')}, "
                f"{skill.get('duration_months',0)} months)"
            )

        sections.append(
            "Skills:\n" + "\n".join(skill_text)
        )

        # Career

        career_text = []

        for job in career:

            career_text.append(
                f"""
Role: {job.get('title','')}
Company: {job.get('company','')}
Duration: {job.get('duration_months',0)} months

Description:
{job.get('description','')}
"""
            )

        sections.append(
            "Career History:\n" +
            "\n".join(career_text)
        )

        # Education

        edu_text = []

        for edu in education:

            edu_text.append(
                f"""
Institution: {edu.get('institution','')}
Degree: {edu.get('degree','')}
Field: {edu.get('field_of_study','')}
Tier: {edu.get('tier','')}
"""
            )

        sections.append(
            "Education:\n" +
            "\n".join(edu_text)
        )

        # Certifications

        cert_text = []

        for cert in certifications:

            cert_text.append(str(cert))

        sections.append(
            "Certifications:\n" +
            "\n".join(cert_text)
        )

        # Signals

        sections.append(
            f"""
Behavioral Signals

Profile Completeness:
{signals.get('profile_completeness_score')}

Github Activity:
{signals.get('github_activity_score')}

Recruiter Response Rate:
{signals.get('recruiter_response_rate')}

Interview Completion Rate:
{signals.get('interview_completion_rate')}
"""
        )

        return "\n".join(sections)