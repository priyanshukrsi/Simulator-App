from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.models import HeatEquationParams, HeatEquationResponse
from app.solvers.fdm_1d_heat_implicit import fdm as fdm_implicit

app = FastAPI(title="PDE Heat Equation API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.post("/solve", response_model=HeatEquationResponse)
def solve_heat(params: HeatEquationParams):
    if params.solver != "FDM-IMPLICIT":
        raise HTTPException(status_code=400, detail="Only FDM-IMPLICIT solver is implemented.")
    
    dx = params.x_max / (params.nx + 1)
    k = params.alpha
    solution_over_time = []

    for n, result in fdm_implicit(N=params.nx, L=params.x_max, h=dx, k=k, dt=params.dt, nt=params.nt):
        solution_over_time = result

    return {"solution": solution_over_time}
