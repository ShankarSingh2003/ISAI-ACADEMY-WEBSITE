import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

let client
let db

async function getDb() {
  if (db) return db
  client = new MongoClient(process.env.MONGO_URL)
  await client.connect()
  db = client.db(process.env.DB_NAME || 'isai_academy')
  return db
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders })
}

function json(data, init = {}) {
  return NextResponse.json(data, { ...init, headers: { ...corsHeaders, ...(init.headers || {}) } })
}

export async function GET(request, { params }) {
  try {
    const path = (params?.path || []).join('/')
    const db = await getDb()

    if (path === '' || path === undefined) {
      return json({ status: 'ok', service: 'ISAI Academy API', version: '1.0' })
    }

    if (path === 'admissions') {
      const items = await db.collection('admissions').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(200).toArray()
      return json({ admissions: items })
    }

    if (path === 'stats') {
      const count = await db.collection('admissions').countDocuments()
      return json({
        students: 4200 + count,
        countries: 12,
        successRate: 96,
        courses: 24,
        inquiries: count,
      })
    }

    return json({ error: 'Not found' }, { status: 404 })
  } catch (e) {
    return json({ error: e.message }, { status: 500 })
  }
}

export async function POST(request, { params }) {
  try {
    const path = (params?.path || []).join('/')
    const db = await getDb()
    const body = await request.json().catch(() => ({}))

    if (path === 'admissions') {
      const required = ['studentName', 'class', 'course', 'parentContact', 'city', 'mode']
      for (const k of required) {
        if (!body[k] || String(body[k]).trim() === '') {
          return json({ error: `Field "${k}" is required` }, { status: 400 })
        }
      }
      const doc = {
        id: uuidv4(),
        studentName: body.studentName,
        class: body.class,
        course: body.course,
        parentContact: body.parentContact,
        email: body.email || '',
        city: body.city,
        mode: body.mode,
        message: body.message || '',
        status: 'new',
        createdAt: new Date().toISOString(),
      }
      await db.collection('admissions').insertOne(doc)
      return json({ success: true, admission: doc })
    }

    if (path === 'newsletter') {
      if (!body.email) return json({ error: 'email required' }, { status: 400 })
      await db.collection('newsletter').updateOne(
        { email: body.email.toLowerCase() },
        { $set: { email: body.email.toLowerCase(), createdAt: new Date().toISOString() } },
        { upsert: true }
      )
      return json({ success: true })
    }

    return json({ error: 'Not found' }, { status: 404 })
  } catch (e) {
    return json({ error: e.message }, { status: 500 })
  }
}
