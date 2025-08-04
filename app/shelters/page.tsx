"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, ArrowLeft, Search, MapPin, Phone, Globe, Star, PawPrint, Filter } from "lucide-react"

export default function SheltersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("all")

  const shelters = [
    {
      id: 1,
      name: "Happy Paws Shelter",
      description: "Dedicated to finding loving homes for abandoned and rescued animals since 1995.",
      address: "123 Pet Street, Austin, TX 78701",
      phone: "(512) 555-0123",
      email: "info@happypaws.org",
      website: "www.happypaws.org",
      image: "/placeholder.svg?height=200&width=300",
      rating: 4.8,
      reviews: 156,
      petsAvailable: 24,
      adoptionsCompleted: 1250,
      established: "1995",
      specialties: ["Dogs", "Cats", "Senior Pets"],
      verified: true,
      hours: "Mon-Sat: 10am-6pm, Sun: 12pm-5pm",
      mission:
        "To provide shelter, care, and love to homeless animals while working to find them permanent, loving homes.",
    },
    {
      id: 2,
      name: "Second Chance Animal Rescue",
      description: "Giving second chances to animals in need through rescue, rehabilitation, and rehoming.",
      address: "456 Rescue Road, Austin, TX 78702",
      phone: "(512) 555-0456",
      email: "contact@secondchance.org",
      website: "www.secondchancerescue.org",
      image: "/placeholder.svg?height=200&width=300",
      rating: 4.9,
      reviews: 203,
      petsAvailable: 18,
      adoptionsCompleted: 890,
      established: "2001",
      specialties: ["Dogs", "Special Needs", "Rehabilitation"],
      verified: true,
      hours: "Tue-Sun: 11am-5pm, Closed Mondays",
      mission:
        "Rescuing, rehabilitating, and rehoming animals while educating the community about responsible pet ownership.",
    },
    {
      id: 3,
      name: "Feline Friends Rescue",
      description: "A cat-focused rescue organization dedicated to saving and rehoming felines of all ages.",
      address: "789 Cat Lane, Austin, TX 78703",
      phone: "(512) 555-0789",
      email: "hello@felinefriends.org",
      website: "www.felinefriendsrescue.org",
      image: "/placeholder.svg?height=200&width=300",
      rating: 4.7,
      reviews: 98,
      petsAvailable: 32,
      adoptionsCompleted: 567,
      established: "2008",
      specialties: ["Cats", "Kittens", "Feral Cats"],
      verified: true,
      hours: "Wed-Sun: 12pm-6pm, Closed Mon-Tue",
      mission:
        "Providing sanctuary for cats in need and connecting them with loving families through our adoption program.",
    },
    {
      id: 4,
      name: "Austin Animal Center",
      description: "The city's official animal shelter providing comprehensive animal services to the community.",
      address: "7201 Levander Loop, Austin, TX 78702",
      phone: "(512) 978-0500",
      email: "info@austintexas.gov",
      website: "www.austintexas.gov/department/aac",
      image: "/placeholder.svg?height=200&width=300",
      rating: 4.5,
      reviews: 324,
      petsAvailable: 156,
      adoptionsCompleted: 3200,
      established: "1975",
      specialties: ["Dogs", "Cats", "Small Animals", "Wildlife"],
      verified: true,
      hours: "Daily: 11am-7pm",
      mission: "To provide excellent care for animals and exceptional service to the people of Austin.",
    },
    {
      id: 5,
      name: "Austin Pets Alive!",
      description: "A no-kill rescue organization focused on saving the most at-risk animals in Austin.",
      address: "1156 W Cesar Chavez St, Austin, TX 78703",
      phone: "(512) 961-6519",
      email: "info@austinpetsalive.org",
      website: "www.austinpetsalive.org",
      image: "/placeholder.svg?height=200&width=300",
      rating: 4.9,
      reviews: 445,
      petsAvailable: 89,
      adoptionsCompleted: 2100,
      established: "2008",
      specialties: ["At-Risk Animals", "Medical Cases", "Behavioral Training"],
      verified: true,
      hours: "Daily: 12pm-7pm",
      mission:
        "To promote and provide the resources, education and programs needed to eliminate the killing of companion animals.",
    },
    {
      id: 6,
      name: "Cat Haven Rescue",
      description: "A volunteer-based organization focused on rescuing and rehoming cats and kittens.",
      address: "321 Whiskers Way, Austin, TX 78704",
      phone: "(512) 555-0321",
      email: "info@cathavenrescue.org",
      website: "www.cathavenrescue.org",
      image: "/placeholder.svg?height=200&width=300",
      rating: 4.6,
      reviews: 87,
      petsAvailable: 28,
      adoptionsCompleted: 445,
      established: "2012",
      specialties: ["Cats", "Senior Cats", "Medical Care"],
      verified: true,
      hours: "Sat-Sun: 10am-4pm, Weekdays by appointment",
      mission: "Creating a safe haven for cats while they await their forever homes.",
    },
  ]

  const filteredShelters = shelters.filter((shelter) => {
    const matchesSearch =
      shelter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shelter.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shelter.specialties.some((specialty) => specialty.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesLocation = selectedLocation === "all" || shelter.address.includes(selectedLocation)

    return matchesSearch && matchesLocation
  })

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
              <Link href="/shelters/register">
                <Button className="bg-orange-500 hover:bg-orange-600">Join as Shelter</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Partner Shelters & Rescues</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Discover verified shelters and rescue organizations in your area. All our partners are thoroughly vetted to
            ensure the highest standards of animal care.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search shelters by name, specialty, or description..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Filter by location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="78701">Central Austin</SelectItem>
              <SelectItem value="78702">East Austin</SelectItem>
              <SelectItem value="78703">South Austin</SelectItem>
              <SelectItem value="78704">South Central</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-500 mb-2">{shelters.length}</div>
              <div className="text-gray-600">Verified Shelters</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                {shelters.reduce((sum, shelter) => sum + shelter.petsAvailable, 0)}
              </div>
              <div className="text-gray-600">Available Pets</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-500 mb-2">
                {shelters.reduce((sum, shelter) => sum + shelter.adoptionsCompleted, 0).toLocaleString()}
              </div>
              <div className="text-gray-600">Successful Adoptions</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-500 mb-2">4.7</div>
              <div className="text-gray-600">Average Rating</div>
            </CardContent>
          </Card>
        </div>

        {/* Shelters Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredShelters.map((shelter) => (
            <Card key={shelter.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <img
                  src={shelter.image || "/placeholder.svg"}
                  alt={shelter.name}
                  className="w-full h-48 object-cover"
                />
                {shelter.verified && (
                  <Badge className="absolute top-3 left-3 bg-green-600 hover:bg-green-700">✓ Verified</Badge>
                )}
                <div className="absolute top-3 right-3 flex items-center bg-white/90 rounded-full px-2 py-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-current mr-1" />
                  <span className="text-sm font-medium">{shelter.rating}</span>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{shelter.name}</CardTitle>
                <CardDescription className="line-clamp-2">{shelter.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="line-clamp-1">{shelter.address}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span>{shelter.phone}</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Globe className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span className="line-clamp-1">{shelter.website}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {shelter.specialties.map((specialty, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {specialty}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4 text-center">
                  <div>
                    <div className="text-lg font-bold text-orange-500">{shelter.petsAvailable}</div>
                    <div className="text-xs text-gray-500">Available Pets</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-orange-500">{shelter.adoptionsCompleted}</div>
                    <div className="text-xs text-gray-500">Adoptions</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link href={`/shelters/${shelter.id}`} className="flex-1">
                    <Button className="w-full bg-orange-500 hover:bg-orange-600">View Profile</Button>
                  </Link>
                  <Link href={`/search?shelter=${shelter.id}`}>
                    <Button variant="outline" className="bg-transparent">
                      <PawPrint className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredShelters.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No shelters found</h3>
            <p className="text-gray-600">Try adjusting your search criteria or location filter.</p>
          </div>
        )}

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Are You a Shelter or Rescue Organization?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join our platform to reach more potential adopters and help more pets find loving homes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shelters/register">
              <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100">
                Join PetConnect
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-500 bg-transparent"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
