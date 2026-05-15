from typing import Dict

def mock_verify(aadhaar_number: str) -> Dict[str, str]:
    # Very small deterministic mock: last 4 digits decide ward
    last4 = aadhaar_number[-4:] if len(aadhaar_number) >= 4 else aadhaar_number
    ward = (int(last4) % 20) + 1
    return {"status": "verified", "ward_number": str(ward)}
