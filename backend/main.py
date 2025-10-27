#!/usr/bin/env python

from fastapi import FastAPI
from src.api.routes import main_router

app = FastAPI()
app.include_router(main_router)
