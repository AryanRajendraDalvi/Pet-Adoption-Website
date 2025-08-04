"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Heart, ArrowLeft, Plus, Search, Calendar, MapPin, Share2 } from "lucide-react"

export default function SuccessStoriesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const stories = [
    {
      id: 1,
      petName: "Luna",
      adopterName: "The Johnson Family",
      location: "Austin, TX",
      adoptionDate: "December 2023",
      story:
        "Luna has brought so much joy to our family! She's amazing with our kids and has become the perfect adventure companion. We can't imagine life without her now.",
      beforeImage: "/placeholder.svg?height=300&width=400",
      afterImage: "/placeholder.svg?height=300&width=400",
      tags: ["Family Pet", "Great with Kids", "Active Lifestyle"],
      likes: 47,
      shelter: "Happy Paws Shelter",
    },
    {
      id: 2,
      petName: "Max",
      adopterName: "Sarah & Mike",
      location: "Dallas, TX",
      adoptionDate: "November 2023",
      story:
        "Max was shy when we first met him, but with patience and love, he's blossomed into the most loyal companion. He loves our morning runs and evening cuddles!",
      beforeImage: "/placeholder.svg?height=300&width=400",
      afterImage: "/placeholder.svg?height=300&width=400",
      tags: ["Rescue Success", "Patient Training", "Loyal Companion"],
      likes: 32,
      shelter: "Second Chance Animal Rescue",
    },
    {
      id: 3,
      petName: "Whiskers",
      adopterName: "Emily Chen",
      location: "Houston, TX",
      adoptionDate: "January 2024",
      story:
        "Whiskers was returned twice before I adopted him, but he just needed the right person! He's now my writing buddy and brings me so much comfort and joy.",
      beforeImage: "/placeholder.svg?height=300&width=400",
      afterImage: "/placeholder.svg?height=300&width=400",
      tags: ["Second Chance", "Perfect Match", "Indoor Cat"],
      likes: 28,
      shelter: "Feline Friends Rescue",
    },
    {
      id: 4,
      petName: "Bella",
      adopterName: "The Martinez Family",
      location: "San Antonio, TX",
      adoptionDate: "October 2023",
      story:
        "Bella was a senior dog that many people overlooked, but she's been the most gentle and loving addition to our family. Age is just a number!",
      beforeImage: "/placeholder.svg?height=300&width=400",
      afterImage: "/placeholder.svg?height=300&width=400",
      tags: ["Senior Adoption", "Gentle Soul", "Family Love"],
      likes: 56,
      shelter: "Austin Animal Center",
    },
    {
      id: 5,
      petName: "Shadow",
      adopterName: "David Thompson",
      location: "Fort Worth, TX",
      adoptionDate: "September 2023",
      story:
        "Shadow helped me through a difficult time in my life. His calm presence and unconditional love have been therapeutic. We're both healing together.",
      beforeImage: "/placeholder.svg?height=300&width=400",
      afterImage: "/placeholder.svg?height=300&width=400",
      tags: ["Emotional Support", "Healing Journey", "Quiet Companion"],
      likes: 41,
      shelter: "Cat Haven Rescue",
    },
    {
      id: 6,
      petName: "Rocky",
      adopterName: "The Williams Family",
      location: "Austin, TX",
      adoptionDate: "August 2023",
      story:
        "Rocky was labeled as 'difficult' but he just needed structure and love. Now he's a therapy dog in training and brings smiles to everyone he meets!",
      beforeImage: "/placeholder.svg?height=300&width=400",
      afterImage: "/placeholder.svg?height=300&width=400",
      tags: ["Transformation", "Therapy Dog", "Community Impact"],
      likes: 73,
      shelter: "Austin Pets Alive!",
    },
  ]

  const filteredStories = stories.filter(
    (story) =>
      story.petName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.adopterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.story.toLowerCase().includes(searchTerm.toLowerCase()),
  )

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
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    <Plus className="mr-2 h-4 w-4" />
                    Share Your Story
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Share Your Success Story</DialogTitle>
                    <DialogDescription>Help inspire others by sharing your pet adoption journey</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Pet's Name</label>
                        <Input placeholder="Enter pet's name" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Your Name</label>
                        <Input placeholder="Enter your name" />
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium">Your Story</label>
                      <Textarea
                        placeholder="Tell us about your adoption journey and how your pet has impacted your life..."
                        rows={6}
                      />
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Save as Draft</Button>
                      <Button className="bg-orange-500 hover:bg-orange-600">Submit Story</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Celebrate the joy of pet adoption through heartwarming stories from families who found their perfect
            companions through PetConnect.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search stories..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-500 mb-2">500+</div>
              <div className="text-gray-600">Success Stories</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-500 mb-2">10,000+</div>
              <div className="text-gray-600">Happy Adoptions</div>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <div className="text-3xl font-bold text-orange-500 mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <Card key={story.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative">
                <div className="grid grid-cols-2 h-48">
                  <div className="relative">
                    <img
                      src={story.beforeImage || "/placeholder.svg"}
                      alt={`${story.petName} before adoption`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge variant="secondary" className="text-xs bg-gray-800 text-white">
                        Before
                      </Badge>
                    </div>
                  </div>
                  <div className="relative">
                    <img
                      src={story.afterImage || "/placeholder.svg"}
                      alt={`${story.petName} after adoption`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge variant="secondary" className="text-xs bg-orange-500 text-white">
                        After
                      </Badge>
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="secondary" className="absolute bottom-2 right-2 bg-white/90 hover:bg-white">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>

              <CardHeader>
                <CardTitle className="text-lg">{story.petName}'s Story</CardTitle>
                <CardDescription>Adopted by {story.adopterName}</CardDescription>
              </CardHeader>

              <CardContent>
                <p className="text-sm text-gray-700 mb-4 line-clamp-3">{story.story}</p>

                <div className="flex flex-wrap gap-1 mb-4">
                  {story.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                  <div className="flex items-center">
                    <MapPin className="h-3 w-3 mr-1" />
                    {story.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {story.adoptionDate}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="text-xs text-gray-500">From {story.shelter}</div>
                  <div className="flex items-center space-x-1">
                    <Heart className="h-4 w-4 text-red-500 fill-current" />
                    <span className="text-sm text-gray-600">{story.likes}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            Load More Stories
          </Button>
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Create Your Own Success Story?</h2>
          <p className="text-xl mb-8 opacity-90">Thousands of loving pets are waiting for their forever homes.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/search">
              <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100">
                Find Your Perfect Pet
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-500 bg-transparent"
              >
                Get Started Today
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
