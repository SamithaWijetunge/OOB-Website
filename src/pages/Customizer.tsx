import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import Footer from '@/components/Footer';

// Import images
import categoryOffices from '@/assets/category-offices.jpg';
import categoryHotels from '@/assets/category-hotels.jpg';
import categoryRestaurants from '@/assets/category-restaurants.jpg';
import categoryCommercial from '@/assets/category-commercial.jpg';
import categoryNovelty from '@/assets/category-novelty.jpg';
import categoryResidents from '@/assets/category-residents.jpg';
import categoryStorageQuotation from '@/assets/category-storage-quotation.jpg';
import categoryWarehouseQuotation from '@/assets/category-warehouse-quotation.jpg';
import exteriorRustic from '@/assets/exterior-rustic.jpg';
import exteriorWood from '@/assets/exterior-wood.jpg';
import exteriorBrick from '@/assets/exterior-brick.jpg';
import exteriorAluminum from '@/assets/exterior-aluminum.jpg';
import interiorCladding from '@/assets/interior-cladding.jpg';
import interiorLuxury from '@/assets/interior-luxury.jpg';
import interiorSandwich from '@/assets/interior-sandwich.jpg';
import floorWood from '@/assets/floor-wood.jpg';
import floorTile from '@/assets/floor-tile.jpg';
import floorCeramic from '@/assets/floor-ceramic.jpg';
import floorCarpet from '@/assets/floor-carpet.jpg';

interface SelectionData {
  requirement: string;
  exteriorFinish: string;
  interiorFinish: string;
  floorType: string;
  additionalOptions: {
    airCondition: boolean;
    fan: boolean;
    solarPanel: boolean;
    storage: boolean;
  };
  contactInfo: {
    name: string;
    phone: string;
    location: string;
    email: string;
  };
}

const categories = [
  { id: 'container-homes', name: 'Container Homes/ Cabanas', image: categoryResidents },
  { id: 'office-spaces', name: 'Office Spaces', image: categoryOffices },
  { id: 'restaurants-cafes', name: 'Restaurants & Cafés', image: categoryRestaurants },
  { id: 'creative-studios', name: 'Creative Studios', image: categoryCommercial },
  { id: 'mobile-solutions', name: 'Mobile Solutions', image: categoryNovelty },
  { id: 'storage-purposes', name: 'Storage Purposes', image: categoryStorageQuotation },
  { id: 'warehouse-concepts', name: 'Warehouse Concepts', image: categoryWarehouseQuotation },
];

const exteriorOptions = [
  { id: 'rustic', name: 'Rustic Finish', image: exteriorRustic },
  { id: 'wood', name: 'Wood', image: exteriorWood },
  { id: 'brick', name: 'Brick', image: exteriorBrick },
  { id: 'aluminum', name: 'Aluminum', image: exteriorAluminum },
];

const interiorOptions = [
  { id: 'cladding', name: 'Cladding', image: interiorCladding },
  { id: 'luxury', name: 'Luxury', image: interiorLuxury },
  { id: 'sandwich', name: 'Sandwich Panel', image: interiorSandwich },
];

const floorOptions = [
  { id: 'wood', name: 'Wood', image: floorWood },
  { id: 'tile', name: 'Tile', image: floorTile },
  { id: 'ceramic', name: 'Ceramic', image: floorCeramic },
  { id: 'carpet', name: 'Carpet', image: floorCarpet },
];

const Customizer = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const magneticHeader = useMagneticHover(0.1);
  
  const [currentStep, setCurrentStep] = useState(1);
  const [selectionData, setSelectionData] = useState<SelectionData>({
    requirement: '',
    exteriorFinish: '',
    interiorFinish: '',
    floorType: '',
    additionalOptions: {
      airCondition: false,
      fan: false,
      solarPanel: false,
      storage: false,
    },
    contactInfo: {
      name: '',
      phone: '',
      location: '',
      email: '',
    },
  });
  const { toast } = useToast();

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleOptionSelect = (field: string, value: string) => {
    setSelectionData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAdditionalOptionToggle = (option: string) => {
    setSelectionData(prev => ({
      ...prev,
      additionalOptions: {
        ...prev.additionalOptions,
        [option]: !prev.additionalOptions[option as keyof typeof prev.additionalOptions],
      },
    }));
  };

  const handleContactInfoChange = (field: string, value: string) => {
    setSelectionData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        [field]: value,
      },
    }));
  };

  const handleSubmit = () => {
    const { name, phone, email } = selectionData.contactInfo;
    if (!name || !phone || !email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields (Name, Phone, Email).",
        variant: "destructive",
      });
      return;
    }

    // Simulate submission
    toast({
      title: "Quotation Request Submitted!",
      description: "We've received your request and will contact you within 24 hours.",
    });

    // Reset form after submission
    setCurrentStep(1);
    setSelectionData({
      requirement: '',
      exteriorFinish: '',
      interiorFinish: '',
      floorType: '',
      additionalOptions: {
        airCondition: false,
        fan: false,
        solarPanel: false,
        storage: false,
      },
      contactInfo: {
        name: '',
        phone: '',
        location: '',
        email: '',
      },
    });
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectionData.requirement !== '';
      case 2:
        return selectionData.exteriorFinish !== '';
      case 3:
        return selectionData.interiorFinish !== '';
      case 4:
        return selectionData.floorType !== '';
      case 5:
        return true; // Additional options are optional
      case 6:
        return selectionData.contactInfo.name && selectionData.contactInfo.phone && selectionData.contactInfo.email;
      default:
        return false;
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-8">Select Your Requirement</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <Card
                  key={category.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectionData.requirement === category.id
                      ? 'ring-2 ring-primary shadow-lg'
                      : ''
                  }`}
                  onClick={() => handleOptionSelect('requirement', category.id)}
                >
                  <div className="relative">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    {selectionData.requirement === category.id && (
                      <div className="absolute top-2 right-2 bg-primary rounded-full p-1">
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-center">{category.name}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-8">Select the EXTERIOR Finish (Wall)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {exteriorOptions.map((option) => (
                <Card
                  key={option.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectionData.exteriorFinish === option.id
                      ? 'ring-2 ring-primary shadow-lg'
                      : ''
                  }`}
                  onClick={() => handleOptionSelect('exteriorFinish', option.id)}
                >
                  <div className="relative">
                    <img
                      src={option.image}
                      alt={option.name}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                    {selectionData.exteriorFinish === option.id && (
                      <div className="absolute top-2 right-2 bg-primary rounded-full p-1">
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-center">{option.name}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-8">Select the INTERIOR Finish (Wall)</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {interiorOptions.map((option) => (
                <Card
                  key={option.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectionData.interiorFinish === option.id
                      ? 'ring-2 ring-primary shadow-lg'
                      : ''
                  }`}
                  onClick={() => handleOptionSelect('interiorFinish', option.id)}
                >
                  <div className="relative">
                    <img
                      src={option.image}
                      alt={option.name}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                    {selectionData.interiorFinish === option.id && (
                      <div className="absolute top-2 right-2 bg-primary rounded-full p-1">
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-center">{option.name}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-8">Select the Floor Type</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {floorOptions.map((option) => (
                <Card
                  key={option.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectionData.floorType === option.id
                      ? 'ring-2 ring-primary shadow-lg'
                      : ''
                  }`}
                  onClick={() => handleOptionSelect('floorType', option.id)}
                >
                  <div className="relative">
                    <img
                      src={option.image}
                      alt={option.name}
                      className="w-full h-40 object-cover rounded-t-lg"
                    />
                    {selectionData.floorType === option.id && (
                      <div className="absolute top-2 right-2 bg-primary rounded-full p-1">
                        <CheckCircle className="h-4 w-4 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-center">{option.name}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-8">Select Additional Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                { key: 'airCondition', label: 'Air Condition' },
                { key: 'fan', label: 'Fan' },
                { key: 'solarPanel', label: 'Solar Panel' },
                { key: 'storage', label: 'Storage' },
              ].map((option) => (
                <Card
                  key={option.key}
                  className="p-6 cursor-pointer transition-all hover:shadow-lg"
                  onClick={() => handleAdditionalOptionToggle(option.key)}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{option.label}</h3>
                    <div className="flex gap-4">
                      <Button
                        variant={
                          selectionData.additionalOptions[option.key as keyof typeof selectionData.additionalOptions]
                            ? 'default'
                            : 'outline'
                        }
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectionData(prev => ({
                            ...prev,
                            additionalOptions: {
                              ...prev.additionalOptions,
                              [option.key]: true,
                            },
                          }));
                        }}
                      >
                        Yes
                      </Button>
                      <Button
                        variant={
                          !selectionData.additionalOptions[option.key as keyof typeof selectionData.additionalOptions]
                            ? 'default'
                            : 'outline'
                        }
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectionData(prev => ({
                            ...prev,
                            additionalOptions: {
                              ...prev.additionalOptions,
                              [option.key]: false,
                            },
                          }));
                        }}
                      >
                        No
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );

      case 6:
        return (
          <div>
            <h2 className="text-2xl font-bold text-center mb-8">Submit Request Form</h2>
            <Card className="p-6 max-w-2xl mx-auto">
              <div className="space-y-6">
                <div>
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter your full name"
                    value={selectionData.contactInfo.name}
                    onChange={(e) => handleContactInfoChange('name', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={selectionData.contactInfo.phone}
                    onChange={(e) => handleContactInfoChange('phone', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="location">Where Do You Want to Build/Place</Label>
                  <Input
                    id="location"
                    placeholder="Enter location details"
                    value={selectionData.contactInfo.location}
                    onChange={(e) => handleContactInfoChange('location', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={selectionData.contactInfo.email}
                    onChange={(e) => handleContactInfoChange('email', e.target.value)}
                    required
                  />
                </div>
              </div>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12" ref={headerRef}>
            <div ref={magneticHeader.ref} style={magneticHeader.style}>
              <h1 className={`text-4xl font-bold mb-4 transition-all duration-700 ${
                headerVisible ? 'opacity-100 animate-slide-in-down' : 'opacity-0'
              }`} style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
                <span className="text-gradient-orange animate-glow">Quotation Request</span>
              </h1>
            </div>
            <p className={`text-xl text-muted-foreground max-w-3xl mx-auto transition-all duration-700 ${
              headerVisible ? 'opacity-100 animate-slide-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '1.1s', animationFillMode: 'both' }}>
              Follow our simple 6-step process to get a personalized container quote
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-12">
            <div className="flex justify-center">
              <div className="flex items-center space-x-2">
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="flex items-center">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                        i + 1 === currentStep
                          ? 'bg-primary text-primary-foreground'
                          : i + 1 < currentStep
                          ? 'bg-green-500 text-white'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {i + 1 < currentStep ? <CheckCircle className="h-4 w-4" /> : i + 1}
                    </div>
                    {i < 5 && (
                      <div
                        className={`w-12 h-1 mx-2 ${
                          i + 1 < currentStep ? 'bg-green-500' : 'bg-muted'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center mt-4">
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of 6
              </span>
            </div>
          </div>

          {/* Step Content */}
          <div className="mb-12">
            {renderStep()}
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center max-w-4xl mx-auto">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="flex gap-4">
              {currentStep === 6 ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  className="flex items-center gap-2"
                >
                  Submit Request
                </Button>
              ) : (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="flex items-center gap-2"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Customizer;