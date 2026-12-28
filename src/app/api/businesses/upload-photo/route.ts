import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { photoFailure, savePhoto } from '@/lib/save-photo'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const businessId = String(formData.get('businessId') ?? '')
    if (!/^[0-9a-f-]{36}$/i.test(businessId)) return NextResponse.json({ error: 'Missing businessId' }, { status: 400 })

    const { data: biz } = await supabase.from('businesses').select('photo_url, photos').eq('id', businessId).single()
    if (!biz) return NextResponse.json({ error: 'Business not found' }, { status: 404 })
    // This form is public, so it may fill an empty photo but never replace one.
    if (biz.photo_url || biz.photos?.length) return NextResponse.json({ error: 'This business already has a photo. Email info@klickifyagency.com to change it.' }, { status: 409 })

    const url = await savePhoto(request, formData.get('file'), 'business-photos/listings', businessId)
    const { error } = await supabase.from('businesses').update({ photo_url: url }).eq('id', businessId).is('photo_url', null)
    if (error) throw error
    return NextResponse.json({ success: true, url })
  } catch (e) {
    const { error, status } = photoFailure(e)
    return NextResponse.json({ error }, { status })
  }
}
