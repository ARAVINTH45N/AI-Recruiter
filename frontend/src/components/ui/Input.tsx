"use client";

import { InputHTMLAttributes } from "react";

interface InputProps
    extends InputHTMLAttributes<HTMLInputElement> {

    label?: string;

}

export default function Input({

    label,

    className = "",

    ...props

}: InputProps) {

    return (

        <div className="w-full">

            {

                label && (

                    <label
                        className="
                        mb-2
                        block
                        text-sm
                        font-medium
                        text-slate-700
                        "
                    >

                        {label}

                    </label>

                )

            }

            <input

                {...props}

                className={`

                w-full

                rounded-xl

                border

                border-slate-300

                bg-white

                px-4

                py-3

                text-slate-900

                outline-none

                transition

                duration-200

                focus:border-blue-600

                focus:ring-4

                focus:ring-blue-100

                disabled:bg-slate-100

                disabled:cursor-not-allowed

                ${className}

                `}

            />

        </div>

    );

}