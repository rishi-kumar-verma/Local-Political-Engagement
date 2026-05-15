try:
    from bson import ObjectId  # type: ignore
except Exception:
    try:
        from bson.objectid import ObjectId  # type: ignore
    except Exception:
        class ObjectId:
            @classmethod
            def is_valid(cls, v):
                return isinstance(v, str) and len(v) > 0

            def __init__(self, v=None):
                self._v = v

            def __str__(self):
                return str(self._v)

            def __repr__(self):
                return f"ObjectId({self._v!r})"
