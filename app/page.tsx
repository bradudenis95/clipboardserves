"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { supabase } from "@/supabase/supabase"
import { Position } from "@/lib/types"

export default function HomePage() {
  const router = useRouter()

  const [positions, setPositions] = useState<Position[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const setSelectedPosition = (id: number) => {
    router.push(`/position/${id}`)
  }

  const getPositions = async () => {
    setIsLoading(true)
    try {
      const { data: positionData } = await supabase
        .from("positions")
        .select("*")
        .order("display_order")

      setPositions(positionData as Position[])
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getPositions()
  }, [])

  return (
    <div className="min-h-screen bg-muted">
      {/* Header */}
      <div className="bg-primary text-primary-foreground px-4 py-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-balance">Clipboard Served</h1>
          <p className="text-primary-foreground/70 mt-2 text-pretty">
            Browse illustrative candidate profiles to see how it works!
          </p>
        </div>
      </div>

      {/* Position Selection */}
      <div className="px-4 py-4 md:py-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 gap-6 md:gap-8 mb-8 md:mb-12 max-w-sm mx-auto">
            {isLoading ? (
              <div className="flex justify-center items-center h-full">
                <div className="w-4 h-4 animate-spin border-2 border-t-2 border-gray-200 rounded-full"></div>
              </div>
            ) : (
              positions.slice(0, 3).map((position) => (
                <Card
                  key={position.id}
                  className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-gray-400 bg-white overflow-hidden w-full border border-transparent group"
                  onClick={() => setSelectedPosition(position.id)}
                >
                  <div className="flex flex-row h-20 pl-4 group">
                    <div className="w-2/5">
                      <div className="w-full h-full rounded-lg overflow-hidden">
                        <img
                          src={position.image_url || "/placeholder.svg"}
                          alt={position.name}
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    </div>
                    <div className="w-3/5 p-3 ml-2 flex flex-col justify-center">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {position.name}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {position.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            )}

            <div className="max-w-sm mx-auto text-center bg-yellow-50 border border-gray-200 rounded-lg p-4">
              <p className="text-gray-700 text-sm leading-relaxed italic">
                Interested? Submit{" "}
                <a
                  href="https://forms.gle/N9xS31Q3gxbPFToh7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sky-500 hover:text-sky-600 underline font-medium"
                >
                  this form
                </a>{" "}
                to see your matches. Email emily@clipboardworks.com with
                questions.
              </p>
            </div>

            {isLoading ? (
              <div className="flex justify-center items-center h-full">
                <div className="w-4 h-4 animate-spin border-2 border-t-2 border-gray-200 rounded-full"></div>
              </div>
            ) : (
              positions.slice(3).map((position) => (
                <Card
                  key={position.id}
                  className="cursor-pointer transition-all duration-300 hover:shadow-lg hover:border-gray-400 bg-white overflow-hidden w-full border border-transparent group"
                  onClick={() => setSelectedPosition(position.id)}
                >
                  <div className="flex flex-row h-20 pl-4 group">
                    <div className="w-2/5">
                      <div className="w-full h-full rounded-lg overflow-hidden">
                        <img
                          src={position.image_url || "/placeholder.svg"}
                          alt={position.name}
                          className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                    </div>
                    <div className="w-3/5 p-3 ml-2 flex flex-col justify-center">
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {position.name}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {position.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
