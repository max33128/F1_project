from pydantic import BaseModel


class DriverCreate(BaseModel):
    driver_number: int
    broadcast_name: str | None = None
    full_name: str
    name_acronym: str | None = None
    team_name: str | None = None
    country_code: str | None = None
    headshot_url: str | None = None


class DriverResponse(DriverCreate):
    id: int

    class Config:
        from_attributes = True