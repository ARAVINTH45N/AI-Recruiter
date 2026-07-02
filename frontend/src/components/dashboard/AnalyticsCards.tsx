"use client";

interface AnalyticsCardsProps {

    bestScore: number;

    averageScore: string;

    totalCandidates: number;

}

export default function AnalyticsCards({

    bestScore,

    averageScore,

    totalCandidates,

}: AnalyticsCardsProps) {

    const analytics = [

        {

            title: "Highest Match",

            value: `${bestScore}%`,

            subtitle: "Top Ranked Candidate",

            color: "bg-blue-100 text-blue-700",

        },

        {

            title: "Average Score",

            value: averageScore,

            subtitle: "Overall Candidate Quality",

            color: "bg-green-100 text-green-700",

        },

        {

            title: "Candidates Ranked",

            value: totalCandidates,

            subtitle: "Current Search",

            color: "bg-purple-100 text-purple-700",

        },

        {

            title: "AI Status",

            value: "ONLINE",

            subtitle: "Recruitment Engine",

            color: "bg-emerald-100 text-emerald-700",

        },

    ];

    return (

        <section
            className="
            grid
            grid-cols-1
            gap-6
            lg:grid-cols-2
            xl:grid-cols-4
            "
        >

            {

                analytics.map((item) => (

                    <div

                        key={item.title}

                        className="
                        rounded-3xl
                        border
                        border-slate-200
                        bg-white
                        p-6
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

                                <p
                                    className="
                                    text-sm
                                    text-slate-500
                                    "
                                >
                                    {item.title}
                                </p>

                                <h2
                                    className="
                                    mt-3
                                    text-4xl
                                    font-bold
                                    "
                                >
                                    {item.value}
                                </h2>

                            </div>

                            <div
                                className={`
                                rounded-2xl
                                px-4
                                py-2
                                text-sm
                                font-semibold
                                ${item.color}
                                `}
                            >

                                LIVE

                            </div>

                        </div>

                        <p
                            className="
                            mt-5
                            text-sm
                            text-slate-500
                            "
                        >
                            {item.subtitle}
                        </p>

                    </div>

                ))

            }

        </section>

    );

}