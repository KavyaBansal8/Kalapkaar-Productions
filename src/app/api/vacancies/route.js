// src/app/api/vacancies/route.js
import { NextResponse } from 'next/server';
import dbConnect from '../../../lib/mongoose';
import Vacancy from '../../../models/Vacancy';
import { isAdminRequest } from '../../../lib/adminAuth';

export async function GET() {
  try {
    await dbConnect();
    const vacancies = await Vacancy.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ vacancies }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    await dbConnect();
    
    const vacancy = await Vacancy.create(body);
    return NextResponse.json({ vacancy }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
