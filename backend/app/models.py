from pydantic import BaseModel

### input req -POST
class HeatEquationParams(BaseModel):
    alpha: float
    x_max: float
    dt: float
    nx: int
    nt: int
    solver: str


### output req
class HeatEquationResponse(BaseModel):
    solution: list[list[float]]
