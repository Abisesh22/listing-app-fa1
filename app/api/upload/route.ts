import { type NextRequest, NextResponse } from "next/server"
import { PutObjectCommand } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { s3Client, getS3ObjectUrl, isValidImageType, generateUniqueFileName } from "@/lib/s3"

export async function POST(request: NextRequest) {
  try {
    const { fileName, fileType } = await request.json()

    // Validate required fields
    if (!fileName || !fileType) {
      return NextResponse.json({ error: "fileName and fileType are required" }, { status: 400 })
    }

    // Validate file type
    if (!isValidImageType(fileType)) {
      return NextResponse.json(
        {
          error: "Invalid file type. Only JPEG, PNG, WebP, and GIF images are allowed",
        },
        { status: 400 },
      )
    }

    // Generate unique file name
    const uniqueFileName = generateUniqueFileName(fileName)

    // Create S3 command
    const command = new PutObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME!,
      Key: uniqueFileName,
      ContentType: fileType,
      // Add metadata for better organization
      Metadata: {
        "original-name": fileName,
        "upload-timestamp": new Date().toISOString(),
      },
    })

    // Generate presigned URL (expires in 5 minutes)
    const presignedUrl = await getSignedUrl(s3Client, command, { expiresIn: 300 })

    // Generate the final accessible URL
    const imageUrl = getS3ObjectUrl(uniqueFileName)

    return NextResponse.json({
      presignedUrl,
      imageUrl,
      fileName: uniqueFileName,
    })
  } catch (error) {
    console.error("Error generating presigned URL:", error)
    return NextResponse.json(
      {
        error: "Failed to generate upload URL. Please check your S3 configuration.",
      },
      { status: 500 },
    )
  }
}
