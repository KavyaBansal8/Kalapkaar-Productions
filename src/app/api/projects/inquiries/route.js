// src/app/api/projects/inquiries/route.js
import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/mongoose';
import ProjectInquiry from '../../../../models/ProjectInquiry';
import { isAdminRequest } from '../../../../lib/adminAuth';

export async function POST(request) {
  try {
    const body = await request.json();
    await dbConnect();

    const inquiry = await ProjectInquiry.create(body);
    return NextResponse.json({ success: true, inquiry }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function GET(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }

  try {
    await dbConnect();
    const inquiries = await ProjectInquiry.find({}).sort({ createdAt: -1 });
    
    return NextResponse.json({ success: true, inquiries }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
