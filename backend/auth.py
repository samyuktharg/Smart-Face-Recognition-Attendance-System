import os

from datetime import datetime
from datetime import timedelta
from datetime import timezone

from jose import jwt
from jose import JWTError

from passlib.context import CryptContext

from dotenv import load_dotenv


# =========================================
# LOAD ENV VARIABLES
# =========================================
load_dotenv()

# =========================================
# ENV VARIABLES
# =========================================
SECRET_KEY = os.getenv("SECRET_KEY")

ALGORITHM = os.getenv(
    "ALGORITHM",
    "HS256"
)

ACCESS_TOKEN_EXPIRE_MINUTES = int(
    os.getenv(
        "ACCESS_TOKEN_EXPIRE_MINUTES",
        60
    )
)

# =========================================
# PASSWORD HASHING
# =========================================
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

# =========================================
# HASH PASSWORD
# =========================================
def hash_password(password):

    return pwd_context.hash(password)

# =========================================
# VERIFY PASSWORD
# =========================================
def verify_password(
    plain_password,
    hashed_password
):

    return pwd_context.verify(
        plain_password,
        hashed_password
    )

# =========================================
# CREATE JWT TOKEN
# =========================================
def create_access_token(data: dict):

    to_encode = data.copy()

    # Timezone-aware UTC datetime
    expire = datetime.now(
        timezone.utc
    ) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp": expire
    })

    encoded_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt

# =========================================
# VERIFY JWT TOKEN
# =========================================
def verify_token(token: str):

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return payload

    except JWTError:

        return None