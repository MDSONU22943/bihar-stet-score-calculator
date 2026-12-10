import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from starlette.concurrency import run_in_threadpool
from .parser import analyze_pdf, THRESHOLDS, MAX_BYTES
app=FastAPI(title='Bihar STET Score Calculator')
app.add_middleware(CORSMiddleware,allow_origins=os.getenv('CORS_ORIGINS','http://localhost:5173').split(','),allow_methods=['GET','POST'],allow_headers=['*'])
@app.get('/api/v1/health')
def health(): return {'status':'ok'}
@app.get('/api/v1/categories')
def categories(): return THRESHOLDS
@app.post('/api/v1/analyze')
async def analyze(file:UploadFile=File(...), category:str=Form(...)):
    try:
        data=await file.read(MAX_BYTES+1)
        return await run_in_threadpool(analyze_pdf,data,category)
    except ValueError as e:
        raise HTTPException(422,str(e)) from e
    finally:
        await file.close()
