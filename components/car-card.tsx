import Image from "next/image"
import type { Car } from "@/lib/types"

interface CarCardProps {
  car: Car
}

export function CarCard({ car }: CarCardProps) {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-800">
      <div className="relative h-48 w-full">
        <Image
          src={car.imageUrl || "/placeholder.svg"}
          alt={car.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-white text-lg font-semibold mb-2 line-clamp-1">{car.title}</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-300 text-sm">
            {car.make} {car.model}
          </span>
          <span className="text-gray-400 text-sm">{car.year}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-orange-500 text-xl font-bold">₹{car.price.toLocaleString()}</span>
          <span className="text-gray-400 text-sm">{car.mileage.toLocaleString()} mi</span>
        </div>
      </div>
    </div>
  )
}
