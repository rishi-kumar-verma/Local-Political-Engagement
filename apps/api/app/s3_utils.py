import os
import uuid
from typing import BinaryIO

import boto3

BUCKET = os.getenv("S3_BUCKET")
REGION = os.getenv("AWS_REGION", "us-east-1")

def upload_fileobj_to_s3(fileobj: BinaryIO, filename: str) -> str:
    if not BUCKET:
        raise RuntimeError("S3_BUCKET not configured")
    key = f"uploads/{uuid.uuid4().hex}-{filename}"
    s3 = boto3.client("s3", region_name=REGION)
    s3.upload_fileobj(fileobj, BUCKET, key, ExtraArgs={"ACL": "public-read"})
    url = f"https://{BUCKET}.s3.amazonaws.com/{key}"
    return url
