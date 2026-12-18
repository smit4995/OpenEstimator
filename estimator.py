"""Metric construction quantity and cost calculations."""
from math import isfinite

def estimate(length, width, depth, rate, waste=5):
    values = (length, width, depth, rate, waste)
    if not all(isfinite(v) and v >= 0 for v in values):
        raise ValueError('Inputs must be finite and nonnegative')
    net = length * width * depth
    gross = net * (1 + waste / 100)
    cost = gross * rate
    if not all(isfinite(v) for v in (net, gross, cost)):
        raise ValueError('Calculation exceeds numeric range')
    return {'net_m3': net, 'order_m3': gross, 'cost': cost}
