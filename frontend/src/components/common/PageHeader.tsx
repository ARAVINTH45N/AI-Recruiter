"use client";

import { ReactNode } from "react";

interface PageHeaderProps {

    title: string;

    subtitle?: string;

    action?: ReactNode;

}

export default function PageHeader({

    title,

    subtitle,

    action,

}: PageHeaderProps) {

    return (

        <section
            className="
            mb-10
            flex
            flex-col
            gap-6
            lg:flex-row
            lg:items-center
            lg:justify-between
            "
        >

            <div>

                <h1
                    className="
                    text-4xl
                    font-extrabold
                    tracking-tight
                    text-slate-900
                    "
                >
                    {title}
                </h1>

                {

                    subtitle && (

                        <p
                            className="
                            mt-3
                            max-w-3xl
                            text-base
                            leading-7
                            text-slate-500
                            "
                        >
                            {subtitle}
                        </p>

                    )

                }

            </div>

            {

                action && (

                    <div>

                        {action}

                    </div>

                )

            }

        </section>

    );

}