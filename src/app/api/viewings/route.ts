import { NextRequest, NextResponse } from 'next/server';
import { proxyLeadRequest } from '../../../lib/leadProxy';

export async function POST(request: NextRequest): Promise<NextResponse> {
  return proxyLeadRequest(request, '/api/viewings', 'white-caves-web-viewings');
}
