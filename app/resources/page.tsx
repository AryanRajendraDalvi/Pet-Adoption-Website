"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  ArrowLeft,
  Search,
  BookOpen,
  Video,
  Download,
  Clock,
  User,
  Star,
  PawPrint,
  Home,
  Stethoscope,
  GraduationCap,
  Shield,
} from "lucide-react"

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const categories = [
    {
      id: "getting-started",
      name: "Getting Started",
      icon: Home,
      description: "Essential guides for new pet owners",
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: "health-care",
      name: "Health & Care",
      icon: Stethoscope,
      description: "Medical care and wellness tips",
      color: "bg-green-100 text-green-600",
    },
    {
      id: "training",
      name: "Training & Behavior",
      icon: GraduationCap,
      description: "Training guides and behavioral tips",
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: "safety",
      name: "Safety & Emergency",
      icon: Shield,
      description: "Safety tips and emergency preparedness",
      color: "bg-red-100 text-red-600",
    },
  ]

  const articles = [
    {
      id: 1,
      title: "Preparing Your Home for a New Pet",
      description:
        "A comprehensive checklist to pet-proof your home and create a welcoming environment for your new companion.",
      category: "getting-started",
      type: "article",
      readTime: "8 min read",
      author: "Dr. Sarah Johnson",
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["New Pet", "Home Preparation", "Safety"],
      featured: true,
    },
    {
      id: 2,
      title: "First Week with Your Adopted Dog",
      description:
        "What to expect and how to help your new dog adjust to their forever home during the crucial first week.",
      category: "getting-started",
      type: "article",
      readTime: "12 min read",
      author: "Mark Thompson",
      rating: 4.9,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["Dogs", "Adoption", "Adjustment Period"],
      featured: true,
    },
    {
      id: 3,
      title: "Understanding Cat Behavior: A Beginner's Guide",
      description: "Learn to decode your cat's body language and understand what they're trying to communicate.",
      category: "training",
      type: "article",
      readTime: "10 min read",
      author: "Dr. Emily Chen",
      rating: 4.7,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["Cats", "Behavior", "Communication"],
      featured: false,
    },
    {
      id: 4,
      title: "Essential Vaccinations for Dogs and Cats",
      description: "A complete guide to core and non-core vaccines to keep your pet healthy and protected.",
      category: "health-care",
      type: "article",
      readTime: "15 min read",
      author: "Dr. Michael Rodriguez",
      rating: 4.9,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["Health", "Vaccinations", "Prevention"],
      featured: true,
    },
    {
      id: 5,
      title: "Basic Obedience Training for Dogs",
      description: "Step-by-step instructions for teaching your dog essential commands like sit, stay, come, and heel.",
      category: "training",
      type: "video",
      readTime: "25 min watch",
      author: "Professional Trainer Lisa Park",
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["Dogs", "Training", "Obedience"],
      featured: false,
    },
    {
      id: 6,
      title: "Pet Emergency First Aid Kit Checklist",
      description: "Essential items every pet owner should have on hand for emergency situations.",
      category: "safety",
      type: "checklist",
      readTime: "5 min read",
      author: "Emergency Vet Team",
      rating: 4.6,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["Emergency", "First Aid", "Preparedness"],
      featured: false,
    },
    {
      id: 7,
      title: "Introducing Cats to Other Pets",
      description: "Safe and effective methods for introducing your new cat to existing pets in your household.",
      category: "getting-started",
      type: "article",
      readTime: "14 min read",
      author: "Animal Behaviorist Jane Wilson",
      rating: 4.7,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["Cats", "Multi-Pet Household", "Introduction"],
      featured: false,
    },
    {
      id: 8,
      title: "Senior Pet Care: What You Need to Know",
      description:
        "Special considerations and care tips for older dogs and cats to ensure their golden years are comfortable.",
      category: "health-care",
      type: "article",
      readTime: "18 min read",
      author: "Dr. Robert Kim",
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=300",
      tags: ["Senior Pets", "Health", "Aging"],
      featured: false,
    },
  ]

  const guides = [
    {
      id: 1,
      title: "Complete Pet Adoption Guide",
      description: "Everything you need to know about the adoption process from start to finish.",
      pages: 24,
      downloads: 15420,
      image: "/placeholder.svg?height=150&width=200",
    },
    {
      id: 2,
      title: "New Pet Owner Checklist",
      description: "A printable checklist covering all essentials for new pet parents.",
      pages: 8,
      downloads: 8930,
      image: "/placeholder.svg?height=150&width=200",
    },
    {
      id: 3,
      title: "Pet Emergency Action Plan",
      description: "Step-by-step emergency procedures and important contact information template.",
      pages: 12,
      downloads: 5670,
      image: "/placeholder.svg?height=150&width=200",
    },
  ]

  const filteredArticles = articles.filter(
    (article) =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())),
  )

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4" />
      case "checklist":
        return <Download className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "video":
        return "bg-red-100 text-red-600"
      case "checklist":
        return "bg-green-100 text-green-600"
      default:
        return "bg-blue-100 text-blue-600"
    }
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
              <Link href="/resources/contribute">
                <Button variant="outline">Contribute Content</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Pet Care Resources</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Expert guides, tips, and resources to help you provide the best care for your furry, feathered, or scaled
            companions.
          </p>

          {/* Search */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search resources..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => (
            <Card key={category.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div
                  className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mx-auto mb-3`}
                >
                  <category.icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="articles" className="space-y-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="articles">Articles & Guides</TabsTrigger>
            <TabsTrigger value="downloads">Downloads</TabsTrigger>
            <TabsTrigger value="faqs">FAQs</TabsTrigger>
          </TabsList>

          {/* Articles Tab */}
          <TabsContent value="articles" className="space-y-8">
            {/* Featured Articles */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Resources</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {filteredArticles
                  .filter((article) => article.featured)
                  .map((article) => (
                    <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <img
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          className="w-full h-48 object-cover"
                        />
                        <Badge className={`absolute top-3 left-3 ${getTypeColor(article.type)}`}>
                          {getTypeIcon(article.type)}
                          <span className="ml-1 capitalize">{article.type}</span>
                        </Badge>
                        <div className="absolute top-3 right-3 flex items-center bg-white/90 rounded-full px-2 py-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current mr-1" />
                          <span className="text-xs font-medium">{article.rating}</span>
                        </div>
                      </div>

                      <CardHeader>
                        <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{article.description}</CardDescription>
                      </CardHeader>

                      <CardContent>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {article.tags.slice(0, 3).map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <div className="flex items-center">
                            <User className="h-4 w-4 mr-1" />
                            <span className="line-clamp-1">{article.author}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            <span>{article.readTime}</span>
                          </div>
                        </div>

                        <Button className="w-full bg-orange-500 hover:bg-orange-600">Read More</Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>

            {/* All Articles */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">All Resources</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles
                  .filter((article) => !article.featured)
                  .map((article) => (
                    <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="relative">
                        <img
                          src={article.image || "/placeholder.svg"}
                          alt={article.title}
                          className="w-full h-48 object-cover"
                        />
                        <Badge className={`absolute top-3 left-3 ${getTypeColor(article.type)}`}>
                          {getTypeIcon(article.type)}
                          <span className="ml-1 capitalize">{article.type}</span>
                        </Badge>
                      </div>

                      <CardHeader>
                        <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                        <CardDescription className="line-clamp-2">{article.description}</CardDescription>
                      </CardHeader>

                      <CardContent>
                        <div className="flex flex-wrap gap-1 mb-4">
                          {article.tags.slice(0, 2).map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <span className="line-clamp-1">{article.author}</span>
                          <span>{article.readTime}</span>
                        </div>

                        <Button variant="outline" className="w-full bg-transparent">
                          Read More
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </div>
          </TabsContent>

          {/* Downloads Tab */}
          <TabsContent value="downloads" className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Downloadable Guides</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.map((guide) => (
                  <Card key={guide.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img
                        src={guide.image || "/placeholder.svg"}
                        alt={guide.title}
                        className="w-full h-48 object-cover"
                      />
                      <Badge className="absolute top-3 left-3 bg-green-100 text-green-600">
                        <Download className="h-4 w-4 mr-1" />
                        PDF
                      </Badge>
                    </div>

                    <CardHeader>
                      <CardTitle className="text-lg">{guide.title}</CardTitle>
                      <CardDescription>{guide.description}</CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="flex justify-between text-sm text-gray-500 mb-4">
                        <span>{guide.pages} pages</span>
                        <span>{guide.downloads.toLocaleString()} downloads</span>
                      </div>
                      <Button className="w-full bg-orange-500 hover:bg-orange-600">
                        <Download className="h-4 w-4 mr-2" />
                        Download Free
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* FAQs Tab */}
          <TabsContent value="faqs" className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-6 max-w-4xl">
                {[
                  {
                    question: "How long does the adoption process typically take?",
                    answer:
                      "The adoption process usually takes 3-7 days, depending on the shelter's requirements and your application. This includes application review, reference checks, and sometimes a home visit.",
                  },
                  {
                    question: "What should I expect during my pet's first week at home?",
                    answer:
                      "Your new pet may be nervous or anxious initially. Give them time to adjust, establish routines, and be patient. Some pets may hide, refuse food, or have accidents during this adjustment period.",
                  },
                  {
                    question: "How much does it cost to care for a pet annually?",
                    answer:
                      "Annual pet care costs vary widely but typically range from $500-$2,000+ depending on the pet type, size, health needs, and your location. This includes food, veterinary care, supplies, and emergency expenses.",
                  },
                  {
                    question: "What vaccinations does my new pet need?",
                    answer:
                      "Core vaccines for dogs include DHPP and rabies. For cats, core vaccines include FVRCP and rabies. Your veterinarian will recommend additional vaccines based on your pet's lifestyle and risk factors.",
                  },
                  {
                    question: "How do I introduce my new pet to existing pets?",
                    answer:
                      "Introduce pets gradually in neutral territory. Keep initial meetings short and positive. Allow them to smell each other's scents before face-to-face meetings. Supervise all interactions until you're confident they get along.",
                  },
                ].map((faq, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{faq.question}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">{faq.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Pet Adoption Journey?</h2>
          <p className="text-xl mb-8 opacity-90">
            Use these resources to prepare for welcoming your new companion home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/search">
              <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100">
                <PawPrint className="h-5 w-5 mr-2" />
                Find Your Perfect Pet
              </Button>
            </Link>
            <Link href="/resources/contribute">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-orange-500 bg-transparent"
              >
                Share Your Knowledge
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
