"use client";

import { FileText, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

interface JobDescriptionInputProps {
    value: string;
    loading: boolean;
    onChange: (value: string) => void;
    onSubmit: () => void;
}

export default function JobDescriptionInput({
    value,
    loading,
    onChange,
    onSubmit,
}: JobDescriptionInputProps) {

    const characterCount = value.length;

    return (

        <Card className="p-8">

            {/* Header */}

            <div className="flex items-center gap-4 mb-6">

                <div className="h-14 w-14 rounded-2xl bg-blue-100 flex items-center justify-center">

                    <FileText
                        size={28}
                        className="text-blue-600"
                    />

                </div>

                <div>

                    <h2 className="text-3xl font-bold text-slate-900">

                        🚨 THIS IS THE NEW COMPONENT

                    </h2>

                    <p className="text-slate-500 mt-1">

                        Paste the complete job description to let the AI
                        analyze and rank the best candidates.

                    </p>

                </div>

            </div>

            {/* Tips */}

            <div className="mb-6 rounded-2xl bg-blue-50 border border-blue-100 p-4">

                <div className="flex items-start gap-3">

                    <Sparkles
                        size={22}
                        className="text-blue-600 mt-1"
                    />

                    <div>

                        <p className="font-semibold text-blue-900">

                            Better Job Description = Better AI Ranking

                        </p>

                        <ul className="text-sm text-blue-700 mt-2 space-y-1">

                            <li>• Include required skills</li>

                            <li>• Mention years of experience</li>

                            <li>• Specify responsibilities</li>

                            <li>• Add preferred qualifications</li>

                        </ul>

                    </div>

                </div>

            </div>

            {/* Text Area */}

            <textarea

                value={value}

                onChange={(e) => onChange(e.target.value)}

                placeholder={`Senior Backend Engineer

Location: Bangalore

Required Skills

• Python
• FastAPI
• Docker
• Kubernetes
• AWS
• PostgreSQL
• Kafka

Experience

5+ Years

Responsibilities

Build scalable backend APIs using FastAPI and deploy cloud-native applications.
`}

                className="

                    w-full
                    h-80
                    resize-none

                    rounded-2xl

                    border

                    border-slate-300

                    bg-slate-50

                    p-6

                    text-base

                    leading-7

                    outline-none

                    transition-all

                    duration-300

                    focus:bg-white

                    focus:border-blue-500

                    focus:ring-4

                    focus:ring-blue-100

                "

            />

            {/* Footer */}

            <div className="flex items-center justify-between mt-5">

                <div>

                    <p className="text-sm text-slate-500">

                        Characters

                    </p>

                    <p className="font-semibold text-slate-700">

                        {characterCount.toLocaleString()}

                    </p>

                </div>

                <Button

                    onClick={onSubmit}

                    loading={loading}

                    className="px-10 py-4"

                >

                    🚀 Rank Candidates

                </Button>

            </div>

        </Card>

    );

}