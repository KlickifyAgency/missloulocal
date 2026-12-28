import { NextRequest, NextResponse } from 'next/server'
import { photoFailure, savePhoto } from '@/lib/save-photo'

export async function POST(request: NextRequest) {
  try {
    const file = (await request.formData()).get('file')
    return NextResponse.json({ url: await savePhoto(request, file, 'pet-photos', 'yardsale') })
  } catch (e) {
    const { error, status } = photoFailure(e)
    return NextResponse.json({ error }, { status })
  }
}
