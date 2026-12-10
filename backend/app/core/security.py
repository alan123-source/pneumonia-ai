from datetime import datetime,timedelta,timezone

import jwt

from pwdlib import PasswordHash

from app.core.config import settings

password_hash=PasswordHash.recommended()

def hash_password(password:str)->str:

    """hash a users password"""
    return password_hash.hash(password)

def verify_password(plain_password:str,hashed_password:str)->bool:

    """verify a password against its stored hash"""
    return password_hash.verify(plain_password,hashed_password)


def create_access_token(data:dict) -> str:

    to_encode=data.copy()
    expire=datetime.now(timezone.utc) + timedelta(
        minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )

    to_encode.update({
        "exp":expire
    })

    encoded_jwt=jwt.encode(
        to_encode,
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM
    )

    return encoded_jwt

def decode_access_token(token:str):

    try:
        payload=jwt.decode(
            token,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM]
        )

        user_id=payload.get("sub")

        if user_id is None:
            return None
        return payload
    except jwt.InvalidTokenError:
        return None