/**
 * Draw Engine - Pure utility functions for the Golf Charity Platform draw system.
 * These functions are isolated from the database and API.
 */

/**
 * Generates 5 unique random numbers between 1 and 45 using Fisher-Yates shuffle.
 */
export function randomDraw(): number[] {
  const pool = Array.from({ length: 45 }, (_, i) => i + 1)
  
  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  
  return pool.slice(0, 5)
}

/**
 * Picks 5 unique numbers based on frequency of provided scores.
 */
export function weightedDraw(
  allScores: number[], 
  direction: 'least_common' | 'most_common'
): number[] {
  const counts: Record<number, number> = {}
  for (let i = 1; i <= 45; i++) counts[i] = 0
  allScores.forEach(s => {
    if (s >= 1 && s <= 45) counts[s]++
  })

  // Calculate weights
  const weights: Array<{ num: number, weight: number }> = []
  for (let i = 1; i <= 45; i++) {
    const freq = counts[i]
    if (direction === 'least_common') {
      weights.push({ num: i, weight: 1 / (freq + 1) })
    } else {
      weights.push({ num: i, weight: freq + 1 })
    }
  }

  // Normalize weights
  const totalWeight = weights.reduce((sum, w) => sum + w.weight, 0)
  const distribution = weights.map(w => ({ num: w.num, prob: w.weight / totalWeight }))

  // Weighted random sampling without replacement
  const result: number[] = []
  const available = [...distribution]

  while (result.length < 5 && available.length > 0) {
    const r = Math.random()
    let cumulative = 0
    let selectedIndex = -1

    for (let i = 0; i < available.length; i++) {
      cumulative += available[i].prob
      if (r <= cumulative) {
        selectedIndex = i
        break
      }
    }

    // Fallback if Math.random() is exactly 1 or rounding issues
    if (selectedIndex === -1) selectedIndex = available.length - 1

    const picked = available.splice(selectedIndex, 1)[0]
    result.push(picked.num)

    // Re-normalize remaining probabilities
    const remainingWeight = available.reduce((sum, a) => sum + a.prob, 0)
    if (remainingWeight > 0) {
      available.forEach(a => a.prob /= remainingWeight)
    }
  }

  // Fill rest with random if needed (edge case)
  if (result.length < 5) {
    const others = randomDraw().filter(n => !result.includes(n))
    while (result.length < 5 && others.length > 0) {
      result.push(others.shift()!)
    }
  }

  return result
}

/**
 * Compares user scores against drawn numbers to determine tier.
 */
export function matchScores(userScores: number[], drawnNumbers: number[]) {
  const drawnSet = new Set(drawnNumbers)
  const matchedNumbers = userScores.filter(s => drawnSet.has(s))
  const matchCount = matchedNumbers.length

  let tier: 'none' | 'three_match' | 'four_match' | 'five_match' = 'none'
  if (matchCount === 5) tier = 'five_match'
  else if (matchCount === 4) tier = 'four_match'
  else if (matchCount === 3) tier = 'three_match'

  return {
    matchCount,
    tier,
    matchedNumbers
  }
}

/**
 * Calculates prize pools based on subscribers and carryover.
 */
export function calculatePrizePool(
  planBreakdown: { monthly: number, yearly: number }, 
  jackpotCarryover: number
) {
  // Plan fees
  const MONTHLY_FEE = 9.99
  const YEARLY_EQUIVALENT = 8.25

  const totalPool = (planBreakdown.monthly * MONTHLY_FEE) + (planBreakdown.yearly * YEARLY_EQUIVALENT)
  
  const fiveMatchPool = (totalPool * 0.40) + jackpotCarryover
  const fourMatchPool = totalPool * 0.35
  const threeMatchPool = totalPool * 0.25

  return {
    totalPool: Number(totalPool.toFixed(2)),
    fiveMatchPool: Number(fiveMatchPool.toFixed(2)),
    fourMatchPool: Number(fourMatchPool.toFixed(2)),
    threeMatchPool: Number(threeMatchPool.toFixed(2))
  }
}

/**
 * Distributes pools among winners by tier.
 */
export function distributePrizes(
  entries: Array<{ userId: string, tier: string }>, 
  pools: ReturnType<typeof calculatePrizePool>
) {
  const winners: Record<string, string[]> = {
    five_match: [],
    four_match: [],
    three_match: []
  }

  entries.forEach(e => {
    if (winners[e.tier]) winners[e.tier].push(e.userId)
  })

  const results: Array<{ userId: string, tier: string, prizeAmount: number }> = []
  
  // Distribute
  const tiers = [
    { key: 'five_match', pool: pools.fiveMatchPool },
    { key: 'four_match', pool: pools.fourMatchPool },
    { key: 'three_match', pool: pools.threeMatchPool }
  ]

  const fiveMatchFound = winners.five_match.length > 0

  tiers.forEach(({ key, pool }) => {
    const tierWinners = winners[key]
    if (tierWinners.length > 0) {
      const amountPerWinner = Number((pool / tierWinners.length).toFixed(2))
      tierWinners.forEach(userId => {
        results.push({ userId, tier: key, prizeAmount: amountPerWinner })
      })
    }
  })

  return {
    results,
    jackpotRolls: !fiveMatchFound,
    jackpotAmount: fiveMatchFound ? 0 : pools.fiveMatchPool
  }
}
