"use client";

import { SearchX } from "lucide-react";

interface EmptyStateProps {

    title?: string;

    description?: string;

}

export default function EmptyState({

    title = "Nothing Found",

    description = "No data is available at the moment."

}: EmptyStateProps) {

    return (

        <div
            className="
            flex
            flex-col
            items-center
            justify-center
            rounded-3xl
            border
            border-dashed
            border-slate-300
            bg-white
            p-16
            shadow-sm
            "
        >

            <div
                className="
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                bg-slate-100
                "
            >

                <SearchX
                    size={42}
                    className="text-slate-500"
                />

            </div>

            <h2
                className="
                mt-8
                text-3xl
                font-bold
                text-slate-900
                "
            >
                {title}
            </h2>

            <p
                className="
                mt-4
                max-w-lg
                text-center
                text-slate-500
                leading-7
                "
            >
                {description}
            </p>

        </div>

    );

}