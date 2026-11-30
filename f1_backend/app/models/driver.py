from sqlalchemy import Column, Integer, String

from app.database import Base


class Driver(Base):
    __tablename__ = "drivers"

    id = Column(Integer, primary_key=True, index=True)
    driver_number = Column(Integer, unique=True, index=True)
    broadcast_name = Column(String, nullable=True)
    full_name = Column(String, nullable=False)
    name_acronym = Column(String, nullable=True)
    team_name = Column(String, nullable=True)
    country_code = Column(String, nullable=True)
    headshot_url = Column(String, nullable=True)