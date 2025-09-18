import { NextRequest, NextResponse } from 'next/server';
import { testDatabaseConnection, createSampleData } from '@/src/lib/db-test';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const createSample = searchParams.get('createSample') === 'true';

    // Test database connection
    const testResult = await testDatabaseConnection();

    if (!testResult.success) {
      return NextResponse.json(
        {
          error: 'Database connection failed',
          details: testResult.error
        },
        { status: 500 }
      );
    }

    let sampleResult = null;
    if (createSample) {
      sampleResult = await createSampleData();
    }

    return NextResponse.json({
      message: 'Database test completed successfully',
      connection: testResult,
      sampleData: sampleResult,
      timestamp: new Date().toISOString(),
      environment: {
        nodeEnv: process.env.NODE_ENV,
        hasMongoUri: !!process.env.MONGODB_URI,
        mongoUriPrefix: process.env.MONGODB_URI?.substring(0, 20) + '...'
      }
    });

  } catch (error) {
    console.error('Database test API error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error during database test',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action } = await request.json();

    if (action === 'createSample') {
      const result = await createSampleData();
      return NextResponse.json(result);
    }

    if (action === 'testConnection') {
      const result = await testDatabaseConnection();
      return NextResponse.json(result);
    }

    return NextResponse.json(
      { error: 'Invalid action. Use "createSample" or "testConnection"' },
      { status: 400 }
    );

  } catch (error) {
    console.error('Database test POST error:', error);
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}