import { NextResponse, type NextRequest } from "next/server";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  ScanCommand,
  PutCommand,
} from "@aws-sdk/lib-dynamodb";

const dynamoClient = new DynamoDBClient({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const docClient = DynamoDBDocumentClient.from(dynamoClient);

export async function GET() {
  try {
    const data = await docClient.send(
      new ScanCommand({
        TableName: process.env.DYNAMO_CARS_TABLE!,
      })
    );

    const cars = data.Items || [];
    cars.sort(
      (a, b) =>
        new Date(b.createdAt || 0).getTime() -
        new Date(a.createdAt || 0).getTime()
    );

    return NextResponse.json(cars);
  } catch (error: any) {
    console.error("Error fetching cars:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to fetch cars" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, make, model, year, price, mileage, description, imageUrl } =
      body;

    if (
      !title ||
      !make ||
      !model ||
      !year ||
      !price ||
      !mileage ||
      !description ||
      !imageUrl
    ) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const car = {
      id: crypto.randomUUID(),
      title,
      make,
      model,
      year: Number(year),
      price: Number(price),
      mileage: Number(mileage),
      description,
      imageUrl,
      createdAt: new Date().toISOString(),
    };

    await docClient.send(
      new PutCommand({
        TableName: process.env.DYNAMO_CARS_TABLE!,
        Item: car,
      })
    );

    return NextResponse.json(
      { message: "Car created successfully", car },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Error creating car:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to create car" },
      { status: 500 }
    );
  }
}
