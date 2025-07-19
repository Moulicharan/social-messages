import UserModel from '@/model/User';
import { getServerSession } from 'next-auth/next';
import dbConnect from '@/lib/dbConnect';
import { User } from 'next-auth';
import { authOptions } from '../../auth/[...nextauth]/options';

// Define the params interface for better type safety
interface RouteParams {
  params: Promise<{
    messageid: string;
  }>;
}

export async function DELETE(
  request: Request,
  { params }: RouteParams
) {
  try {
    // Await params before using its properties
    const { messageid } = await params;
    
    // Add validation for messageid
    if (!messageid) {
      return Response.json(
        { success: false, message: 'Message ID is required' },
        { status: 400 }
      );
    }

    const messageId = messageid;
    
    // Connect to database
    await dbConnect();
    
    // Get user session
    const session = await getServerSession(authOptions);
    
    // Check for session and user before assignment
    if (!session || !session.user) {
      return Response.json(
        { success: false, message: 'Not authenticated' },
        { status: 401 }
      );
    }

    // Now TypeScript knows session.user exists
    // Map _id to id to satisfy NextAuth User type requirements
    const _user: User = {
      ...session.user,
      id: session.user._id || ''
    };
    console.log(_user);
    
    // Validate messageId format (assuming it's a MongoDB ObjectId)
    if (!messageId.match(/^[0-9a-fA-F]{24}$/)) {
      return Response.json(
        { success: false, message: 'Invalid message ID format' },
        { status: 400 }
      );
    }

    // Delete the message - use _id since that's what your MongoDB document uses
    const updateResult = await UserModel.updateOne(
      { _id: session.user._id },
      { $pull: { messages: { _id: messageId } } }
    );

    if (updateResult.modifiedCount === 0) {
      return Response.json(
        { message: 'Message not found or already deleted', success: false },
        { status: 404 }
      );
    }

    return Response.json(
      { message: 'Message deleted successfully', success: true },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting message:', error);
    return Response.json(
      { message: 'Internal server error', success: false },
      { status: 500 }
    );
  }
}