"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Heart, MapPin, Filter, Search, ArrowLeft } from "lucide-react"

export default function SearchPage() {
  const [favorites, setFavorites] = useState<number[]>([])
  const [distance, setDistance] = useState([25])
  const [showFilters, setShowFilters] = useState(false)

  const pets = [
    {
      id: 1,
      name: "Luna",
      breed: "Golden Retriever Mix",
      age: "2 years",
      size: "Large",
      gender: "Female",
      location: "Happy Paws Shelter, Austin, TX",
      distance: "5 miles away",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Good with kids", "House trained", "Friendly", "Vaccinated"],
      description: "Luna is a sweet and gentle girl who loves playing fetch and cuddling on the couch.",
    },
    {
      id: 2,
      name: "Whiskers",
      breed: "Domestic Shorthair",
      age: "1 year",
      size: "Medium",
      gender: "Male",
      location: "Feline Friends Rescue, Austin, TX",
      distance: "8 miles away",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Indoor cat", "Playful", "Affectionate", "Spayed/Neutered"],
      description: "Whiskers is a playful young cat who loves toys and sunny windowsills.",
    },
    {
      id: 3,
      name: "Max",
      breed: "German Shepherd",
      age: "3 years",
      size: "Large",
      gender: "Male",
      location: "Second Chance Animal Rescue, Austin, TX",
      distance: "12 miles away",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Trained", "Loyal", "Active", "Good with dogs"],
      description: "Max is a well-trained and loyal companion who loves outdoor adventures.",
    },
    {
      id: 4,
      name: "Bella",
      breed: "Labrador Mix",
      age: "4 years",
      size: "Large",
      gender: "Female",
      location: "Austin Animal Center, Austin, TX",
      distance: "3 miles away",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Gentle", "Good with kids", "House trained", "Calm"],
      description: "Bella is a calm and gentle dog who would make a perfect family companion.",
    },
    {
      id: 5,
      name: "Mittens",
      breed: "Persian Mix",
      age: "5 years",
      size: "Medium",
      gender: "Female",
      location: "Cat Haven Rescue, Austin, TX",
      distance: "15 miles away",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Quiet", "Indoor cat", "Lap cat", "Senior friendly"],
      description: "Mittens is a quiet and affectionate cat who loves to curl up in your lap.",
    },
    {
      id: 6,
      name: "Rocky",
      breed: "Pit Bull Mix",
      age: "2 years",
      size: "Large",
      gender: "Male",
      location: "Austin Pets Alive!, Austin, TX",
      distance: "7 miles away",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Energetic", "Playful", "Loves people", "Strong"],
      description: "Rocky is an energetic and loving dog who enjoys playing and meeting new people.",
    },
  ]

  const toggleFavorite = (petId: number) => {
    setFavorites((prev) => (prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId]))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <ArrowLeft className="h-5 w-5" />
              <Heart className="h-6 w-6 text-orange-500" />
              <span className="text-lg font-bold text-gray-900">PetConnect</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Link href="/favorites">
                <Button variant="ghost" className="relative">
                  <Heart className="h-5 w-5" />
                  {favorites.length > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                      {favorites.length}
                    </Badge>
                  )}
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="ghost">Profile</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-80">
            <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button variant="ghost" size="sm" className="lg:hidden" onClick={() => setShowFilters(!showFilters)}>
                  <Filter className="h-4 w-4" />
                </Button>
              </div>

              <div className={`space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}>
                {/* Location */}
                <div>
                  <Label htmlFor="location" className="text-sm font-medium mb-2 block">
                    Location
                  </Label>
                  <Input id="location" placeholder="Enter zip code or city" defaultValue="Austin, TX" />
                </div>

                {/* Distance */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Distance: {distance[0]} miles</Label>
                  <Slider value={distance} onValueChange={setDistance} max={100} min={5} step={5} className="w-full" />
                </div>

                {/* Species */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Species</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All animals" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All animals</SelectItem>
                      <SelectItem value="dog">Dogs</SelectItem>
                      <SelectItem value="cat">Cats</SelectItem>
                      <SelectItem value="rabbit">Rabbits</SelectItem>
                      <SelectItem value="bird">Birds</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Age */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Age</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Any age" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any age</SelectItem>
                      <SelectItem value="young">Young (0-2 years)</SelectItem>
                      <SelectItem value="adult">Adult (2-7 years)</SelectItem>
                      <SelectItem value="senior">Senior (7+ years)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Size */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Size</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Any size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any size</SelectItem>
                      <SelectItem value="small">Small</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="large">Large</SelectItem>
                      <SelectItem value="extra-large">Extra Large</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Gender */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Gender</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Any gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any gender</SelectItem>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Special Needs */}
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Special Characteristics</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="good-with-kids" />
                      <Label htmlFor="good-with-kids" className="text-sm">
                        Good with kids
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="good-with-dogs" />
                      <Label htmlFor="good-with-dogs" className="text-sm">
                        Good with dogs
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="good-with-cats" />
                      <Label htmlFor="good-with-cats" className="text-sm">
                        Good with cats
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="house-trained" />
                      <Label htmlFor="house-trained" className="text-sm">
                        House trained
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox id="special-needs" />
                      <Label htmlFor="special-needs" className="text-sm">
                        Special needs
                      </Label>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-orange-500 hover:bg-orange-600">
                  <Search className="mr-2 h-4 w-4" />
                  Apply Filters
                </Button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Available Pets in Austin, TX</h1>
              <p className="text-gray-600">
                {pets.length} pets found within {distance[0]} miles
              </p>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
              {pets.map((pet) => (
                <Card key={pet.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img src={pet.image || "/placeholder.svg"} alt={pet.name} className="w-full h-48 object-cover" />
                    <Button
                      size="sm"
                      variant="secondary"
                      className={`absolute top-3 right-3 ${
                        favorites.includes(pet.id)
                          ? "bg-red-100 text-red-600 hover:bg-red-200"
                          : "bg-white/90 hover:bg-white"
                      }`}
                      onClick={() => toggleFavorite(pet.id)}
                    >
                      <Heart className={`h-4 w-4 ${favorites.includes(pet.id) ? "fill-current" : ""}`} />
                    </Button>
                    <div className="absolute bottom-3 left-3">
                      <Badge variant="secondary" className="bg-white/90 text-gray-700">
                        <MapPin className="h-3 w-3 mr-1" />
                        {pet.distance}
                      </Badge>
                    </div>
                  </div>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{pet.name}</CardTitle>
                    <CardDescription>
                      {pet.breed} • {pet.age} • {pet.gender}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-3">{pet.description}</p>
                    <p className="text-xs text-gray-500 mb-3">{pet.location}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {pet.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {pet.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{pet.tags.length - 3} more
                        </Badge>
                      )}
                    </div>
                    <Link href={`/pets/${pet.id}`}>
                      <Button className="w-full bg-orange-500 hover:bg-orange-600">View Details</Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Pets
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
