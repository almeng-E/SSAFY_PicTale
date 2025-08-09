from sqlalchemy import (
    Column, BigInteger, Integer, String, Text, Boolean, DateTime
)
from sqlalchemy.sql import func
from sqlalchemy.orm import declarative_base

Base = declarative_base()

class Tale(Base):
    __tablename__ = 'tales'

    tale_id = Column(BigInteger, primary_key=True, autoincrement=True)
    scenario_id = Column(BigInteger, nullable=False)

    tale_title = Column(String(50), nullable=False)
    tale_cover = Column(String(255))
    publish = Column(Boolean, nullable=False, default=True, server_default='1')  # MySQL TINYINT(1) 호환
    tale_summary = Column(Text)
    tale_date = Column(DateTime, nullable=False, server_default=func.now())

    subject_id = Column(BigInteger, nullable=False)
    user_id = Column(BigInteger, nullable=False)

    reaction_img = Column(String(255))
    tale_state = Column(Integer, nullable=False, default=0, server_default='0')
    reaction_count = Column(BigInteger, nullable=False, default=0, server_default='0')
