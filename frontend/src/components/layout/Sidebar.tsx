"use client";

import { menuItems } from "./menu";

export default function Sidebar() {
    return (

        <aside
            className="
            fixed
            left-0
            top-0
            z-50
            flex
            h-screen
            w-72
            flex-col
            border-r
            border-slate-800
            bg-slate-950
            text-white
            "
        >

            {/* Logo */}
            <div
                className="
                flex
                h-24
                items-center
                border-b
                border-slate-800
                px-8
                "
            >
                <div className="flex items-center gap-4">
                    <div
                        className="
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-gradient-to-br
                        from-blue-600
                        to-cyan-500
                        text-2xl
                        font-black
                        "
                    >
                        AI
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold">
                            Recruiter
                        </h1>
                        <p className="text-sm text-slate-400">
                            Semantic Hiring Platform
                        </p>
                    </div>
                </div>
            </div>

            {/* Navigation */}

            <div
                className="
                flex-1
                overflow-y-auto
                px-5
                py-8
                "
            >

                <p
                    className="
                    mb-4
                    px-3
                    text-xs
                    font-semibold
                    uppercase
                    tracking-[0.25em]
                    text-slate-500
                    "
                >
                    Navigation
                </p>

                {

                    menuItems.map((item) => {

                        const Icon = item.icon;

                        return (

                            <button

                                key={item.title}

                                className="
                                group
                                mb-2
                                flex
                                w-full
                                items-center
                                gap-4
                                rounded-2xl
                                px-4
                                py-4
                                transition-all
                                duration-300
                                hover:bg-blue-600
                                hover:shadow-lg
                                "

                            >

                                <Icon
                                    size={22}
                                    className="
                                    text-slate-300
                                    group-hover:text-white
                                    "
                                />

                                <span
                                    className="
                                    font-medium
                                    text-slate-200
                                    group-hover:text-white
                                    "
                                >
                                    {item.title}
                                </span>

                            </button>

                        );

                    })

                }

            </div>

            {/* Footer */}

            <div
                className="
                border-t
                border-slate-800
                p-6
                "
            >

                <div
                    className="
                    rounded-2xl
                    bg-slate-900
                    p-4
                    "
                >

                    <p
                        className="
                        text-xs
                        uppercase
                        tracking-widest
                        text-slate-400
                        "
                    >
                        System
                    </p>

                    <div className="mt-3 flex items-center gap-3">
                        <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="font-semibold text-green-400">
                            AI Engine Online
                        </span>
                    </div>
                    <p
                        className="
                        mt-3
                        text-sm
                        text-slate-400
                        leading-6
                        "
                    >
                    Semantic Search
                    
                    •
                    
                    FAISS
                    
                    •
                    
                    Hybrid AI
                    
                    •
                    
                    Gemini
                    
                    </p>

                </div>

            </div>


            <div
                className="
                mt-6
                border-t
                border-slate-800
                pt-4
                text-center
                text-xs
                text-slate-500
                "
            >
                Version 1.0.0
            </div>

        </aside>

    );
}