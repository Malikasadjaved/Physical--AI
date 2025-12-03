from fastapi_users_db_sqlalchemy import SQLAlchemyBaseUserTableUUID
from typing import Optional
from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String

class User(SQLAlchemyBaseUserTableUUID):
    first_name: Mapped[str] = mapped_column(String(255), nullable=True)
    last_name: Mapped[str] = mapped_column(String(255), nullable=True)
    software_background: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    hardware_background: Mapped[Optional[str]] = mapped_column(String(512), nullable=True)
    # Add other fields for personalization data later if needed
