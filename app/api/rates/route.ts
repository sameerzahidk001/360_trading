import { NextResponse } from 'next/server'
import { getLiveRates } from '@/lib/forex'

export const revalidate = 60

export async function GET() {
  try {
    const data = await getLiveRates()
    return NextResponse.json(data)
  } catch {
    return NextResponse.json({ error: 'Failed to fetch rates' }, { status: 500 })
  }
}
