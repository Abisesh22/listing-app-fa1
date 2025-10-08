import Link from "next/link"
import { Button } from "@/components/ui/button"

export function Navbar() {
  return (
    <nav className="bg-black border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-white text-xl font-bold">
              CarHub
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" className="text-white hover:text-orange-500 hover:bg-gray-900">
                Car List
              </Button>
            </Link>
            <Link href="/add">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">Add Car</Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
