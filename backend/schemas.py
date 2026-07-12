from pydantic import BaseModel


class UserCreate(BaseModel):

    username: str
    password: str
    role: str


class UserLogin(BaseModel):

    username: str
    password: str


class AttendanceRequest(BaseModel):

    student_name: str


class ScheduleCreate(BaseModel):
    
    course_name: str
    day: str
    start_time: str
    end_time: str

class AddStudentRequest(BaseModel):

    student_name: str