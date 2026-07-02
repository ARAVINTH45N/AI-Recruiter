import * as XLSX from "xlsx";

export function exportCandidatesToExcel(candidates: any[]) {
    if (!candidates || candidates.length === 0) {
        alert("No candidates available to export.");
        return;
    }

    const rows = candidates.map((candidate, index) => ({
        Rank: index + 1,
        Candidate_ID: candidate.candidate_id,
        Final_Score: candidate.final_score,
        Recommendation: candidate.recommendation ?? "N/A",
        Hybrid_Score: candidate.hybrid_score ?? "N/A",
        LLM_Score: candidate.llm_score ?? "N/A",
        Justification: candidate.justification ?? "",
    }));

    const worksheet = XLSX.utils.json_to_sheet(rows);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Ranked Candidates"
    );

    XLSX.writeFile(
        workbook,
        `AI_Recruiter_Output_${new Date()
            .toISOString()
            .slice(0, 10)}.xlsx`
    );
}