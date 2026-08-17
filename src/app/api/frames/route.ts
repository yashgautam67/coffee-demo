import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const imagesDir = path.join(process.cwd(), 'images');
    
    if (!fs.existsSync(imagesDir)) {
      return NextResponse.json({ error: 'Images directory not found' }, { status: 404 });
    }

    const files = fs.readdirSync(imagesDir);
    
    // Filter for jpegs and sort them numerically based on the file name
    const frames = files
      .filter(file => file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg'))
      .sort((a, b) => {
        // Extract numbers for sorting (e.g. ezgif-frame-001.jpg -> 1)
        const matchA = a.match(/\d+/);
        const matchB = b.match(/\d+/);
        
        const numA = matchA ? parseInt(matchA[0], 10) : 0;
        const numB = matchB ? parseInt(matchB[0], 10) : 0;
        
        return numA - numB;
      })
      .map(file => `/api/frames/${file}`);

    return NextResponse.json({ frames });
  } catch (error) {
    console.error('Error reading frames directory:', error);
    return NextResponse.json({ error: 'Failed to read frames' }, { status: 500 });
  }
}
