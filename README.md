# CarHub - Car Listing Web App

A minimal car listing web application built with Next.js, MongoDB, and AWS S3.

## Features

- **Car Listings**: Browse all available cars in a responsive grid layout
- **Add Cars**: Submit new car listings with image upload
- **Image Storage**: Direct S3 upload using presigned URLs
- **Responsive Design**: Mobile-friendly interface with dark theme

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Database**: MongoDB
- **File Storage**: AWS S3
- **Deployment**: Vercel

## Setup Instructions

### 1. Clone and Install

\`\`\`bash
git clone <repository-url>
cd car-listing-app
npm install
\`\`\`

### 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

\`\`\`bash
cp .env.example .env.local
\`\`\`

Required environment variables:

\`\`\`env
# Next.js
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/<dbname>?retryWrites=true&w=majority

# AWS S3
AWS_ACCESS_KEY_ID=your_access_key_id
AWS_SECRET_ACCESS_KEY=your_secret_access_key
AWS_REGION=your-region-1
S3_BUCKET_NAME=your-s3-bucket-name
\`\`\`

### 3. MongoDB Setup

1. Create a MongoDB Atlas account or use a local MongoDB instance
2. Create a database named `car-listings`
3. The `cars` collection will be created automatically

### 4. AWS S3 Setup

1. Create an S3 bucket in your AWS account
2. Configure bucket permissions for public read access on uploaded images
3. Create an IAM user with S3 permissions:
   - `s3:PutObject`
   - `s3:PutObjectAcl`
   - `s3:GetObject`

Example S3 bucket policy for public read access:

\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-bucket-name/*"
    }
  ]
}
\`\`\`

### 5. Run the Application

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to see the application.

## API Routes

- `GET /api/cars` - Fetch all cars
- `POST /api/cars` - Create a new car listing
- `POST /api/upload` - Generate S3 presigned URL for image upload

## Database Schema

Cars collection:

\`\`\`typescript
{
  _id: ObjectId,
  title: string,
  make: string,
  model: string,
  year: number,
  price: number,
  mileage: number,
  description: string,
  imageUrl: string,
  createdAt: Date
}
\`\`\`

## Image Upload Flow

1. User selects an image file
2. Client requests presigned URL from `/api/upload`
3. Client uploads image directly to S3 using presigned URL
4. Form submission includes the final S3 image URL
5. Car data with image URL is saved to MongoDB

## Deployment

This app is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request
