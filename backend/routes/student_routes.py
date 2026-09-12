from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from database import get_db

from dependencies import get_current_user

from models import Attendance,CourseSchedule,CourseStudent


router = APIRouter()


@router.get("/student/attendance")
def get_all_attendance(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    if current_user["role"] != "student":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    attendance = (
        db.query(Attendance).filter(Attendance.student_name ==current_user["username"]).all()
    )

    return attendance


@router.get("/student/attendance/search")
def search_attendance(

    course_name: str = None,

    date: str = None,

    current_user=Depends(get_current_user),

    db: Session = Depends(get_db)

):

    if current_user["role"] != "student":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    query = db.query(Attendance).filter(Attendance.student_name ==current_user["username"])

    if course_name:

        query = query.filter(func.lower(Attendance.course_name)==course_name.lower())

    if date:

        query = query.filter(Attendance.date==date)

    attendance = query.all()

    return attendance

@router.get("/student/schedule")
def get_schedules(

    current_user=Depends(get_current_user),

    db: Session = Depends(get_db)

):

    return db.query(CourseSchedule).join(CourseStudent,CourseSchedule.id==CourseStudent.schedule_id).filter(

        CourseStudent.student_name ==
        current_user["username"]

    ).all()
