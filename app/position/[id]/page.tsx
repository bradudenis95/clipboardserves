"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
const ArrowLeft = () => <span>←</span>
import CandidateCard from "@/components/candidate-card"
import { supabase } from "@/supabase/supabase"
import { Candidate, Position } from "@/lib/types"
import {
  mapToCandidateExperiences,
  mapToCandidateShifts,
  mapToCandidateSkills,
} from "@/lib/utils"
import { Loader2 } from "lucide-react"

export default function CandidateBrowser({
  params,
}: {
  params: { id: string }
}) {
  const router = useRouter()
  const { id } = params // blog ID from URL
  const [candidates, setCandidates] = useState<Candidate[]>()
  const [position, setPosition] = useState<Position>()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const getPosition = async (id: string) => {
    setIsLoading(true)
    try {
      const { data: positionData } = await supabase
        .from("positions")
        .select("*")
        .eq("id", id)
        .maybeSingle()
      setPosition(positionData as Position)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const getCandidates = async (id: string) => {
    setIsLoading(true)
    try {
      const { data: candidateData } = await supabase
        .from("candidates")
        .select(
          `
            *,
            positions(*)
            `
        )
        .eq("position_id", id)

      const candidateArray = candidateData
        ? await Promise.all(
            candidateData.map(async (candidate) => {
              const { data: candidateShiftData } = await supabase
                .from("candidate_shifts")
                .select("*")
                .eq("candidate_id", candidate.id)
                .maybeSingle()
              candidate.shifts = mapToCandidateShifts(candidateShiftData)

              const { data: candidateExperienceData } = await supabase
                .from("candidate_experience")
                .select("*")
                .eq("candidate_id", candidate.id)
                .maybeSingle()

              candidate.experience = mapToCandidateExperiences(
                candidateExperienceData
              )

              const { data: candidateAvailabilityData } = await supabase
                .from("candidate_availability")
                .select("*")
                .eq("candidate_id", candidate.id)
                .maybeSingle()
              candidate.availability = candidateAvailabilityData
              candidate.skills = mapToCandidateSkills(candidate)
              return candidate
            })
          )
        : []
      console.log({ candidateArray })
      setCandidates(candidateArray as Candidate[])
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleNext = () => {
    if (candidates && candidates.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % candidates.length)
    }
  }

  const handlePrevious = () => {
    if (candidates && candidates.length > 0) {
      setCurrentIndex(
        (prev) => (prev - 1 + candidates.length) % candidates.length
      )
    }
  }

  const onBack = () => {
    router.push(`/`)
  }

  useEffect(() => {
    getCandidates(id as string)
    getPosition(id as string)
  }, [id])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-black" />
        <span className="mt-2">Loading data...</span>
      </div>
    )
  }

  if (candidates && candidates?.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="bg-primary text-primary-foreground px-4 py-4">
          <div className="max-w-sm mx-auto flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ArrowLeft />
            </Button>
            <h1 className="text-lg font-semibold">
              {position?.name} Candidates
            </h1>
          </div>
        </div>
        <div className="px-4 py-8 text-center">
          <p className="text-muted-foreground">
            No candidates available for this position.
          </p>
        </div>
      </div>
    )
  }

  if (candidates && candidates.length > 0) {
    const currentCandidate = candidates[currentIndex]

    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-primary text-primary-foreground px-4 py-4">
          <div className="max-w-sm mx-auto flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              <ArrowLeft />
            </Button>
            <h1 className="text-lg font-semibold">
              {position?.name} Candidates
            </h1>
            <div className="ml-auto text-sm text-primary-foreground/80">
              {currentIndex + 1} of {candidates.length}
            </div>
          </div>
        </div>

        {/* Candidate Card */}
        <div className="px-4 py-6 bg-muted">
          <CandidateCard
            candidate={currentCandidate}
            onNext={handleNext}
            onPrevious={handlePrevious}
            showNavigation={candidates.length > 1}
          />
        </div>
      </div>
    )
  }
}
