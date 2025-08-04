import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Search, Users, Shield, MessageCircle, Award } from "lucide-react"

export default function HomePage() {
  const featuredPets = [
    {
      id: 1,
      name: "Luna",
      breed: "Golden Retriever Mix",
      age: "2 years",
      location: "Happy Paws Shelter, Austin, TX",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Good with kids", "House trained", "Friendly"],
    },
    {
      id: 2,
      name: "Whiskers",
      breed: "Domestic Shorthair",
      age: "1 year",
      location: "Feline Friends Rescue, Austin, TX",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Indoor cat", "Playful", "Affectionate"],
    },
    {
      id: 3,
      name: "Max",
      breed: "German Shepherd",
      age: "3 years",
      location: "Second Chance Animal Rescue, Austin, TX",
      image: "/placeholder.svg?height=300&width=400",
      tags: ["Trained", "Loyal", "Active"],
    },
  ]

  const stats = [
    { number: "10,000+", label: "Pets Adopted" },
    { number: "500+", label: "Partner Shelters" },
    { number: "50,000+", label: "Happy Families" },
    { number: "95%", label: "Success Rate" },
  ]

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-orange-500" />
              <span className="text-xl font-bold text-gray-900">PetConnect</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/search" className="text-gray-700 hover:text-orange-500 transition-colors">
                Find Pets
              </Link>
              <Link href="/shelters" className="text-gray-700 hover:text-orange-500 transition-colors">
                Shelters
              </Link>
              <Link href="/resources" className="text-gray-700 hover:text-orange-500 transition-colors">
                Resources
              </Link>
              <Link href="/success-stories" className="text-gray-700 hover:text-orange-500 transition-colors">
                Success Stories
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-orange-500 hover:bg-orange-600">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-orange-50 to-amber-50 py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Find Your Perfect
                  <span className="text-orange-500"> Companion</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Connect with loving pets from verified shelters and rescues. Our platform makes pet adoption simple,
                  safe, and successful.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/search">
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3">
                    <Search className="mr-2 h-5 w-5" />
                    Start Searching
                  </Button>
                </Link>
                <Link href="/shelters/register">
                  <Button size="lg" variant="outline" className="px-8 py-3 bg-transparent">
                    I'm a Shelter
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=500&width=600"
                alt="Happy family with adopted pets"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-orange-500 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Meet Some Amazing Pets</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These loving animals are waiting for their forever homes
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPets.map((pet) => (
              <Card key={pet.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img src={pet.image || "/placeholder.svg"} alt={pet.name} className="w-full h-64 object-cover" />
                  <Button size="sm" variant="secondary" className="absolute top-4 right-4 bg-white/90 hover:bg-white">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{pet.name}</CardTitle>
                  <CardDescription>
                    {pet.breed} • {pet.age}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">{pet.location}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pet.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link href={`/pets/${pet.id}`}>
                    <Button className="w-full bg-orange-500 hover:bg-orange-600">Learn More</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/search">
              <Button size="lg" variant="outline">
                View All Available Pets
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Why Choose PetConnect?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've built the most trusted platform for pet adoption
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Verified Shelters</h3>
              <p className="text-gray-600">
                All shelters and rescues are thoroughly vetted to ensure legitimacy and quality care.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Smart Matching</h3>
              <p className="text-gray-600">
                Advanced filters and compatibility matching help you find the perfect pet for your lifestyle.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Direct Communication</h3>
              <p className="text-gray-600">
                Secure messaging system lets you connect directly with shelters and ask questions.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community Support</h3>
              <p className="text-gray-600">
                Join a community of pet lovers sharing experiences, tips, and success stories.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Educational Resources</h3>
              <p className="text-gray-600">Access guides, tips, and expert advice to prepare for your new companion.</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Ongoing Support</h3>
              <p className="text-gray-600">
                Get continued support and resources even after you've adopted your new pet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-amber-500">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Ready to Find Your New Best Friend?</h2>
          <p className="text-xl text-orange-100 mb-8 max-w-2xl mx-auto">
            Thousands of loving pets are waiting for their forever homes. Start your adoption journey today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/search">
              <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-3">
                Browse Available Pets
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-500 px-8 py-3 bg-transparent"
              >
                Create Account
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-orange-500" />
                <span className="text-lg font-bold">PetConnect</span>
              </div>
              <p className="text-gray-400 mb-4">
                Connecting loving pets with caring families through technology and community.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Adopters</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/search" className="hover:text-white transition-colors">
                    Find Pets
                  </Link>
                </li>
                <li>
                  <Link href="/favorites" className="hover:text-white transition-colors">
                    My Favorites
                  </Link>
                </li>
                <li>
                  <Link href="/applications" className="hover:text-white transition-colors">
                    My Applications
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:text-white transition-colors">
                    Adoption Guide
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">For Shelters</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/shelters/register" className="hover:text-white transition-colors">
                    Join Platform
                  </Link>
                </li>
                <li>
                  <Link href="/shelters/dashboard" className="hover:text-white transition-colors">
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/shelters/resources" className="hover:text-white transition-colors">
                    Resources
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/help" className="hover:text-white transition-colors">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 PetConnect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
