"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Heart, ArrowLeft, MapPin, Calendar, Ruler, User, Shield, MessageCircle, Share2 } from "lucide-react"
import { ApplicationForm } from "@/components/application-form"

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Mock data - in real app, this would be fetched based on params.id
  const pet = {
    id: Number.parseInt(params.id),
    name: "Luna",
    breed: "Golden Retriever Mix",
    age: "2 years",
    size: "Large (65 lbs)",
    gender: "Female",
    color: "Golden",
    location: "Happy Paws Shelter, Austin, TX",
    distance: "5 miles away",
    images: [
      "/placeholder.svg?height=500&width=600",
      "/placeholder.svg?height=500&width=600",
      "/placeholder.svg?height=500&width=600",
      "/placeholder.svg?height=500&width=600",
    ],
    tags: ["Good with kids", "House trained", "Friendly", "Vaccinated", "Spayed", "Microchipped"],
    healthStatus: {
      vaccinated: true,
      spayedNeutered: true,
      microchipped: true,
      healthChecked: true,
    },
    story:
      "Meet Luna, a sweet and gentle 2-year-old Golden Retriever mix who's looking for her forever family! Luna came to us when her previous family could no longer care for her due to a move. She's a well-socialized dog who loves people of all ages and gets along wonderfully with children. Luna is house-trained, knows basic commands, and walks beautifully on a leash. She enjoys playing fetch, going for walks, and cuddling on the couch after a day of fun. Luna would do best in a home with a yard where she can run and play, but she's also content with daily walks and indoor playtime. She's looking for a family who will give her the love and attention she deserves!",
    personality: [
      "Friendly and outgoing",
      "Gentle with children",
      "Loves to play fetch",
      "Enjoys car rides",
      "Good with other dogs",
      "House trained",
      "Knows basic commands",
    ],
    idealHome: [
      "Family with children welcome",
      "Home with a yard preferred",
      "Active family who enjoys walks",
      "Someone who's home regularly",
      "Experience with large dogs helpful",
    ],
    shelter: {
      name: "Happy Paws Shelter",
      address: "123 Pet Street, Austin, TX 78701",
      phone: "(512) 555-0123",
      email: "info@happypaws.org",
      website: "www.happypaws.org",
      hours: "Mon-Sat: 10am-6pm, Sun: 12pm-5pm",
    },
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/search" className="flex items-center space-x-2">
              <ArrowLeft className="h-5 w-5" />
              <span className="text-sm text-gray-600">Back to Search</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsFavorite(!isFavorite)}
                className={isFavorite ? "text-red-600" : ""}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`} />
              </Button>
              <Button variant="ghost" size="sm">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img
                  src={pet.images[currentImageIndex] || "/placeholder.svg"}
                  alt={`${pet.name} - Image ${currentImageIndex + 1}`}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex space-x-2 justify-center">
                    {pet.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-3 h-3 rounded-full ${index === currentImageIndex ? "bg-white" : "bg-white/50"}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {/* Pet Info */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-3xl">{pet.name}</CardTitle>
                    <CardDescription className="text-lg mt-1">{pet.breed}</CardDescription>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {pet.distance}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Calendar className="h-5 w-5 mx-auto mb-1 text-gray-600" />
                    <div className="text-sm font-medium">{pet.age}</div>
                    <div className="text-xs text-gray-500">Age</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <Ruler className="h-5 w-5 mx-auto mb-1 text-gray-600" />
                    <div className="text-sm font-medium">{pet.size}</div>
                    <div className="text-xs text-gray-500">Size</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <User className="h-5 w-5 mx-auto mb-1 text-gray-600" />
                    <div className="text-sm font-medium">{pet.gender}</div>
                    <div className="text-xs text-gray-500">Gender</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="w-5 h-5 mx-auto mb-1 bg-amber-400 rounded-full"></div>
                    <div className="text-sm font-medium">{pet.color}</div>
                    <div className="text-xs text-gray-500">Color</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {pet.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <Separator className="my-6" />

                <div>
                  <h3 className="text-lg font-semibold mb-3">About {pet.name}</h3>
                  <p className="text-gray-700 leading-relaxed">{pet.story}</p>
                </div>
              </CardContent>
            </Card>

            {/* Personality & Ideal Home */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Personality</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {pet.personality.map((trait, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                        {trait}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Ideal Home</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {pet.idealHome.map((requirement, index) => (
                      <li key={index} className="flex items-center text-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                        {requirement}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Health Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-green-600" />
                  Health Status
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div
                      className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                        pet.healthStatus.vaccinated ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      ✓
                    </div>
                    <div className="text-sm font-medium">Vaccinated</div>
                  </div>
                  <div className="text-center">
                    <div
                      className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                        pet.healthStatus.spayedNeutered ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      ✓
                    </div>
                    <div className="text-sm font-medium">Spayed</div>
                  </div>
                  <div className="text-center">
                    <div
                      className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                        pet.healthStatus.microchipped ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      ✓
                    </div>
                    <div className="text-sm font-medium">Microchipped</div>
                  </div>
                  <div className="text-center">
                    <div
                      className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                        pet.healthStatus.healthChecked ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      ✓
                    </div>
                    <div className="text-sm font-medium">Health Checked</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Action Buttons */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full bg-orange-500 hover:bg-orange-600 text-lg py-6">
                        Apply to Adopt {pet.name}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Adoption Application for {pet.name}</DialogTitle>
                        <DialogDescription>
                          Please fill out this application to express your interest in adopting {pet.name}.
                        </DialogDescription>
                      </DialogHeader>
                      <ApplicationForm petName={pet.name} shelterName={pet.shelter.name} />
                    </DialogContent>
                  </Dialog>

                  <Button variant="outline" className="w-full bg-transparent" size="lg">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Message Shelter
                  </Button>

                  <Button variant="outline" className="w-full bg-transparent" size="lg">
                    Schedule Visit
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Shelter Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">{pet.shelter.name}</CardTitle>
                <CardDescription>Verified Shelter</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-gray-900 mb-1">Address</div>
                  <div className="text-sm text-gray-600">{pet.shelter.address}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900 mb-1">Phone</div>
                  <div className="text-sm text-gray-600">{pet.shelter.phone}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900 mb-1">Hours</div>
                  <div className="text-sm text-gray-600">{pet.shelter.hours}</div>
                </div>
                <Separator />
                <Link href={`/shelters/${pet.shelter.name.toLowerCase().replace(/\s+/g, "-")}`}>
                  <Button variant="outline" className="w-full bg-transparent">
                    View Shelter Profile
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Similar Pets */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Similar Pets</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex space-x-3">
                    <img
                      src={`/placeholder.svg?height=60&width=60&query=dog ${i}`}
                      alt={`Similar pet ${i}`}
                      className="w-15 h-15 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900">Pet Name {i}</div>
                      <div className="text-xs text-gray-500">Breed • Age</div>
                      <div className="text-xs text-gray-500">Distance away</div>
                    </div>
                  </div>
                ))}
                <Link href="/search">
                  <Button variant="outline" className="w-full mt-4 bg-transparent">
                    View More Similar Pets
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
