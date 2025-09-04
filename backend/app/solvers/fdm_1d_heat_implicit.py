import numpy as np

def fdm(N, L, h, k, dt, nt):
    return solve(N, L, h, k, dt, nt)

def initial_condition(N):
    x = np.linspace(0, 1, N + 2)
    u = np.zeros_like(x)
    u[int((N + 2) / 2)] = 1.0  # heat at the center
    return u

def solve(N, L, h, k, dt, nt):
    u = initial_condition(N)
    u_t_all = np.zeros((nt + 1, N + 2))
    u_t_all[0] = u

    for n in range(1, nt + 1):
        u_t_minus_1 = u_t_all[n - 1]
        u_t_minus_2 = u_t_all[n - 2] if n > 1 else u_t_all[0]

        gamma = np.zeros(N, dtype='float64')   # lower diag
        beta  = np.zeros(N, dtype='float64')   # upper diag
        alpha = np.zeros(N, dtype='float64')   # main diag
        f = np.zeros(N, dtype='float64')       # RHS

        for i in range(1, N + 1):
            f[i - 1] = u_t_minus_1[i]
            alpha[i - 1] = 1 + (2 * k * dt) / h**2
            beta[i - 1] = - (k * dt) / h**2
            gamma[i - 1] = - (k * dt) / h**2

        u_new_t = thomas(gamma, alpha, beta, f)

        u_new = np.zeros(N + 2)
        u_new[1:N + 1] = u_new_t
        u_new[0] = 0       # Dirichlet BC
        u_new[-1] = 0

        u_t_all[n] = u_new
        yield n, u_t_all.tolist()

def thomas(lower, diag, upper, rhs):
    N = len(rhs)
    cp = np.zeros(N, dtype='float64')
    dp = np.zeros(N, dtype='float64')
    X = np.zeros(N, dtype='float64')

    cp[0] = upper[0] / diag[0]
    dp[0] = rhs[0] / diag[0]

    for i in range(1, N):
        denom = diag[i] - lower[i] * cp[i - 1]
        cp[i] = upper[i] / denom
        dp[i] = (rhs[i] - lower[i] * dp[i - 1]) / denom

    X[N - 1] = dp[N - 1]
    for i in range(N - 2, -1, -1):
        X[i] = dp[i] - cp[i] * X[i + 1]

    return X
