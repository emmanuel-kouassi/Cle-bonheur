import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateEstimate } from './calculateEstimate.js'

const input = { location: 'Rosny-sous-Bois', type: 'T2', surface: 45, bedrooms: 1, capacity: 4, amenities: ['balcon', 'parking'] }
test('déterministe', () => assert.deepEqual(calculateEstimate(input), calculateEstimate(input)))
test('net < brut et min <= max', () => {
  const r = calculateEstimate(input)
  assert.ok(r.net.max < r.gross.max)
  assert.ok(r.net.min <= r.net.max)
})
test('plus de surface => plus de revenu', () => {
  assert.ok(calculateEstimate({ ...input, surface: 80 }).net.max > calculateEstimate(input).net.max)
})
