from sqlalchemy import Column,Integer,String,Time,ForeignKey,UniqueConstraint
from database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    username = Column(
        String,
        unique=True
    )

    password = Column(String)

    role = Column(String)

class Attendance(Base):

    __tablename__ = "attendance"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    student_name = Column(String)

    schedule_id = Column(
        Integer,
        ForeignKey(
            "course_schedules.id"
        )
    )

    course_name = Column(String)

    date = Column(String)

    day = Column(String)

    time = Column(String)
    
    status = Column(String)

class CourseSchedule(Base):

    __tablename__ = "course_schedules"

    id = Column(
        Integer,
        primary_key=True
    )

    mentor_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    course_name = Column(
        String
    )

    day = Column(
        String
    )

    start_time = Column(
        String
    )

    end_time = Column(
        String
    )

    

    __table_args__ = (

        UniqueConstraint(
            "day",
            "start_time",
            "end_time",
            name="unique_schedule_slot"
        ),

    )


class CourseStudent(Base):

    __tablename__ = "course_students"

    id = Column(
        Integer,
        primary_key=True
    )

    schedule_id = Column(
        Integer,
        ForeignKey(
            "course_schedules.id"
        )
    )

    student_name = Column(
        String
    )