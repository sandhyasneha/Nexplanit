import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'
import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

// MongoDB connection
let client
let db

// Supabase client (server-side, service role - bypasses RLS). Created once.
let supabaseClient
function getSupabase() {
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) return null
  if (!supabaseClient) {
    supabaseClient = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false } }
    )
  }
  return supabaseClient
}

// Persist a contact submission. Prefers Supabase; falls back to MongoDB on any error.
async function storeSubmission(submission) {
  const supabase = getSupabase()
  if (supabase) {
    const { error } = await supabase.from('contact_messages').insert({
      id: submission.id,
      name: submission.name,
      email: submission.email,
      company: submission.company || null,
      message: submission.message,
    })
    if (!error) return 'supabase'
    console.error('Supabase insert error, falling back to MongoDB:', error)
  }
  const database = await connectToMongo()
  await database.collection('contact_messages').insertOne(submission)
  return 'mongo'
}

// List recent submissions. Prefers Supabase; falls back to MongoDB.
async function listSubmissions() {
  const supabase = getSupabase()
  if (supabase) {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100)
    if (!error) return data || []
    console.error('Supabase select error, falling back to MongoDB:', error)
  }
  const database = await connectToMongo()
  const messages = await database.collection('contact_messages')
    .find({})
    .sort({ createdAt: -1 })
    .limit(100)
    .toArray()
  return messages.map(({ _id, ...rest }) => rest)
}

async function connectToMongo() {
  if (!process.env.MONGO_URL) {
    throw new Error('MONGO_URL is not configured')
  }
  if (!client) {
    client = new MongoClient(process.env.MONGO_URL)
    await client.connect()
    db = client.db(process.env.DB_NAME)
  }
  return db
}

// Helper function to handle CORS
function handleCORS(response) {
  response.headers.set('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*')
  response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  response.headers.set('Access-Control-Allow-Credentials', 'true')
  return response
}

// Attempt to deliver the contact submission via email (Resend).
// Safe no-op when RESEND_API_KEY / package are not configured yet.
async function deliverContactEmail({ name, email, company, message }) {
  if (!process.env.RESEND_API_KEY) {
    return { sent: false, reason: 'no_api_key' }
  }
  try {
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    const fromAddress = process.env.CONTACT_FROM_EMAIL || 'Nexplan IT Website <onboarding@resend.dev>'
    const toAddress = process.env.CONTACT_TO_EMAIL || 'info@nexplanit.com'
    const text = `New enterprise inquiry from nexplanit.com\n\nName: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\n\nMessage:\n${message}`
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: `New contact request from ${name}`,
      text,
    })
    if (error) {
      console.error('Resend error:', error)
      return { sent: false, reason: 'provider_error' }
    }
    return { sent: true }
  } catch (err) {
    console.error('Email delivery failed:', err)
    return { sent: false, reason: 'exception' }
  }
}

// OPTIONS handler for CORS
export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

// Route handler function
async function handleRoute(request, { params }) {
  const { path = [] } = params
  const route = `/${path.join('/')}`
  const method = request.method

  try {
    if (route === '/root' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: 'Hello World' }))
    }
    if (route === '/' && method === 'GET') {
      return handleCORS(NextResponse.json({ message: 'Hello World' }))
    }

    // Contact form submission - POST /api/contact
    if (route === '/contact' && method === 'POST') {
      const body = await request.json()
      const name = (body.name || '').trim()
      const email = (body.email || '').trim()
      const company = (body.company || '').trim()
      const message = (body.message || '').trim()

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      if (!name || !emailValid || message.length < 5) {
        return handleCORS(NextResponse.json(
          { ok: false, error: 'Please provide your name, a valid email, and a short message.' },
          { status: 400 }
        ))
      }

      const submission = {
        id: uuidv4(),
        name,
        email,
        company,
        message,
        createdAt: new Date(),
      }

      const storage = await storeSubmission(submission)

      const delivery = await deliverContactEmail({ name, email, company, message })

      return handleCORS(NextResponse.json({ ok: true, id: submission.id, emailSent: delivery.sent, storage }))
    }

    // Admin helper - GET /api/contact (list recent submissions)
    if (route === '/contact' && method === 'GET') {
      const cleaned = await listSubmissions()
      return handleCORS(NextResponse.json(cleaned))
    }

    // Status endpoints - POST /api/status
    if (route === '/status' && method === 'POST') {
      const db = await connectToMongo()
      const body = await request.json()
      if (!body.client_name) {
        return handleCORS(NextResponse.json({ error: 'client_name is required' }, { status: 400 }))
      }
      const statusObj = { id: uuidv4(), client_name: body.client_name, timestamp: new Date() }
      await db.collection('status_checks').insertOne(statusObj)
      return handleCORS(NextResponse.json(statusObj))
    }

    // Status endpoints - GET /api/status
    if (route === '/status' && method === 'GET') {
      const db = await connectToMongo()
      const statusChecks = await db.collection('status_checks').find({}).limit(1000).toArray()
      const cleanedStatusChecks = statusChecks.map(({ _id, ...rest }) => rest)
      return handleCORS(NextResponse.json(cleanedStatusChecks))
    }

    return handleCORS(NextResponse.json({ error: `Route ${route} not found` }, { status: 404 }))
  } catch (error) {
    console.error('API Error:', error)
    return handleCORS(NextResponse.json({ error: 'Internal server error' }, { status: 500 }))
  }
}

export const GET = handleRoute
export const POST = handleRoute
export const PUT = handleRoute
export const DELETE = handleRoute
export const PATCH = handleRoute
