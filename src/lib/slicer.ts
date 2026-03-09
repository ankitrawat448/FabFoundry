import { exec } from 'child_process'
import { promisify } from 'util'
import path from 'path'
import os from 'os'
import fs from 'fs/promises'

const execAsync = promisify(exec)

export interface SlicerResult {
  filamentGrams: number
  printHours: number
  price: number
}

export async function sliceModel(params: {
  modelUrl: string
  material: string
  size: string
}): Promise<SlicerResult> {
  // In production: download model, run PrusaSlicer CLI, parse output
  // For now, return estimated values based on size
  const sizeMultiplier = params.size === 'Small' ? 0.6 : params.size === 'Large' ? 2.0 : 1.0
  const materialUpcharge = params.material === 'Resin' ? 1.4 : params.material === 'PETG' ? 1.2 : 1.0

  const baseGrams = 45 * sizeMultiplier
  const baseHours = 3.5 * sizeMultiplier

  const filamentGrams = Math.round(baseGrams * materialUpcharge)
  const printHours = parseFloat((baseHours * materialUpcharge).toFixed(1))

  // Pricing formula: (filamentGrams × 0.03) + (printHours × 1.50) + 25% platform fee
  const materialCost = filamentGrams * 0.03
  const timeCost = printHours * 1.5
  const baseCost = materialCost + timeCost
  const price = parseFloat((baseCost * 1.25).toFixed(2))

  return { filamentGrams, printHours, price }
}

export function calculatePrice(params: {
  filamentGrams: number
  printHours: number
  material: string
  size: string
  quantity: number
}): { subtotal: number; shipping: number; total: number } {
  const materialUpcharge = params.material === 'Resin' ? 1.4 : params.material === 'PETG' ? 1.2 : 1.0
  const sizeMultiplier = params.size === 'Small' ? 0.75 : params.size === 'Large' ? 1.75 : 1.0

  const materialCost = params.filamentGrams * 0.03 * materialUpcharge
  const timeCost = params.printHours * 1.5
  const platformFee = (materialCost + timeCost) * 0.25
  const unitPrice = (materialCost + timeCost + platformFee) * sizeMultiplier

  const subtotal = parseFloat((unitPrice * params.quantity).toFixed(2))
  const shipping = subtotal > 50 ? 0 : 4.99
  const total = parseFloat((subtotal + shipping).toFixed(2))

  return { subtotal, shipping, total }
}
