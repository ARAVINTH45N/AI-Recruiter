"use client";

import {
    Brain,
    Trophy,
    Users,
    TrendingUp,
    CheckCircle
} from "lucide-react";

interface RecruiterSummaryProps {

    bestScore: number;

    averageScore: string;

    totalCandidates: number;

}

export default function RecruiterSummary({

    bestScore,

    averageScore,

    totalCandidates,

}: RecruiterSummaryProps) {

    const recommendation =

        bestScore >= 90
            ? "Excellent candidate match found. Strongly recommend proceeding with the top-ranked candidate."
            : bestScore >= 75
                ? "Several promising candidates were identified. Review the top profiles before scheduling interviews."
                : "No outstanding candidate was found. Consider refining the job description or widening the search.";

    return (

        <section
            className="
            mt-10
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-8
            shadow-sm
            "
        >

            <div className="flex items-center gap-4">

                <div
                    className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    from-blue-600
                    to-cyan-500
                    "
                >

                    <Brain
                        size={34}
                        className="text-white"
                    />

                </div>

                <div>

                    <h2 className="text-2xl font-bold">

                        AI Recruiter Summary

                    </h2>

                    <p className="text-slate-500">

                        Automated hiring insights generated from Hybrid Ranking + Semantic Search.

                    </p>

                </div>

            </div>

            <div
                className="
                mt-8
                grid
                gap-6
                md:grid-cols-3
                "
            >

                <div className="rounded-2xl bg-slate-50 p-5">

                    <div className="flex items-center gap-3">

                        <Trophy
                            className="text-yellow-500"
                        />

                        <span className="font-semibold">

                            Highest Match

                        </span>

                    </div>

                    <h3 className="mt-3 text-3xl font-bold">

                        {bestScore}%

                    </h3>

                </div>

                <div className="rounded-2xl bg-slate-50 p-5">

                    <div className="flex items-center gap-3">

                        <Users
                            className="text-blue-600"
                        />

                        <span className="font-semibold">

                            Candidates

                        </span>

                    </div>

                    <h3 className="mt-3 text-3xl font-bold">

                        {totalCandidates}

                    </h3>

                </div>

                <div className="rounded-2xl bg-slate-50 p-5">

                    <div className="flex items-center gap-3">

                        <TrendingUp
                            className="text-green-600"
                        />

                        <span className="font-semibold">

                            Average Score

                        </span>

                    </div>

                    <h3 className="mt-3 text-3xl font-bold">

                        {averageScore}

                    </h3>

                </div>

            </div>

            <div
                className="
                mt-8
                rounded-2xl
                border
                border-green-200
                bg-green-50
                p-6
                "
            >

                <div className="flex items-start gap-4">

                    <CheckCircle
                        className="
                        mt-1
                        text-green-600
                        "
                        size={28}
                    />

                    <div>

                        <h3 className="font-bold text-green-800">

                            AI Recommendation

                        </h3>

                        <p
                            className="
                            mt-2
                            leading-7
                            text-green-700
                            "
                        >

                            {recommendation}

                        </p>

                    </div>

                </div>

            </div>

        </section>

    );

}