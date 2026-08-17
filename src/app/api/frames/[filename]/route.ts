import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function GET(request: Request, { params }: { params: Promise<{ filename: string }> }) {
  try {
    const resolvedParams = await params;
    const { filename } = resolvedParams;
    
    // Ensure we don't have path traversal attacks
    const safeFilename = path.basename(filename);
    const filePath = path.join(process.cwd(), 'images', safeFilename);
    
    if (!fs.existsSync(filePath)) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const fileBuffer = fs.readFileSync(filePath);
    
    // Determine content type based on extension
    const ext = path.extname(safeFilename).toLowerCase();
    const contentType = ext === '.png' ? 'image/png' : 'image/jpeg';
    
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': contentType,
        // Cache aggressively for 1 year
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Error serving frame:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
