import os


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "change-this-development-key")
    # Use digits only, including country code. Example: 91XXXXXXXXXX
    WHATSAPP_NUMBER = os.environ.get("WHATSAPP_NUMBER", "918148085422")
    BRAND_NAME = "NanMei"
