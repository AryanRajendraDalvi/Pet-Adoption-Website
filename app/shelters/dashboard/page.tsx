"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Heart,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  PawPrint,
  FileText,
  TrendingUp,
  Calendar,
} from "lucide-react"

export default function ShelterDashboard() {
  const [searchTerm, setSearchTerm] = useState("")

  // Mock data
  const stats = [
    { title: "Total Pets Listed", value: "24", change: "+3 this week", icon: PawPrint },
    { title: "Applications Received", value: "47", change: "+12 this week", icon: FileText },
    { title: "Successful Adoptions", value: "156", change: "+8 this month", icon: Heart },
    { title: "Profile Views", value: "1,234", change: "+15% this month", icon: Eye },
  ]

  const pets = [
    {
      id: 1,
      name: "Luna",
      breed: "Golden Retriever Mix",
      age: "2 years",
      status: "Available",
      applications: 5,
      views: 89,
      favorites: 12,
      image: "/placeholder.svg?height=100&width=100",
      dateAdded: "2024-01-15",
    },
    {
      id: 2,
      name: "Max",
      breed: "German Shepherd",
      age: "3 years",
      status: "Pending",
      applications: 8,
      views: 156,
      favorites: 23,
      image: "/placeholder.svg?height=100&width=100",
      dateAdded: "2024-01-10",
    },
    {
      id: 3,
      name: "Whiskers",
      breed: "Domestic Shorthair",
      age: "1 year",
      status: "Available",
      applications: 3,
      views: 45,
      favorites: 7,
      image: "/placeholder.svg?height=100&width=100",
      dateAdded: "2024-01-20",
    },
  ]

  const applications = [
    {
      id: 1,
      petName: "Luna",
      applicantName: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "(555) 123-4567",
      status: "Under Review",
      submittedDate: "2024-01-22",
      score: 85,
    },
    {
      id: 2,
      petName: "Max",
      applicantName: "Mike Chen",
      email: "mike.chen@email.com",
      phone: "(555) 987-6543",
      status: "Approved",
      submittedDate: "2024-01-21",
      score: 92,
    },
    {
      id: 3,
      petName: "Luna",
      applicantName: "Emily Davis",
      email: "emily.d@email.com",
      phone: "(555) 456-7890",
      status: "Pending",
      submittedDate: "2024-01-23",
      score: 78,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Available":
        return "bg-green-100 text-green-800"
      case "Pending":
        return "bg-yellow-100 text-yellow-800"
      case "Adopted":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getApplicationStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-800"
      case "Under Review":
        return "bg-yellow-100 text-yellow-800"
      case "Pending":
        return "bg-orange-100 text-orange-800"
      case "Rejected":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-6 w-6 text-orange-500" />
              <span className="text-lg font-bold text-gray-900">PetConnect</span>
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Happy Paws Shelter</span>
              <Button variant="ghost" size="sm">
                Profile
              </Button>
              <Button variant="ghost" size="sm">
                Settings
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Manage your pets and adoption applications</p>
          </div>
          <Button className="bg-orange-500 hover:bg-orange-600">
            <Plus className="mr-2 h-4 w-4" />
            Add New Pet
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-xs text-green-600 mt-1">{stat.change}</p>
                  </div>
                  <div className="bg-orange-100 p-3 rounded-full">
                    <stat.icon className="h-6 w-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="pets" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pets">My Pets</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Pets Tab */}
          <TabsContent value="pets" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Pet Listings</CardTitle>
                    <CardDescription>Manage your available pets</CardDescription>
                  </div>
                  <div className="flex space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search pets..."
                        className="pl-10 w-64"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pets.map((pet) => (
                    <div
                      key={pet.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex items-center space-x-4">
                        <img
                          src={pet.image || "/placeholder.svg"}
                          alt={pet.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900">{pet.name}</h3>
                          <p className="text-sm text-gray-600">
                            {pet.breed} • {pet.age}
                          </p>
                          <div className="flex items-center space-x-4 mt-1">
                            <span className="text-xs text-gray-500">
                              <Eye className="inline h-3 w-3 mr-1" />
                              {pet.views} views
                            </span>
                            <span className="text-xs text-gray-500">
                              <Heart className="inline h-3 w-3 mr-1" />
                              {pet.favorites} favorites
                            </span>
                            <span className="text-xs text-gray-500">
                              <FileText className="inline h-3 w-3 mr-1" />
                              {pet.applications} applications
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getStatusColor(pet.status)}>{pet.status}</Badge>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Adoption Applications</CardTitle>
                <CardDescription>Review and manage incoming applications</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {applications.map((app) => (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                    >
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-gray-900">{app.applicantName}</h3>
                          <Badge className={getApplicationStatusColor(app.status)}>{app.status}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          Interested in: <span className="font-medium">{app.petName}</span>
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{app.email}</span>
                          <span>{app.phone}</span>
                          <span>
                            <Calendar className="inline h-3 w-3 mr-1" />
                            {app.submittedDate}
                          </span>
                          <span>Score: {app.score}%</span>
                        </div>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                        {app.status === "Pending" && (
                          <>
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              Approve
                            </Button>
                            <Button variant="outline" size="sm">
                              Reject
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Adoption Trends</CardTitle>
                  <CardDescription>Monthly adoption statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <TrendingUp className="h-8 w-8 mr-2" />
                    Chart placeholder - Integration with charting library needed
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Popular Breeds</CardTitle>
                  <CardDescription>Most viewed pet breeds</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { breed: "Golden Retriever", views: 234, percentage: 85 },
                      { breed: "Labrador Mix", views: 189, percentage: 68 },
                      { breed: "German Shepherd", views: 156, percentage: 56 },
                      { breed: "Domestic Shorthair", views: 134, percentage: 48 },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{item.breed}</p>
                          <p className="text-sm text-gray-500">{item.views} views</p>
                        </div>
                        <div className="w-24 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-orange-500 h-2 rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
