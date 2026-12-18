import unittest
from estimator import estimate

class EstimateTests(unittest.TestCase):
    def test_normal(self):
        r = estimate(10,5,.15,200,5)
        self.assertAlmostEqual(r['net_m3'],7.5)
        self.assertAlmostEqual(r['order_m3'],7.875)
        self.assertAlmostEqual(r['cost'],1575)
    def test_zero(self):
        self.assertEqual(estimate(0,5,1,200)['cost'],0)
    def test_negative(self):
        with self.assertRaises(ValueError): estimate(-1,5,1,200)
    def test_nonfinite(self):
        with self.assertRaises(ValueError): estimate(float('inf'),5,1,200)
    def test_overflow(self):
        with self.assertRaises(ValueError): estimate(1e308,5,1,200)
