"use client";

import { useState } from "react";

import { Candidate } from "@/types/candidate";

import { rankCandidates } from "@/services/rankingService";

export function useRanking() {

    const [loading, setLoading] =
        useState(false);

    const [results, setResults] =
        useState<Candidate[]>([]);

    const [error, setError] =
        useState<string | null>(null);

    async function rank(

        jobDescription: string

    ) {

        try {

            setLoading(true);

            setError(null);

            const response =
                await rankCandidates(
                    jobDescription
                );

            setResults(

                response.shortlist || []

            );

        }

        catch (err) {

            console.error(err);

            setError(

                "Unable to rank candidates."

            );

            setResults([]);

        }

        finally {

            setLoading(false);

        }

    }

    return {

        loading,

        results,

        error,

        rank

    };

}