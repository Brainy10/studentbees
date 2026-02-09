import { db } from "./db";
import { helpRequests, studentApplications } from "@shared/schema";

export async function seedDatabase() {
  const existingRequests = await db.select().from(helpRequests);
  if (existingRequests.length > 0) return;

  await db.insert(helpRequests).values([
    {
      whoIsBooking: "senior",
      name: "Margaret Thompson",
      phone: "(805) 555-0134",
      email: "margaret.t@email.com",
      city: "Santa Barbara",
      taskCategories: ["Yardwork"],
      details: "Need help raking leaves and trimming rose bushes in the front yard. Yard is about 1/4 acre.",
      preferredTimes: "Weekday mornings, before noon",
      urgency: "next-week",
    },
    {
      whoIsBooking: "family",
      name: "David Kim",
      phone: "(805) 555-0287",
      email: "david.k@email.com",
      city: "Goleta",
      taskCategories: ["Tech Help"],
      details: "My mother needs help setting up her new iPad and connecting it to her Wi-Fi. She also wants to learn video calling.",
      preferredTimes: "Saturday afternoon",
      urgency: "flexible",
    },
    {
      whoIsBooking: "senior",
      name: "Robert Garcia",
      phone: "(805) 555-0456",
      city: "Montecito",
      taskCategories: ["Errands"],
      details: "Weekly grocery shopping at Vons and pharmacy pickup at CVS.",
      preferredTimes: "Tuesday or Thursday mornings",
      urgency: "this-week",
    },
    {
      whoIsBooking: "family",
      name: "Susan Williams",
      phone: "(805) 555-0198",
      email: "susan.w@email.com",
      city: "Carpinteria",
      taskCategories: ["Light Housekeeping"],
      details: "Looking for bi-weekly cleaning help for my mother. Vacuuming, dusting, and laundry folding.",
      preferredTimes: "Flexible",
      urgency: "next-week",
    },
  ]);

  await db.insert(studentApplications).values([
    {
      name: "Jake Martinez",
      school: "UCSB",
      phone: "(805) 555-1001",
      email: "jake.m@ucsb.edu",
      skills: ["Yardwork & Gardening", "Moving & Lifting", "Errands & Shopping"],
      availability: "weekends",
      hasTransportation: "yes",
      shortIntro: "I'm a junior at UCSB studying environmental science. I grew up helping my grandparents with their garden and home maintenance. I love working outdoors and connecting with people.",
    },
    {
      name: "Emily Chen",
      school: "UCSB",
      phone: "(805) 555-1002",
      email: "emily.c@ucsb.edu",
      skills: ["Tech Support", "Companionship & Check-ins", "Housekeeping & Organizing"],
      availability: "weekday-afternoons",
      hasTransportation: "no",
      shortIntro: "Computer science major who loves teaching technology to others. I volunteered at a senior center last summer and really enjoyed it. Patient and friendly!",
    },
    {
      name: "Carlos Rivera",
      school: "Santa Barbara City College",
      phone: "(805) 555-1003",
      email: "carlos.r@sbcc.edu",
      skills: ["Errands & Shopping", "Moving & Lifting", "Pet Care", "Cooking & Meal Prep"],
      availability: "flexible",
      hasTransportation: "yes",
      shortIntro: "Studying culinary arts at SBCC. I have a reliable car and experience with elderly care from helping my own grandparents. Can also help with meal prep!",
    },
  ]);
}
