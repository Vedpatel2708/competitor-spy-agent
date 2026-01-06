from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from models import SpyRequest, SpyReport
from graph_agent import app_graph

app = FastAPI(title="Spy Agent API")

# Allow Frontend to talk to Backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/run-spy", response_model=SpyReport)
async def run_spy_agent(request: SpyRequest):
    """
    Triggers the AI Agent workflow.
    """
    try:
        inputs = {"target": request.target_company, "url": request.target_url}
        result = await app_graph.ainvoke(inputs)
        return result['final_report']
    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    # Run with: python main.py
    uvicorn.run(app, host="0.0.0.0", port=8000)