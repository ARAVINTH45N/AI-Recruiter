from fastapi import APIRouter

from src.api.models.ranking_request import (
    RankingRequest
)

from src.api.services.ranking_service import (
    RankingService
)

router = APIRouter()


@router.post(
    "/rank-candidates"
)
def rank_candidates(
    request: RankingRequest
):

    results = (

        RankingService.rank(

            request.job_description
        )
    )

    return {

        "total_results":
        len(results),

        "shortlist":
        results
    }