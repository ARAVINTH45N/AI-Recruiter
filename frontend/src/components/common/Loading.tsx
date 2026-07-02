"use client";

interface LoadingProps {

    title?: string;

    description?: string;

}

export default function Loading({

    title = "Loading...",

    description = "Please wait while we process your request."

}: LoadingProps) {

    return (

        <div
            className="
            flex
            flex-col
            items-center
            justify-center
            rounded-3xl
            border
            border-slate-200
            bg-white
            p-12
            shadow-sm
            "
        >

            <div
                className="
                h-16
                w-16
                animate-spin
                rounded-full
                border-4
                border-slate-200
                border-t-blue-600
                "
            />

            <h2
                className="
                mt-8
                text-2xl
                font-bold
                text-slate-900
                "
            >
                {title}
            </h2>

            <p
                className="
                mt-3
                max-w-md
                text-center
                text-slate-500
                "
            >
                {description}
            </p>

        </div>

    );

}