# app/repositories/_tx.py
from contextlib import nullcontext

def tx_ctx(db):
    """
    Session/Connection 모두 지원.
    이미 트랜잭션이 열려 있으면 no-op, 아니면 begin() 컨텍스트를 연다.
    """
    in_tx = False
    try:
        # SQLAlchemy 1.4/2.0: Session/Connection 둘 다 in_transaction() 지원
        in_tx = bool(db.in_transaction())
    except Exception:
        try:
            # 혹시 모를 구버전 대비
            in_tx = db.get_transaction() is not None
        except Exception:
            in_tx = False

    return nullcontext() if in_tx else db.begin()
