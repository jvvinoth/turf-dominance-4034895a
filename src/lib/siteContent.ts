export const siteContent = {
  meta: {
    title: "Turf Dominance",
    description: "Premium artificial turf facility with guaranteed availability. Book your turf in 60 seconds. No waiting lists, no disappointments — just book your slot and play.",
  },
  
  header: {
    logo: "TURF DOMINANCE",
    nav: [
      { label: "How It Works", href: "#how-it-works" },
      { label: "Turfs", href: "#turfs" },
      { label: "Membership", href: "#membership" },
      { label: "Availability", href: "#availability" },
      { label: "Contact", href: "#contact" },
    ],
    cta: "BOOK NOW",
  },

  hero: {
    badge: "⚡ INSTANT BOOKING",
    headline: {
      line1: "Your Turf. Your Time.",
      line2: "Booked in ",
      highlight: "60 Seconds.",
    },
    subtext: "Premium artificial turf facility with guaranteed availability. No waiting lists, no disappointments — just book your slot and play.",
    primaryCta: "BOOK YOUR SLOT",
    secondaryCta: "VIEW MEMBERSHIP",
    availabilityCard: {
      title: "Today's Availability",
      slots: [
        { time: "6:00 PM - 7:00 PM", status: "AVAILABLE" },
        { time: "7:00 PM - 8:00 PM", status: "AVAILABLE" },
        { time: "8:00 PM - 9:00 PM", status: "FILLING FAST" },
        { time: "9:00 PM - 10:00 PM", status: "AVAILABLE" },
      ],
      link: "See Full Calendar →",
    },
  },

  howItWorks: {
    overline: "THE PROCESS",
    headline: "Book Your Turf in 3 Simple Steps",
    steps: [
      {
        number: "01",
        icon: "Calendar",
        title: "Check Availability",
        description: "View real-time slot availability across all our premium turf facilities in one glance.",
      },
      {
        number: "02",
        icon: "MousePointer",
        title: "Pick Your Slot",
        description: "Select your preferred date, time, and turf. Lock in your reservation instantly with our seamless booking system.",
      },
      {
        number: "03",
        icon: "MessageCircle",
        title: "Confirm Booking",
        description: "Receive instant confirmation via WhatsApp and email. Show up and play — it's that simple.",
      },
    ],
  },

  turfShowcase: {
    overline: "OUR FACILITIES",
    headline: "Premium Turfs Built for Performance",
    subtext: "State-of-the-art artificial turf with professional-grade drainage, lighting, and amenities. Every surface is maintained to championship standards.",
    turfs: [
      {
        name: "Championship Arena",
        size: "80m × 50m",
        surface: "FIFA-Grade Artificial Turf",
        lighting: "LED Floodlights",
        image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=1600&q=80",
        featured: true,
      },
      {
        name: "Elite 7-a-side",
        size: "60m × 40m",
        surface: "Professional Synthetic Grass",
        lighting: "Premium LED",
        image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Pro 5-a-side",
        size: "40m × 30m",
        surface: "All-Weather Turf",
        lighting: "High-Intensity LED",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Training Ground",
        size: "50m × 35m",
        surface: "Multi-Sport Turf",
        lighting: "Adaptive LED System",
        image: "https://images.unsplash.com/photo-1489944440615-453fc2b6a9a9?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },

  membership: {
    overline: "PRICING",
    headline: "Choose Your Level of Dominance",
    subtext: "Flexible plans for casual players and serious teams. All memberships include instant booking, priority support, and exclusive perks.",
    tiers: [
      {
        name: "Casual Player",
        price: "$25",
        period: "per session",
        description: "Perfect for occasional games and weekend warriors.",
        features: [
          "Pay-as-you-go flexibility",
          "Book up to 7 days in advance",
          "Standard time slots",
          "Online booking dashboard",
          "Email confirmation",
        ],
        cta: "Book a Session",
        highlighted: false,
      },
      {
        name: "Team Elite",
        price: "$199",
        period: "per month",
        description: "For committed teams who play regularly and need guaranteed slots.",
        features: [
          "4 sessions per month included",
          "Book up to 30 days in advance",
          "Priority slot selection",
          "Dedicated team dashboard",
          "WhatsApp + Email alerts",
          "15% off additional bookings",
          "Free equipment storage",
        ],
        cta: "Go Elite",
        highlighted: true,
        badge: "MOST POPULAR",
      },
      {
        name: "Pro Club",
        price: "$449",
        period: "per month",
        description: "Ultimate access for clubs and organizations. Maximum flexibility and premium benefits.",
        features: [
          "10 sessions per month included",
          "Book up to 90 days in advance",
          "First pick on all slots",
          "Multi-team management",
          "Priority customer support",
          "25% off additional bookings",
          "Free equipment storage",
          "Exclusive locker access",
          "Complimentary tournament hosting",
        ],
        cta: "Go Pro",
        highlighted: false,
      },
    ],
  },

  availability: {
    overline: "LIVE SCHEDULE",
    headline: "This Week's Availability",
    subtext: "All times shown are in local time. Green = Available, Yellow = Filling Fast, Red = Booked.",
    ctaText: "Book Your Preferred Slot",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    timeSlots: [
      { time: "6:00 AM", slots: ["available", "available", "available", "available", "available", "booked", "booked"] },
      { time: "8:00 AM", slots: ["available", "available", "booked", "available", "available", "filling", "filling"] },
      { time: "10:00 AM", slots: ["available", "booked", "available", "available", "booked", "filling", "available"] },
      { time: "12:00 PM", slots: ["available", "available", "available", "filling", "available", "booked", "booked"] },
      { time: "2:00 PM", slots: ["filling", "available", "available", "available", "filling", "booked", "booked"] },
      { time: "4:00 PM", slots: ["filling", "filling", "booked", "filling", "booked", "booked", "booked"] },
      { time: "6:00 PM", slots: ["booked", "filling", "filling", "booked", "booked", "booked", "booked"] },
      { time: "8:00 PM", slots: ["booked", "booked", "booked", "booked", "booked", "booked", "filling"] },
    ],
  },

  contact: {
    overline: "GET IN TOUCH",
    headline: "Ready to Dominate?",
    subtext: "Questions about booking, membership, or facilities? We're here to help you get on the field.",
    details: {
      phone: "+1 (555) 123-4567",
      email: "play@turfdominance.com",
      address: "123 Sports Complex Drive, Athletic District, City, State 12345",
      hours: "Open Daily: 6:00 AM - 11:00 PM",
    },
    whatsappCta: "Message Us on WhatsApp",
    whatsappNumber: "+15551234567",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841894146034!2d-73.98784368459395!3d40.75889297932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1635959783242!5m2!1sen!2sus",
  },

  footer: {
    tagline: "Premium turf facilities. Instant booking. Zero hassle.",
    sections: [
      {
        title: "Quick Links",
        links: [
          { label: "How It Works", href: "#how-it-works" },
          { label: "Our Turfs", href: "#turfs" },
          { label: "Membership Plans", href: "#membership" },
          { label: "Availability", href: "#availability" },
        ],
      },
      {
        title: "Support",
        links: [
          { label: "Contact Us", href: "#contact" },
          { label: "FAQs", href: "#faq" },
          { label: "Booking Policy", href: "#policy" },
          { label: "Cancellation Terms", href: "#terms" },
        ],
      },
      {
        title: "Connect",
        links: [
          { label: "Instagram", href: "#" },
          { label: "Facebook", href: "#" },
          { label: "Twitter", href: "#" },
          { label: "WhatsApp", href: "#" },
        ],
      },
    ],
    legal: [
      { label: "Privacy Policy", href: "#privacy" },
      { label: "Terms of Service", href: "#terms" },
      { label: "Refund Policy", href: "#refunds" },
    ],
    copyright: "© 2024 Turf Dominance. All rights reserved.",
  },
} as const;

export type SiteContent = typeof siteContent;
