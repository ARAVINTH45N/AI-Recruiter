"use client";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout({

    children,

}: {

    children: React.ReactNode;

}) {

    return (

        <div
            className="
            flex
            bg-slate-100
            min-h-screen
            "
        >

            <Sidebar />

            <div
                className="
                ml-72
                flex-1
                "
            >

                <Navbar />

                <main
                    className="
                    min-h-screen
                    bg-slate-100
                    p-8
                    xl:p-10
                    "
                >

                    {children}

                </main>

            </div>

        </div>

    );

}