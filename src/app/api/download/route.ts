import { NextRequest, NextResponse } from 'next/server';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest) {
  try {
    // Create a temporary archive of the project
    const projectDir = process.cwd();
    const tempDir = path.join(projectDir, 'temp');
    const archivePath = path.join(tempDir, 'german-learning-platform.tar.gz');
    
    // Create temp directory if it doesn't exist
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }
    
    // Remove existing archive if it exists
    if (fs.existsSync(archivePath)) {
      fs.unlinkSync(archivePath);
    }
    
    // Create the archive
    execSync(`tar -czf "${archivePath}" --exclude=node_modules --exclude=.git --exclude=*.log --exclude=temp --exclude=*.tar.gz -C "${projectDir}" .`);
    
    // Read the file
    const fileBuffer = fs.readFileSync(archivePath);
    
    // Clean up the temporary file
    fs.unlinkSync(archivePath);
    
    // Return the file as a download
    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/gzip',
        'Content-Disposition': 'attachment; filename="german-learning-platform.tar.gz"',
        'Content-Length': fileBuffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('Error creating download:', error);
    return NextResponse.json(
      { error: 'Failed to create download file' },
      { status: 500 }
    );
  }
}