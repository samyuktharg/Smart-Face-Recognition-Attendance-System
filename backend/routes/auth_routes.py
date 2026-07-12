from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from sqlalchemy import func

from database import get_db

from models import User

from schemas import UserCreate
from schemas import UserLogin

from auth import hash_password
from auth import verify_password
from auth import create_access_token

from student_registration import register_face


router = APIRouter()


@router.post("/signup")
def signup(
    user: UserCreate,
    db: Session = Depends(get_db)
):

    existing_user = db.query(User).filter(
        func.lower(User.username) == user.username.lower()
    ).first()

    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="Username already exists"
        )

    hashed_pw = hash_password(
        user.password
    )

    new_user = User(
        username=user.username.lower(),
        password=hashed_pw,
        role=user.role
    )

    if user.role.lower() == "student":

        result = register_face(user.username.lower())

        if result == "FACE_EXISTS":

            raise HTTPException(
                status_code=400,
                detail=(
                    "This face is already "
                    "registered"
                )
            )

        if result is False:

            raise HTTPException(
                status_code=400,
                detail=(
                    "Face registration "
                    "cancelled"
                )
            )

    db.add(new_user)

    db.commit()

    return {
        "message": "User created"
    }


@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    db_user = db.query(User).filter(
        func.lower(User.username) == form_data.username.lower()
    ).first()

    if not db_user:

        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    valid_password = verify_password(
        form_data.password,
        db_user.password
    )

    if not valid_password:

        raise HTTPException(
            status_code=401,
            detail="Invalid credentials"
        )

    token = create_access_token(
        {
            "id": db_user.id,
            "username": db_user.username,
            "role": db_user.role
        }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": db_user.role
    }