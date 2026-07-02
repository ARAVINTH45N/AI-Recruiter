"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {

    children: ReactNode;

    loading?: boolean;

    fullWidth?: boolean;

    variant?:
        | "primary"
        | "secondary"
        | "danger"
        | "success";

}

export default function Button({

    children,

    loading = false,

    fullWidth = false,

    variant = "primary",

    className = "",

    disabled,

    ...props

}: ButtonProps) {

    const variants = {

        primary:
            "bg-blue-600 hover:bg-blue-700 text-white",

        secondary:
            "bg-slate-200 hover:bg-slate-300 text-slate-900",

        success:
            "bg-green-600 hover:bg-green-700 text-white",

        danger:
            "bg-red-600 hover:bg-red-700 text-white",

    };

    return (

        <button

            {...props}

            disabled={
                disabled || loading
            }

            className={`

            rounded-xl

            px-6

            py-3

            font-semibold

            transition-all

            duration-300

            shadow-sm

            hover:shadow-lg

            disabled:cursor-not-allowed

            disabled:opacity-60

            ${variants[variant]}

            ${fullWidth ? "w-full" : ""}

            ${className}

            `}

        >

            {

                loading

                ?

                "Processing..."

                :

                children

            }

        </button>

    );

}