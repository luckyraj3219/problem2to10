import { NextRequest, NextResponse } from 'next/server';

const requestCounts = new Map<string, { count: number; resetTime: number }>()

const RATE_LIMIT = 10
const WINDOW_MS = 60 * 1000

function getClientIP(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for')
  const realIP = req.headers.get('x-real-ip')
  return forwarded?.split(',')[0] || realIP || 'unknown'
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const clientData = requestCounts.get(ip)
  
  if (!clientData || now > clientData.resetTime) {
    requestCounts.set(ip, { count: 1, resetTime: now + WINDOW_MS })
    return false
  }
  
  if (clientData.count >= RATE_LIMIT) {
    return true
  }
  
  clientData.count++
  return false
}

export async function GET(req: NextRequest) {
  const clientIP = getClientIP(req)
  
  if (isRateLimited(clientIP)) {
    return NextResponse.json(
      { error: 'Too Many Requests', message: 'Rate limit exceeded. Try again later.' },
      { status: 429 }
    )
  }
  
  const clientData = requestCounts.get(clientIP)
  const remaining = RATE_LIMIT - (clientData?.count || 0)
  
  return NextResponse.json({
    message: 'API call successful!',
    remaining: remaining,
    resetTime: new Date((clientData?.resetTime || 0)).toISOString()
  })
}

export async function POST(req: NextRequest) {
  const clientIP = getClientIP(req)
  
  if (isRateLimited(clientIP)) {
    return NextResponse.json(
      { error: 'Too Many Requests', message: 'Rate limit exceeded. Try again later.' },
      { status: 429 }
    )
  }
  
  const body = await req.json()
  
  return NextResponse.json({
    message: 'POST request successful!',
    data: body,
    timestamp: new Date().toISOString()
  })
}
