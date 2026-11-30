from sqlalchemy import Column, Integer, Float, Boolean, ForeignKey, String

from app.database import Base


class RaceResult(Base):
    __tablename__ = "race_results"

    id = Column(Integer, primary_key=True, index=True)

    meeting_key = Column(Integer, index=True)
    session_key = Column(Integer, index=True)

    driver_id = Column(Integer, ForeignKey("drivers.id"), nullable=True)
    driver_number = Column(Integer, index=True)

    position = Column(Integer, nullable=True)
    number_of_laps = Column(Integer, nullable=True)
    points = Column(Float, default=0)

    dnf = Column(Boolean, default=False)
    dns = Column(Boolean, default=False)
    dsq = Column(Boolean, default=False)

    duration = Column(Float, nullable=True)
    gap_to_leader = Column(String, nullable=True)
