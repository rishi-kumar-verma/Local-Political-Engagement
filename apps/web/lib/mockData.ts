// Mock data for when API is not ready
export const mockLeaders = [
  {
    id: "1",
    name: "Rajesh Kumar",
    ward_number: 12,
    role: "politician",
    aadhaar: "1234-5678-9012",
    approved: true,
    rating_avg: 92,
    rating_count: 145,
  },
  {
    id: "2",
    name: "Amit Singh",
    ward_number: 8,
    role: "politician",
    aadhaar: "1234-5678-9013",
    approved: true,
    rating_avg: 78,
    rating_count: 89,
  },
  {
    id: "3",
    name: "Priya Sharma",
    ward_number: 5,
    role: "politician",
    aadhaar: "1234-5678-9014",
    approved: true,
    rating_avg: 74,
    rating_count: 76,
  },
  {
    id: "4",
    name: "Arjun Mehta",
    ward_number: 8,
    role: "politician",
    aadhaar: "1234-5678-9015",
    approved: true,
    rating_avg: 88,
    rating_count: 112,
  },
  {
    id: "5",
    name: "Karan Johar",
    ward_number: 3,
    role: "politician",
    aadhaar: "1234-5678-9016",
    approved: true,
    rating_avg: 81,
    rating_count: 98,
  },
  {
    id: "6",
    name: "Sneha Kapoor",
    ward_number: 15,
    role: "politician",
    aadhaar: "1234-5678-9017",
    approved: true,
    rating_avg: 85,
    rating_count: 134,
  },
];

export const mockPosts = [
  {
    id: "post1",
    observer_id: "user1",
    ward_number: 12,
    title: "Street Light Installation",
    description: "New LED street lights installed on Main Street to improve safety at night",
    media: ["https://images.unsplash.com/photo-1549887534-7b77f3dcccce?w=400&h=250&fit=crop"],
    votes: 234,
    politician_id: "1",
    completed: true,
    category: "Infrastructure",
  },
  {
    id: "post2",
    observer_id: "user2",
    ward_number: 8,
    title: "Road Repair Project",
    description: "Highway 5 undergoes major repair work to fix potholes and improve traffic flow",
    media: [
      "https://images.unsplash.com/photo-1486152862003-f0770c7e05af?w=400&h=250&fit=crop",
      "https://images.unsplash.com/photo-1503387762519-52581002a4e6?w=400&h=250&fit=crop",
    ],
    votes: 156,
    politician_id: "2",
    completed: false,
    category: "Infrastructure",
  },
  {
    id: "post3",
    observer_id: "user3",
    ward_number: 5,
    title: "Community Park Renovation",
    description: "Central park renovation completed ahead of schedule with new playground equipment",
    media: ["https://images.unsplash.com/photo-1549926786-44b102d3e89c?w=400&h=250&fit=crop"],
    votes: 445,
    politician_id: "3",
    completed: true,
    category: "General",
  },
  {
    id: "post4",
    observer_id: "user1",
    ward_number: 12,
    title: "Broken Water Pipe on Green Valley",
    description: "Water leak causing significant waste on Green Valley Apts main road",
    media: ["https://images.unsplash.com/photo-1609906410885-f4b04d926d16?w=400&h=250&fit=crop"],
    votes: 89,
    politician_id: null,
    completed: false,
    category: "Sanitation",
  },
  {
    id: "post5",
    observer_id: "user4",
    ward_number: 3,
    title: "Poor Street Lighting",
    description: "Multiple street lamps not functioning in North Sector residential area",
    media: ["https://images.unsplash.com/photo-1557804506-669714d2e745?w=400&h=250&fit=crop"],
    votes: 123,
    politician_id: null,
    completed: false,
    category: "Safety",
  },
];

export const mockCurrentUser = {
  id: "user1",
  name: "John Doe",
  aadhaar: "1234-5678-9099",
  role: "citizen",
  ward_number: 12,
  approved: true,
  rating_avg: 0,
  rating_count: 0,
  email: "john.doe@example.com",
  phone: "+91-9876543210",
  address: "123 Green Valley Apts, North Sector, District Cannel",
  dob: "15/05/1990",
};

export const mockPendingPoliticians = [
  {
    id: "pending1",
    name: "New Politician 1",
    aadhaar: "1234-5678-9020",
    role: "politician",
    ward_number: 1,
    approved: false,
  },
  {
    id: "pending2",
    name: "New Politician 2",
    aadhaar: "1234-5678-9021",
    role: "politician",
    ward_number: 2,
    approved: false,
  },
];

// Simulate API delays
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Mock implementations
export const mockApi = {
  async fetchPosts() {
    await delay(300);
    return mockPosts;
  },

  async aadhaarLogin(name: string, aadhaar: string, role = "citizen") {
    await delay(500);
    return {
      user: {
        id: `user_${Date.now()}`,
        name,
        aadhaar,
        role,
        ward_number: parseInt(aadhaar.slice(-2)) % 20 + 1,
        approved: role === "citizen",
        rating_avg: 0,
        rating_count: 0,        email: "",
        phone: "",
        address: "",
        dob: "",      },
    };
  },

  async uploadFile(file: File) {
    await delay(1000);
    return {
      url: `/uploads/${file.name}`,
    };
  },

  async registerPolitician(name: string, aadhaar: string, leader_id?: string) {
    await delay(400);
    return {
      id: `pol_${Date.now()}`,
      name,
      aadhaar,
      role: "politician",
      leader_id,
      approved: false,
      ward_number: parseInt(aadhaar.slice(-2)) % 20 + 1,
      rating_avg: 0,
      rating_count: 0,
    };
  },

  async ratePolitician(politician_id: string, score: number, comment?: string) {
    await delay(300);
    return {
      id: `rating_${Date.now()}`,
      politician_id,
      score,
      comment,
      voter_id: mockCurrentUser.id,
    };
  },

  async approvePolitician(user_id: string) {
    await delay(300);
    return { approved: true };
  },

  async createPost(payload: any) {
    await delay(500)
    return {
      id: `post_${Date.now()}`,
      _id: `post_${Date.now()}`,
      ...payload,
      votes: 0,
      category: payload.category || "General",
      completed: false,
    }
  },

  async getPendingPoliticians() {
    await delay(300);
    return mockPendingPoliticians;
  },

  async getMe() {
    await delay(200);
    return mockCurrentUser;
  },

  async updateProfile(updates: any) {
    await delay(400);
    return {
      ...mockCurrentUser,
      ...updates,
    };
  },
};
