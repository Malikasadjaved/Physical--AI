from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from apps.api.routers.auth import fastapi_users
from apps.api.models.user import User

router = APIRouter()

class PersonalizationRequest(BaseModel):
    chapter_path: str # e.g., "module1/ros2-nodes-topics-services.md"

@router.post("/personalized-content")
async def get_personalized_content(
    request: PersonalizationRequest,
    user: User = Depends(fastapi_users.current_user(active=True)) # Requires logged-in user
):
    # Fetch user's background from the database (already available in 'user' object)
    software_bg = user.software_background if user.software_background else "no software background specified"
    hardware_bg = user.hardware_background if user.hardware_background else "no hardware background specified"

    # Placeholder for actual content retrieval and personalization logic
    # In a real scenario, you would:
    # 1. Read the original chapter content based on request.chapter_path
    # 2. Apply personalization rules based on software_bg and hardware_bg
    #    (e.g., simplify explanations for beginners, add advanced topics for experts)
    # 3. Return the adjusted content

    mock_personalized_content = f"""
# Personalized content for {request.chapter_path}

Hello {user.first_name} {user.last_name}!
Based on your software background ({software_bg}) and hardware background ({hardware_bg}),
here's a personalized version of the chapter.

[This is a placeholder for dynamically adjusted content.
For example, if you have a beginner software background,
explanations might be simplified. If you have advanced hardware experience,
more technical details on robotics hardware could be included.]

Original content from {request.chapter_path} would go here,
potentially modified based on your profile.
"""

    return {
        "chapter_path": request.chapter_path,
        "personalized_content": mock_personalized_content,
        "user_email": user.email,
        "software_background": software_bg,
        "hardware_background": hardware_bg
    }
