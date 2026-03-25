import { describe, it, expect } from 'vitest'
import { 
  randomDraw, 
  weightedDraw, 
  matchScores, 
  calculatePrizePool, 
  distributePrizes 
} from '../drawEngine'

describe('Draw Engine - randomDraw()', () => {
  it('should return exactly 5 numbers', () => {
    const draw = randomDraw()
    expect(draw).toHaveLength(5)
  })

  it('should return numbers between 1 and 45 inclusive', () => {
    const draw = randomDraw()
    draw.forEach(num => {
      expect(num).toBeGreaterThanOrEqual(1)
      expect(num).toBeLessThanOrEqual(45)
    })
  })

  it('should not have duplicate numbers', () => {
    const draw = randomDraw()
    const unique = new Set(draw)
    expect(unique.size).toBe(5)
  })

  it('should have a roughly uniform distribution over many runs', () => {
    const counts: Record<number, number> = {}
    for (let i = 1; i <= 45; i++) counts[i] = 0
    
    const runs = 1000
    for (let i = 0; i < runs; i++) {
      const draw = randomDraw()
      draw.forEach(n => counts[n]++)
    }

    // Expected hits per number: (1000 runs * 5 numbers) / 45 slots = 111.1
    // We expect every number to be hit at least some minimum times (e.g., > 50)
    Object.values(counts).forEach(count => {
      expect(count).toBeGreaterThan(50)
    })
  })
})

describe('Draw Engine - weightedDraw()', () => {
  it('should return 5 unique numbers in range 1-45', () => {
    const draw = weightedDraw([], 'least_common')
    expect(draw).toHaveLength(5)
    expect(new Set(draw).size).toBe(5)
    draw.forEach(n => {
      expect(n).toBeGreaterThanOrEqual(1)
      expect(n).toBeLessThanOrEqual(45)
    })
  })

  it('should favor least common numbers when direction is least_common', () => {
    // Number 1 appears 20 times, Number 2 appears 0 times
    const scores = Array.from({ length: 20 }, () => 1)
    
    let count1 = 0
    let count2 = 0
    const runs = 200

    for (let i = 0; i < runs; i++) {
      const draw = weightedDraw(scores, 'least_common')
      if (draw.includes(1)) count1++
      if (draw.includes(2)) count2++
    }

    // Number 2 (freq 0) should be picked significantly more often than Number 1 (freq 20)
    expect(count2).toBeGreaterThan(count1)
  })

  it('should favor most common numbers when direction is most_common', () => {
    // Number 7 dominates the field
    const scores = Array.from({ length: 50 }, () => 7)
    
    let count7 = 0
    const runs = 100
    for (let i = 0; i < runs; i++) {
      const draw = weightedDraw(scores, 'most_common')
      if (draw.includes(7)) count7++
    }

    // Number 7 should be in almost every draw (highly likely)
    expect(count7).toBeGreaterThan(80)
  })

  it('should handle empty scores array', () => {
    const draw = weightedDraw([], 'most_common')
    expect(draw).toHaveLength(5)
    expect(new Set(draw).size).toBe(5)
  })
})

describe('Draw Engine - matchScores()', () => {
  it('should correctly identify 5 matches', () => {
    const res = matchScores([1, 2, 3, 4, 5], [1, 2, 3, 4, 5])
    expect(res.matchCount).toBe(5)
    expect(res.tier).toBe('five_match')
    expect(res.matchedNumbers).toEqual([1, 2, 3, 4, 5])
  })

  it('should correctly identify 3 matches', () => {
    const res = matchScores([1, 2, 3, 4, 5], [1, 2, 3, 6, 7])
    expect(res.matchCount).toBe(3)
    expect(res.tier).toBe('three_match')
    expect(res.matchedNumbers).toEqual([1, 2, 3])
  })

  it('should return none for matches < 3', () => {
    const res = matchScores([1, 2, 3, 4, 5], [1, 2, 6, 7, 8])
    expect(res.matchCount).toBe(2)
    expect(res.tier).toBe('none')
  })

  it('should handle empty user scores', () => {
    const res = matchScores([], [1, 2, 3, 4, 5])
    expect(res.matchCount).toBe(0)
    expect(res.tier).toBe('none')
  })
})

describe('Draw Engine - calculatePrizePool()', () => {
  it('should calculate pools correctly for monthly subscribers', () => {
    const pools = calculatePrizePool({ monthly: 100, yearly: 0 }, 0)
    // 100 * 9.99 = 999
    expect(pools.totalPool).toBe(999)
    // 999 * 0.40 = 399.6
    expect(pools.fiveMatchPool).toBe(399.60)
    expect(pools.fourMatchPool).toBe(349.65) // 999 * 0.35
    expect(pools.threeMatchPool).toBe(249.75) // 999 * 0.25
  })

  it('should calculate pools correctly for yearly subscribers', () => {
    const pools = calculatePrizePool({ monthly: 0, yearly: 12 }, 0)
    // 12 * 8.25 = 99
    expect(pools.totalPool).toBe(99)
    expect(pools.fiveMatchPool).toBe(Number((99 * 0.4).toFixed(2)))
  })

  it('should include carryover in fiveMatchPool', () => {
    const pools = calculatePrizePool({ monthly: 10, yearly: 10 }, 500)
    const expectedFromSubscribers = (10 * 9.99) + (10 * 8.25) // 99.9 + 82.5 = 182.4
    const expectedFiveMatch = Number((182.4 * 0.4 + 500).toFixed(2))
    expect(pools.fiveMatchPool).toBe(expectedFiveMatch)
  })
})

describe('Draw Engine - distributePrizes()', () => {
  const mockPools = {
    totalPool: 1000,
    fiveMatchPool: 400,
    fourMatchPool: 350,
    threeMatchPool: 250
  }

  it('should split pools correctly among winners', () => {
    const entries = [
      { userId: 'u1', tier: 'five_match' },
      { userId: 'u2', tier: 'five_match' },
      { userId: 'u3', tier: 'four_match' }
    ]
    const res = distributePrizes(entries, mockPools)
    
    const u1Res = res.results.find(r => r.userId === 'u1')
    expect(u1Res?.prizeAmount).toBe(200) // 400 / 2
    
    const u3Res = res.results.find(r => r.userId === 'u3')
    expect(u3Res?.prizeAmount).toBe(350) // 350 / 1
    
    expect(res.jackpotRolls).toBe(false)
    expect(res.jackpotAmount).toBe(0)
  })

  it('should set jackpotRolls=true if no five_match winners', () => {
    const entries = [
      { userId: 'u1', tier: 'three_match' }
    ]
    const res = distributePrizes(entries, mockPools)
    expect(res.jackpotRolls).toBe(true)
    expect(res.jackpotAmount).toBe(400)
  })

  it('should round prize amounts to 2 decimal places', () => {
    const entries = [
      { userId: 'u1', tier: 'three_match' },
      { userId: 'u2', tier: 'three_match' },
      { userId: 'u3', tier: 'three_match' }
    ]
    const res = distributePrizes(entries, mockPools)
    // 250 / 3 = 83.3333... -> 83.33
    expect(res.results[0].prizeAmount).toBe(83.33)
  })
})
