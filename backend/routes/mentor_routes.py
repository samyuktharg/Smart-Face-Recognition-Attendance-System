from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session
from schemas import ScheduleCreate,AddStudentRequest
from database import get_db
from dependencies import get_current_user
from models import Attendance,CourseSchedule,CourseStudent,User
import subprocess
import sys

router = APIRouter()


@router.get("/mentor/attendance")
def get_all_attendance(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    if current_user["role"] != "mentor":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    attendance = (
        db.query(Attendance)
        .join(
            CourseSchedule,
            Attendance.schedule_id ==
            CourseSchedule.id
        )
        .filter(
            CourseSchedule.mentor_id ==
            current_user["id"]
        )
        .all()
    )

    return attendance


@router.get("/mentor/attendance/search")
def search_attendance(

    course_name: str = None,

    student_name: str = None,

    date: str = None,

    current_user=Depends(get_current_user),

    db: Session = Depends(get_db)

):

    if current_user["role"] != "mentor":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    query = db.query(Attendance).join(CourseSchedule,Attendance.schedule_id ==CourseSchedule.id).filter(CourseSchedule.mentor_id ==current_user["id"])

    if course_name:

        query = query.filter(func.lower(Attendance.course_name)==course_name.lower())

    if student_name:

        query = query.filter(func.lower(Attendance.student_name)==student_name.lower())

    if date:

        query = query.filter(Attendance.date==date)

    attendance = query.all()

    return attendance


@router.post("/mentor/schedule")
def create_schedule(

    data: ScheduleCreate,

    current_user=Depends(get_current_user),

    db: Session = Depends(get_db)

):

    if current_user["role"] != "mentor":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    existing = db.query(
        CourseSchedule
    ).filter(

        CourseSchedule.day ==
        data.day,

        CourseSchedule.start_time <
        data.end_time,

        CourseSchedule.end_time >
        data.start_time

    ).first()

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Time slot already taken"
        )

    schedule = CourseSchedule(

        mentor_id=current_user["id"],

        course_name=data.course_name,

        day=data.day,

        start_time=data.start_time,

        end_time=data.end_time

    )

    db.add(schedule)

    db.commit()

    return {
        "message":
        "Schedule created"
    }


@router.get("/mentor/schedule")
def get_schedules(

    current_user=Depends(get_current_user),

    db: Session = Depends(get_db)

):

    return db.query(
        CourseSchedule
    ).filter(

        CourseSchedule.mentor_id ==
        current_user["id"]

    ).all()

@router.post("/mentor/mark-attendance")
def mark_attendance(

    current_user=Depends(
        get_current_user
    )

):

    if current_user["role"] != "mentor":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    subprocess.Popen(

        [

            sys.executable,

            "attendance_camera.py",

            str(
                current_user["id"]
            )

        ]

    )

    return {

        "message":

        "Attendance started"

    }

@router.post("/mentor/course/{schedule_id}/student")
def add_student_to_course(

    schedule_id: int,

    data: AddStudentRequest,

    current_user=Depends(
        get_current_user
    ),

    db: Session = Depends(
        get_db
    )

):

    if current_user["role"] != "mentor":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    schedule = db.query(
        CourseSchedule
    ).filter(

        CourseSchedule.id ==
        schedule_id,

        CourseSchedule.mentor_id ==
        current_user["id"]

    ).first()

    if not schedule:

        raise HTTPException(
            status_code=404,
            detail="Course not found"
        )

    student = db.query(
        User
    ).filter(

        func.lower(
            User.username
        ) == data.student_name.lower(),

        User.role == "student"

    ).first()

    if not student:

        raise HTTPException(
            status_code=404,
            detail="Student not found"
        )

    existing = db.query(
        CourseStudent
    ).filter(

        CourseStudent.schedule_id ==
        schedule_id,

        func.lower(
            CourseStudent.student_name
        ) ==
        data.student_name.lower()

    ).first()

    if existing:

        raise HTTPException(
            status_code=400,
            detail="Student already enrolled"
        )

    enrollment = CourseStudent(

        schedule_id=schedule_id,

        student_name=
        data.student_name.lower()

    )

    db.add(enrollment)

    db.commit()

    return {
        "message":
        "Student added"
    }

@router.get("/mentor/course/{schedule_id}/students")
def get_course_students(

    schedule_id: int,

    current_user=Depends(
        get_current_user
    ),

    db: Session = Depends(
        get_db
    )

):

    if current_user["role"] != "mentor":

        raise HTTPException(
            status_code=403,
            detail="Access denied"
        )

    schedule = db.query(
        CourseSchedule
    ).filter(

        CourseSchedule.id ==
        schedule_id,

        CourseSchedule.mentor_id ==
        current_user["id"]

    ).first()

    if not schedule:

        raise HTTPException(
            status_code=404,
            detail="Course not found"
        )

    students = db.query(
        CourseStudent
    ).filter(

        CourseStudent.schedule_id ==
        schedule_id

    ).all()

    return students