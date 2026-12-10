from fastapi import Depends,HTTPException,status
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
from sqlalchemy.orm import Session

from app.database.connection import get_db
from app.models.user import User
from app.core.security import decode_access_token

security_scheme=HTTPBearer()

def get_current_user(
    credentials:HTTPAuthorizationCredentials=Depends(security_scheme),
    db:Session=Depends(get_db)
):
    token=credentials.credentials

    payload=decode_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            details="invalid or expired authentication token",
            headers={"WWW-Authenticate":"Bearer"}
        )

    user_id=payload.get("sub")
    try:
        user_id =int(user_id)
    except(TypeError,ValueError):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            details="invalid authentication token"
        )
    user=db.query(User).filter(User.id===user_id).first()

    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            details="User not found"
        )
    
    if user.account-status!="active":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            details="your account is inactive"
        )

    return user
