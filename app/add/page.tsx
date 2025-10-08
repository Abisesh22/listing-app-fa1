"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"

interface FormData {
  title: string
  make: string
  model: string
  year: string
  price: string
  mileage: string
  description: string
}

export default function AddCarPage() {
  const router = useRouter()
  const [formData, setFormData] = useState<FormData>({
    title: "",
    make: "",
    model: "",
    year: "",
    price: "",
    mileage: "",
    description: "",
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Please select an image file")
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image size must be less than 5MB")
      return
    }

    setImageFile(file)
    setError(null)

    // Create preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)

    // Upload to S3
    await uploadImage(file)
  }

  const uploadImage = async (file: File) => {
    setUploading(true)
    try {
      // Get presigned URL
      const uploadResponse = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: file.name,
          fileType: file.type,
        }),
      })

      if (!uploadResponse.ok) {
        throw new Error("Failed to get upload URL")
      }

      const { presignedUrl, imageUrl: finalImageUrl } = await uploadResponse.json()

      // Upload file to S3
      const s3Response = await fetch(presignedUrl, {
        method: "PUT",
        body: file,
        headers: {
          "Content-Type": file.type,
        },
      })

      if (!s3Response.ok) {
        throw new Error("Failed to upload image")
      }

      setImageUrl(finalImageUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to upload image")
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validation
    if (
      !formData.title ||
      !formData.make ||
      !formData.model ||
      !formData.year ||
      !formData.price ||
      !formData.mileage ||
      !formData.description
    ) {
      setError("All fields are required")
      return
    }

    if (!imageUrl) {
      setError("Please upload an image")
      return
    }

    setSubmitting(true)

    try {
      const response = await fetch("/api/cars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          imageUrl,
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to create car listing")
      }

      router.push("/")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create car listing")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Add New Car</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded">{error}</div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="title" className="text-white">
                    Title
                  </Label>
                  <Input
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white focus:border-orange-500"
                    placeholder="e.g., 2020 Honda Civic LX"
                  />
                </div>
                <div>
                  <Label htmlFor="make" className="text-white">
                    Make
                  </Label>
                  <Input
                    id="make"
                    name="make"
                    value={formData.make}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white focus:border-orange-500"
                    placeholder="e.g., Honda"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="model" className="text-white">
                    Model
                  </Label>
                  <Input
                    id="model"
                    name="model"
                    value={formData.model}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white focus:border-orange-500"
                    placeholder="e.g., Civic"
                  />
                </div>
                <div>
                  <Label htmlFor="year" className="text-white">
                    Year
                  </Label>
                  <Input
                    id="year"
                    name="year"
                    type="number"
                    value={formData.year}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white focus:border-orange-500"
                    placeholder="e.g., 2020"
                    min="1900"
                    max={new Date().getFullYear() + 1}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price" className="text-white">
                    Price (₹)
                  </Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    value={formData.price}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white focus:border-orange-500"
                    placeholder="e.g., 15000"
                    min="0"
                    step="0.01"
                  />
                </div>
                <div>
                  <Label htmlFor="mileage" className="text-white">
                    Mileage
                  </Label>
                  <Input
                    id="mileage"
                    name="mileage"
                    type="number"
                    value={formData.mileage}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-gray-700 text-white focus:border-orange-500"
                    placeholder="e.g., 50000"
                    min="0"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description" className="text-white">
                  Description
                </Label>
                <Textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="bg-gray-800 border-gray-700 text-white focus:border-orange-500 min-h-[100px]"
                  placeholder="Describe the car's condition, features, and any additional details..."
                />
              </div>

              <div>
                <Label htmlFor="image" className="text-white">
                  Car Image
                </Label>
                <Input
                  id="image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="bg-gray-800 border-gray-700 text-white file:bg-orange-500 file:text-white file:border-0 file:rounded file:px-4 file:py-2 file:mr-4 hover:file:bg-orange-600"
                />
                {uploading && <p className="text-orange-500 text-sm mt-2">Uploading image...</p>}
                {imagePreview && (
                  <div className="mt-4">
                    <div className="relative w-full h-48 rounded-lg overflow-hidden">
                      <Image src={imagePreview || "/placeholder.svg"} alt="Preview" fill className="object-cover" />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.push("/")}
                  className="flex-1 border-gray-700 text-white hover:bg-gray-800"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={submitting || uploading}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white"
                >
                  {submitting ? "Creating..." : "Add Car"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
