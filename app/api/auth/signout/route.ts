import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(request: Request) {
  const supabase = createClient()
  
  // This executes the sign out and actively clears the relevant session cookies
  await supabase.auth.signOut()

  const url = new URL('/', request.url)
  return NextResponse.redirect(url, { status: 302 })
}
