"use client";

import {
    Trophy,
    Users,
    TrendingUp,
    Cpu,
} from "lucide-react";

interface DashboardStatsProps {

    bestScore: number;

    totalCandidates: number;

    averageScore: string;

}

export default function DashboardStats({

    bestScore,

    totalCandidates,

    averageScore,

}: DashboardStatsProps) {

    const cards = [

        {

            title: "Highest Match",

            value: `${bestScore}%`,

            subtitle: "Top Ranked Candidate",

            icon: Trophy,

            iconBg: "bg-yellow-100",

            iconColor: "text-yellow-600",

            valueColor: "text-slate-900",

        },

        {

            title: "Candidates Indexed",

            value: totalCandidates.toLocaleString(),

            subtitle: "Profiles Available",

            icon: Users,

            iconBg: "bg-blue-100",

            iconColor: "text-blue-600",

            valueColor: "text-slate-900",

        },

        {

            title: "Average Score",

            value: averageScore,

            subtitle: "Candidate Quality",

            icon: TrendingUp,

            iconBg: "bg-green-100",

            iconColor: "text-green-600",

            valueColor: "text-slate-900",

        },

        {

            title: "AI Engine",

            value: "ONLINE",

            subtitle: "Semantic Ranking Active",

            icon: Cpu,

            iconBg: "bg-purple-100",

            iconColor: "text-purple-600",

            valueColor: "text-green-600",

        },

    ];

    return (

        <section
            className="
            grid
            gap-6
            grid-cols-1
            md:grid-cols-2
            xl:grid-cols-4
            "
        >

            {

                cards.map((card) => {

                    const Icon = card.icon;

                    return (

                        <div

                            key={card.title}

                            className="
                            group
                            relative
                            overflow-hidden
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

                            {/* Background Glow */}

                            <div
                                className="
                                absolute
                                -right-10
                                -top-10
                                h-28
                                w-28
                                rounded-full
                                bg-blue-50
                                opacity-50
                                transition
                                duration-300
                                group-hover:scale-125
                                "
                            />

                            <div
                                className="
                                relative
                                z-10
                                flex
                                items-center
                                justify-between
                                "
                            >

                                <div>

                                    <p
                                        className="
                                        text-sm
                                        font-semibold
                                        uppercase
                                        tracking-wide
                                        text-slate-500
                                        "
                                    >

                                        {card.title}

                                    </p>

                                    <h2
                                        className={`
                                        mt-4
                                        text-4xl
                                        font-extrabold
                                        ${card.valueColor}
                                        `}
                                    >

                                        {card.value}

                                    </h2>

                                    <p
                                        className="
                                        mt-2
                                        text-sm
                                        text-slate-500
                                        "
                                    >

                                        {card.subtitle}

                                    </p>

                                </div>

                                <div
                                    className={`
                                    flex
                                    h-16
                                    w-16
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    ${card.iconBg}
                                    `}
                                >

                                    <Icon
                                        size={30}
                                        className={card.iconColor}
                                    />

                                </div>

                            </div>

                        </div>

                    );

                })

            }

        </section>

    );

}