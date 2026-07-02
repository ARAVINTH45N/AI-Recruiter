"use client";

import {

    ResponsiveContainer,

    BarChart,

    Bar,

    XAxis,

    YAxis,

    CartesianGrid,

    Tooltip,

} from "recharts";

interface ScoreChartProps {

    data: {

        rank: string;

        score: number;

    }[];

}

export default function ScoreChart({

    data,

}: ScoreChartProps) {

    return (

        <section
            className="
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-8
            shadow-sm
            "
        >

            <div
                className="
                mb-6
                "
            >

                <h2
                    className="
                    text-2xl
                    font-bold
                    text-slate-900
                    "
                >
                    Candidate Score Distribution
                </h2>

                <p
                    className="
                    mt-2
                    text-slate-500
                    "
                >
                    AI generated ranking scores for shortlisted candidates.
                </p>

            </div>

            <div
                className="
                h-80
                w-full
                "
            >

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >

                    <BarChart
                        data={data}
                    >

                        <CartesianGrid
                            strokeDasharray="3 3"
                        />

                        <XAxis
                            dataKey="rank"
                        />

                        <YAxis
                            domain={[0, 100]}
                        />

                        <Tooltip />

                        <Bar
                            dataKey="score"
                            radius={[8, 8, 0, 0]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            </div>

        </section>

    );

}