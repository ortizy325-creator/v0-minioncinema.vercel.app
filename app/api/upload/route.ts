import { put } from '@vercel/blob'
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file')
    const password = formData.get('password')

    if (password !== 'yahir123') return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    if (!(file instanceof File)) return NextResponse.json({ error: 'Archivo requerido' }, { status: 400 })
    if (file.size > 10 * 1024 * 1024 * 1024) return NextResponse.json({ error: 'El archivo supera el límite de 10 GB' }, { status: 413 })

    const blob = await put(`movies/${Date.now()}-${file.name}`, file, { access: 'private', addRandomSuffix: true })
    return NextResponse.json({ pathname: blob.pathname, filename: file.name, size: file.size })
  } catch (error) {
    console.error('[v0] Upload error:', error)
    return NextResponse.json({ error: 'No se pudo completar la subida' }, { status: 500 })
  }
}
