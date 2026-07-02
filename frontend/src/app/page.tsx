"use client";

import { useState } from "react";
import axios from "axios";
import PageHeader from "@/components/common/PageHeader";
import JobDescriptionInput from "@/components/dashboard/JobDescriptionInput";
import DashboardStats from "@/components/dashboard/DashboardStats";
import AnalyticsCards from "@/components/dashboard/AnalyticsCards";
import ScoreChart from "@/components/dashboard/ScoreChart";
import CandidateCards from "@/components/dashboard/CandidateCards";
import Loading from "@/components/common/Loading";
import EmptyState from "@/components/common/EmptyState";
import MainLayout from "@/components/layout/MainLayout";
import { exportCandidatesToExcel } from "@/lib/exportExcel";
import RecruiterSummary from "@/components/dashboard/RecruiterSummary";

export default function Home() {
  const [jobDescription, setJobDescription] =
    useState("");

  const [results, setResults] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(false);

  const rankCandidates = async () => {
    try {
      setLoading(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/rank-candidates",
        {
          job_description:
            jobDescription,
        }
      );

      console.log(
        "API Response:",
        response.data
      );

      setResults(
        response.data.shortlist || []
      );
    } catch (error) {
      console.error(error);
      alert(
        "Failed to fetch rankings"
      );
    } finally {
      setLoading(false);
    }
  };

  const safeResults =
    results.map((candidate) => ({
      ...candidate,
      final_score: Number(
        candidate.final_score || 0
      ),
    }));

  const getRecommendationColor = (
    recommendation: string
  ) => {
    const value =
      recommendation?.toLowerCase() ||
      "";

    if (
      value.includes("strong")
    ) {
      return "bg-green-100 text-green-700";
    }

    if (
      value.includes("moderate")
    ) {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  };

  const averageScore =
    safeResults.length > 0
      ? (
          safeResults.reduce(
            (
              total,
              candidate
            ) =>
              total +
              candidate.final_score,
            0
          ) /
          safeResults.length
        ).toFixed(2)
      : "0";

  const bestScore =
    safeResults.length > 0
      ? Math.max(
          ...safeResults.map(
            (candidate) =>
              candidate.final_score
          )
        )
      : 0;

  const chartData =
    safeResults.map(
      (
        candidate,
        index
      ) => ({
        rank: `#${index + 1}`,
        score:
          candidate.final_score,
      })
    );

  return (
    <MainLayout>
      <div className="w-full px-4 xl:px-8 py-8">

        <PageHeader
            title="AI Recruiter Dashboard"
            subtitle="Intelligent candidate ranking powered by FAISS + Gemini AI"
        />

        <JobDescriptionInput
            value={jobDescription}
            loading={loading}
            onChange={setJobDescription}
            onSubmit={rankCandidates}
        />

        {loading && (
            <div className="mt-8">
                <Loading
                    title="AI is Ranking Candidates"
                    description="Semantic search, hybrid ranking, and AI evaluation are in progress."
                />
            </div>
        )}

        {!loading && safeResults.length === 0 && (
            <div className="mt-10">
                <EmptyState
                    title="No Candidates Ranked Yet"
                    description="Paste a job description above and click 'Rank Candidates' to let the AI analyze and shortlist the best candidates."
                />
            </div>
        )}

        {!loading &&safeResults.length >
          0 && (
          <>
            <div className="mt-10 mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
               <div>
                   <h2 className="text-3xl font-bold text-slate-900">
                       Recruiter Analytics
                    </h2>
                    <p className="mt-2 text-slate-500">
                        AI generated shortlist based on semantic similarity, hybrid ranking and recruiter intelligence.
                    </p>
               </div>
                <button
                    onClick={() => exportCandidatesToExcel(safeResults)}
                    disabled={safeResults.length === 0}
                    className="
                    rounded-2xl
                    bg-emerald-600
                    px-6
                    py-3
                    font-semibold
                    text-white
                    shadow-lg
                    transition-all
                    duration-300
                    hover:bg-emerald-700
                    hover:shadow-xl
                    disabled:cursor-not-allowed
                    disabled:bg-slate-400
                    "
                >
                    📥 Export Excel
                </button>
            </div>

            <DashboardStats
                bestScore={bestScore}
                totalCandidates={safeResults.length}
                averageScore={averageScore}
            />

            <div className="mt-8 mb-8">
                <AnalyticsCards
                bestScore={bestScore}
                averageScore={averageScore}
                totalCandidates={safeResults.length}
                />
            </div>

            <ScoreChart
                data={chartData}
            />

            <div className="mb-4 text-lg font-semibold">
              Top {
                safeResults.length
              } Candidates Found
            </div>
          </>
        )}

        {!loading && safeResults.length > 0 && (
            <CandidateCards
                candidates={safeResults}
            />
        )}

        {!loading && safeResults.length > 0 && (
            <RecruiterSummary
                bestScore={bestScore}
                averageScore={averageScore}
                totalCandidates={safeResults.length}
            />
        )}

      </div>
    </MainLayout>
  );
}