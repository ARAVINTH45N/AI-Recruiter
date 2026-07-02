"use client";

import { Candidate } from "@/types/candidate";

interface CandidateCardsProps {
    candidates: Candidate[];
}

export default function CandidateCards({
    candidates,
}: CandidateCardsProps) {

    function getRecommendationColor(
        recommendation: string
    ) {

        const value =
            recommendation.toLowerCase();

        if (value.includes("strong")) {

            return "bg-green-100 text-green-700";

        }

        if (value.includes("moderate")) {

            return "bg-yellow-100 text-yellow-700";

        }

        return "bg-red-100 text-red-700";

    }

    return (

        <section>

            <h2
                className="
                mb-6
                text-2xl
                font-bold
                text-slate-900
                "
            >
                Top Candidates
            </h2>

            {

                candidates.map(

                    (
                        candidate,
                        index
                    ) => (

                        <div

                            key={
                                candidate.candidate_id
                            }

                            className="
                            mb-6
                            rounded-3xl
                            border
                            border-slate-200
                            bg-white
                            p-8
                            shadow-sm
                            transition-all
                            duration-300
                            hover:-translate-y-1
                            hover:shadow-xl
                            "

                        >

                            <div
                                className="
                                flex
                                items-center
                                justify-between
                                "
                            >

                                <div>

                                    <h2
                                        className="
                                        text-2xl
                                        font-bold
                                        "
                                    >
                                        🏆 Rank #{index + 1}
                                    </h2>

                                    <p
                                        className="
                                        mt-2
                                        text-slate-500
                                        "
                                    >
                                        {
                                            candidate.candidate_id
                                        }
                                    </p>

                                </div>

                                <div
                                    className="
                                    text-right
                                    "
                                >

                                    <h2
                                        className="
                                        text-5xl
                                        font-bold
                                        text-blue-600
                                        "
                                    >
                                        {
                                            candidate.final_score.toFixed(
                                                2
                                            )
                                        }
                                    </h2>

                                    <p
                                        className="
                                        mt-2
                                        text-sm
                                        text-slate-500
                                        "
                                    >
                                        Final Score
                                    </p>

                                    <div
                                        className="
                                        mt-4
                                        h-3
                                        w-52
                                        overflow-hidden
                                        rounded-full
                                        bg-slate-200
                                        "
                                    >

                                        <div

                                            className="
                                            h-full
                                            rounded-full
                                            bg-blue-600
                                            transition-all
                                            duration-700
                                            "

                                            style={{

                                                width: `${Math.min(
                                                    candidate.final_score,
                                                    100
                                                )}%`

                                            }}

                                        />

                                    </div>

                                </div>

                            </div>

                            <div
                                className="
                                mt-8
                                "
                            >

                                <span

                                    className={`
                                    rounded-full
                                    px-5
                                    py-2
                                    text-sm
                                    font-semibold
                                    ${getRecommendationColor(
                                        candidate.recommendation
                                    )}
                                    `}

                                >

                                    {
                                        candidate.recommendation
                                    }

                                </span>

                            </div>

                            <div
                                className="
                                mt-6
                                rounded-2xl
                                bg-slate-50
                                p-5
                                leading-8
                                text-slate-700
                                "
                            >

                                {
                                    candidate.justification
                                }

                            </div>

                        </div>

                    )

                )

            }

        </section>

    );

}