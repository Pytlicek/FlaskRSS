import os
from datetime import timedelta

basedir = os.path.abspath(os.path.dirname(__file__))


class Config(object):
    SECRET_KEY = "SecretPass"

    if os.environ.get("FLASK_ENV") == "TEST":
        SQLALCHEMY_DATABASE_URI = "sqlite:///" + os.path.join(
            basedir, "./tests/test.db"
        )
    else:
        SQLALCHEMY_DATABASE_URI = "sqlite:///" + os.path.join(
            basedir, "app.db"
        )

    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Keep users logged in for 30 days
    PERMANENT_SESSION_LIFETIME = timedelta(days=30)
    REMEMBER_COOKIE_DURATION = timedelta(days=30)
    REMEMBER_COOKIE_SAMESITE = "Lax"
    SESSION_COOKIE_SAMESITE = "Lax"
    # SQLALCHEMY_ECHO = True
