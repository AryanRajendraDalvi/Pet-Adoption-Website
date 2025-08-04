"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

interface ApplicationFormProps {
  petName: string
  shelterName: string
}

export function ApplicationForm({ petName, shelterName }: ApplicationFormProps) {
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",

    // Address
    address: "",
    city: "",
    state: "",
    zipCode: "",

    // Housing
    housingType: "",
    ownRent: "",
    landlordPermission: "",
    yardType: "",

    // Household
    adultsInHome: "",
    childrenInHome: "",
    childrenAges: "",

    // Pet Experience
    currentPets: "",
    previousPets: "",
    vetReference: "",

    // Lifestyle
    hoursAlone: "",
    exerciseCommitment: "",

    // Additional Information
    whyAdopt: "",
    expectations: "",

    // Agreements
    agreements: {
      financialResponsibility: false,
      timeCommitment: false,
      returnPolicy: false,
      homeVisit: false,
    },
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Application submitted:", formData)
    alert("Application submitted successfully! The shelter will contact you within 24-48 hours.")
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAgreementChange = (field: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      agreements: { ...prev.agreements, [field]: checked },
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Tell us about yourself</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => handleInputChange("firstName", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => handleInputChange("lastName", e.target.value)}
                required
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                required
              />
            </div>
          </div>
          <div>
            <Label htmlFor="dateOfBirth">Date of Birth *</Label>
            <Input
              id="dateOfBirth"
              type="date"
              value={formData.dateOfBirth}
              onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Address */}
      <Card>
        <CardHeader>
          <CardTitle>Address</CardTitle>
          <CardDescription>Where will the pet be living?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="address">Street Address *</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => handleInputChange("address", e.target.value)}
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                value={formData.city}
                onChange={(e) => handleInputChange("city", e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="state">State *</Label>
              <Select onValueChange={(value) => handleInputChange("state", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TX">Texas</SelectItem>
                  <SelectItem value="CA">California</SelectItem>
                  <SelectItem value="NY">New York</SelectItem>
                  {/* Add more states */}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="zipCode">Zip Code *</Label>
              <Input
                id="zipCode"
                value={formData.zipCode}
                onChange={(e) => handleInputChange("zipCode", e.target.value)}
                required
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Housing */}
      <Card>
        <CardHeader>
          <CardTitle>Housing Information</CardTitle>
          <CardDescription>Tell us about your living situation</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label>Type of Housing *</Label>
            <RadioGroup value={formData.housingType} onValueChange={(value) => handleInputChange("housingType", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="house" id="house" />
                <Label htmlFor="house">House</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="apartment" id="apartment" />
                <Label htmlFor="apartment">Apartment</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="condo" id="condo" />
                <Label htmlFor="condo">Condo</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="other" id="other" />
                <Label htmlFor="other">Other</Label>
              </div>
            </RadioGroup>
          </div>
          <div>
            <Label>Do you own or rent? *</Label>
            <RadioGroup value={formData.ownRent} onValueChange={(value) => handleInputChange("ownRent", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="own" id="own" />
                <Label htmlFor="own">Own</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="rent" id="rent" />
                <Label htmlFor="rent">Rent</Label>
              </div>
            </RadioGroup>
          </div>
          {formData.ownRent === "rent" && (
            <div>
              <Label>Do you have landlord permission for pets? *</Label>
              <RadioGroup
                value={formData.landlordPermission}
                onValueChange={(value) => handleInputChange("landlordPermission", value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="permission-yes" />
                  <Label htmlFor="permission-yes">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="permission-no" />
                  <Label htmlFor="permission-no">No</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="pending" id="permission-pending" />
                  <Label htmlFor="permission-pending">Pending approval</Label>
                </div>
              </RadioGroup>
            </div>
          )}
          <div>
            <Label>Yard/Outdoor Space *</Label>
            <Select onValueChange={(value) => handleInputChange("yardType", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select yard type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="large-fenced">Large fenced yard</SelectItem>
                <SelectItem value="small-fenced">Small fenced yard</SelectItem>
                <SelectItem value="large-unfenced">Large unfenced yard</SelectItem>
                <SelectItem value="small-unfenced">Small unfenced yard</SelectItem>
                <SelectItem value="no-yard">No yard</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Household */}
      <Card>
        <CardHeader>
          <CardTitle>Household Information</CardTitle>
          <CardDescription>Who lives in your home?</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="adultsInHome">Number of adults in home *</Label>
              <Select onValueChange={(value) => handleInputChange("adultsInHome", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select number" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4+">4+</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="childrenInHome">Number of children in home *</Label>
              <Select onValueChange={(value) => handleInputChange("childrenInHome", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select number" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4+">4+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {formData.childrenInHome !== "0" && formData.childrenInHome && (
            <div>
              <Label htmlFor="childrenAges">Ages of children</Label>
              <Input
                id="childrenAges"
                placeholder="e.g., 5, 8, 12"
                value={formData.childrenAges}
                onChange={(e) => handleInputChange("childrenAges", e.target.value)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pet Experience */}
      <Card>
        <CardHeader>
          <CardTitle>Pet Experience</CardTitle>
          <CardDescription>Tell us about your experience with pets</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="currentPets">Do you currently have pets? *</Label>
            <RadioGroup value={formData.currentPets} onValueChange={(value) => handleInputChange("currentPets", value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="yes" id="current-pets-yes" />
                <Label htmlFor="current-pets-yes">Yes</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="no" id="current-pets-no" />
                <Label htmlFor="current-pets-no">No</Label>
              </div>
            </RadioGroup>
          </div>
          <div>
            <Label htmlFor="previousPets">Tell us about your previous pet experience</Label>
            <Textarea
              id="previousPets"
              placeholder="Describe any pets you've had in the past, how long you had them, what happened to them, etc."
              value={formData.previousPets}
              onChange={(e) => handleInputChange("previousPets", e.target.value)}
              rows={4}
            />
          </div>
          <div>
            <Label htmlFor="vetReference">Veterinarian Reference</Label>
            <Input
              id="vetReference"
              placeholder="Veterinarian name and phone number (if applicable)"
              value={formData.vetReference}
              onChange={(e) => handleInputChange("vetReference", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Lifestyle */}
      <Card>
        <CardHeader>
          <CardTitle>Lifestyle & Commitment</CardTitle>
          <CardDescription>Help us understand your lifestyle and expectations</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="hoursAlone">How many hours per day will the pet be alone? *</Label>
            <Select onValueChange={(value) => handleInputChange("hoursAlone", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select hours" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-2">0-2 hours</SelectItem>
                <SelectItem value="3-4">3-4 hours</SelectItem>
                <SelectItem value="5-6">5-6 hours</SelectItem>
                <SelectItem value="7-8">7-8 hours</SelectItem>
                <SelectItem value="9+">9+ hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="exerciseCommitment">How much time can you commit to exercise/play daily? *</Label>
            <Select onValueChange={(value) => handleInputChange("exerciseCommitment", value)}>
              <SelectTrigger>
                <SelectValue placeholder="Select time commitment" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30min">30 minutes</SelectItem>
                <SelectItem value="1hour">1 hour</SelectItem>
                <SelectItem value="2hours">2 hours</SelectItem>
                <SelectItem value="3+hours">3+ hours</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="whyAdopt">Why do you want to adopt {petName}? *</Label>
            <Textarea
              id="whyAdopt"
              placeholder="Tell us what drew you to this pet and why you think they'd be a good fit for your family"
              value={formData.whyAdopt}
              onChange={(e) => handleInputChange("whyAdopt", e.target.value)}
              rows={4}
              required
            />
          </div>
          <div>
            <Label htmlFor="expectations">What are your expectations for this pet? *</Label>
            <Textarea
              id="expectations"
              placeholder="Describe what you hope for in terms of companionship, activity level, training, etc."
              value={formData.expectations}
              onChange={(e) => handleInputChange("expectations", e.target.value)}
              rows={4}
              required
            />
          </div>
        </CardContent>
      </Card>

      {/* Agreements */}
      <Card>
        <CardHeader>
          <CardTitle>Agreements & Commitments</CardTitle>
          <CardDescription>Please read and agree to the following statements</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="financial"
                checked={formData.agreements.financialResponsibility}
                onCheckedChange={(checked) => handleAgreementChange("financialResponsibility", checked as boolean)}
              />
              <Label htmlFor="financial" className="text-sm leading-relaxed">
                I understand that pet ownership involves significant financial responsibility, including food,
                veterinary care, grooming, and other expenses that may total $1,000+ annually.
              </Label>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="time"
                checked={formData.agreements.timeCommitment}
                onCheckedChange={(checked) => handleAgreementChange("timeCommitment", checked as boolean)}
              />
              <Label htmlFor="time" className="text-sm leading-relaxed">
                I understand that pets require daily attention, exercise, training, and care for their entire lifetime
                (potentially 10-20+ years).
              </Label>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="return"
                checked={formData.agreements.returnPolicy}
                onCheckedChange={(checked) => handleAgreementChange("returnPolicy", checked as boolean)}
              />
              <Label htmlFor="return" className="text-sm leading-relaxed">
                I agree to return the pet to {shelterName} if I am unable to care for them at any point, rather than
                rehoming them myself or surrendering to another facility.
              </Label>
            </div>
            <div className="flex items-start space-x-2">
              <Checkbox
                id="visit"
                checked={formData.agreements.homeVisit}
                onCheckedChange={(checked) => handleAgreementChange("homeVisit", checked as boolean)}
              />
              <Label htmlFor="visit" className="text-sm leading-relaxed">
                I agree to a home visit by {shelterName} staff before or after adoption to ensure a safe environment for
                the pet.
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <div className="flex justify-end space-x-4">
        <Button type="button" variant="outline">
          Save as Draft
        </Button>
        <Button
          type="submit"
          className="bg-orange-500 hover:bg-orange-600"
          disabled={!Object.values(formData.agreements).every(Boolean)}
        >
          Submit Application
        </Button>
      </div>
    </form>
  )
}
