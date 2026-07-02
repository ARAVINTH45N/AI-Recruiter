"use client";

import {
    Bell,
    Search,
    Sparkles
} from "lucide-react";

export default function Navbar() {

    return (

        <header
            className="
            sticky
            top-0
            z-40
            flex
            h-24
            items-center
            justify-between
            border-b
            border-slate-200
            bg-white/90
            backdrop-blur-xl
            px-10
            "
        >

            {/* Left */}

            <div>

                <h1
                    className="
                    text-3xl
                    font-bold
                    text-slate-900
                    "
                >
                    Recruiter Dashboard
                </h1>

                <p
                    className="
                    mt-1
                    text-sm
                    text-slate-500
                    "
                >
                    AI-Powered Semantic Candidate Ranking Platform
                </p>

            </div>

            {/* Right */}

            <div
                className="
                flex
                items-center
                gap-5
                "
            >

                {/* Search */}

                <div
                    className="
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    border
                    border-slate-200
                    bg-slate-50
                    px-4
                    py-3
                    "
                >

                    <Search
                        size={18}
                        className="text-slate-400"
                    />

                    <input

                        type="text"

                        placeholder="Search candidates, skills..."

                        className="
                        w-48
                        bg-transparent
                        text-sm
                        outline-none
                        "

                    />

                </div>

                {/* Notification */}

                <button
                    className="
                    rounded-xl
                    border
                    border-slate-200
                    p-3
                    transition
                    hover:bg-slate-100
                    "
                >

                    <Bell size={20} />

                </button>

                {/* AI Status */}

                <div
                    className="
                    flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-green-100
                    px-4
                    py-2
                    text-green-700
                    "
                >

                    <div className="relative">
                        <div
                            className="
                            absolute
                            inset-0
                            rounded-full
                            bg-green-500
                            opacity-40
                            animate-ping
                            "
                        />
                        
                        <Sparkles
                            size={18}
                        />
                    </div>

                    <span
                        className="
                        text-sm
                        font-semibold
                        "
                    >
                        AI Active
                    </span>

                </div>

                {/* User */}

                <div
                    className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-blue-600
                    text-lg
                    font-bold
                    text-white
                    shadow-lg
                    "
                >
                    AN
                </div>

            </div>

        </header>

    );

}