export interface Candidate {

    candidate_id: string;

    hybrid_score?: number;

    llm_score?: number;

    final_score: number;

    recommendation: string;

    justification: string;

}