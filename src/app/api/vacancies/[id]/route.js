// src/app/api/vacancies/[id]/route.js
import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongoose';
import Vacancy from '../../../../models/Vacancy';
import { isAdminRequest } from '../../../../lib/adminAuth';

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const vacancy = await Vacancy.findById(params.id);
    
    if (!vacancy) {
      return NextResponse.json({ error: 'Vacancy not found' }, { status: 404 });
    }
    
    return NextResponse.json({ vacancy }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    await dbConnect();
    
    const vacancy = await Vacancy.findByIdAndUpdate(params.id, body, {
      new: true,
      runValidators: true
    });
    
    if (!vacancy) {
      return NextResponse.json({ error: 'Vacancy not found' }, { status: 404 });
    }
    
    return NextResponse.json({ vacancy }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const vacancy = await Vacancy.findByIdAndDelete(params.id);
    
    if (!vacancy) {
      return NextResponse.json({ error: 'Vacancy not found' }, { status: 404 });
    }
    
    return NextResponse.json({ message: 'Vacancy deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
