from sqlalchemy.orm import Session

from app.models.driver import Driver


class DriverRepository:

    @staticmethod
    def get_all(db: Session):
        return db.query(Driver).all()

    @staticmethod
    def get_by_id(db: Session, driver_id: int):
        return db.query(Driver).filter(Driver.id == driver_id).first()

    @staticmethod
    def search_by_name(db: Session, name: str):
        return db.query(Driver).filter(
            Driver.full_name.ilike(f"%{name}%")
        ).all()

    @staticmethod
    def get_by_driver_number(db: Session, driver_number: int):
        return db.query(Driver).filter(
            Driver.driver_number == driver_number
        ).first()

    @staticmethod
    def create(db: Session, driver_data):
        driver = Driver(**driver_data.dict())

        db.add(driver)
        db.commit()
        db.refresh(driver)

        return driver

    @staticmethod
    def upsert_from_openf1(db: Session, data: dict):
        driver_number = data.get("driver_number")

        driver = DriverRepository.get_by_driver_number(db, driver_number)

        if driver is None:
            driver = Driver(
                driver_number=driver_number,
                broadcast_name=data.get("broadcast_name"),
                full_name=data.get("full_name"),
                name_acronym=data.get("name_acronym"),
                team_name=data.get("team_name"),
                country_code=data.get("country_code"),
                headshot_url=data.get("headshot_url"),
            )
            db.add(driver)
        else:
            driver.broadcast_name = data.get("broadcast_name")
            driver.full_name = data.get("full_name")
            driver.name_acronym = data.get("name_acronym")
            driver.team_name = data.get("team_name")
            driver.country_code = data.get("country_code")
            driver.headshot_url = data.get("headshot_url")

        db.commit()
        db.refresh(driver)

        return driver