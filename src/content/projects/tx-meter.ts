import type { Project } from "@/features/projects/types/project";

export const txMeter = {
  slug: "tx-meter",

  title: "TX-Meter — Taxi Management Platform",

  summary:
    "A multi-tenant taxi management platform combining GPS-based fare calculation, real-time ride monitoring, integrated mobile payments and operational analytics.",

  category: "full-stack",

  type: "personal-project",

  role: "Solo Developer & System Designer",

  technologies: [
    "TypeScript",
    "NestJS",
    "React",
    "React Native",
    "Expo",
    "PostgreSQL",
    "SSE",
    "JWT",
    "GPS",
    "Viva Wallet",
    "REST API",
    "Webhooks",
  ],

  featured: true,
  published: true,
  displayOrder: 3,

  coverImage: {
    src: "/images/projects/tx-meter/admin/tx-meter-dashboard.png",
    alt: "TX-Meter administration dashboard",
    width: 1920,
    height: 1080,
  },

  screenshots: [],

  galleryGroups: [
    {
      id: "administration",
      title: "Administration Platform",
      description:
        "Centralized operational management, real-time ride monitoring and payment analytics.",
      layout: "landscape",
      images: [
        {
          src: "/images/projects/tx-meter/admin/tx-meter-dashboard.png",
          alt: "TX-Meter administration dashboard",
          width: 1920,
          height: 1080,
          caption: "Centralized overview of taxi operations and business performance.",
        },
        {
          src: "/images/projects/tx-meter/admin/tx-meter-live-operations.png",
          alt: "Real-time ride monitoring dashboard",
          width: 1920,
          height: 1080,
          caption: "Live ride monitoring with alerts for unusually long rides.",
        },
        {
          src: "/images/projects/tx-meter/admin/tx-meter-payment-dashboard.png",
          alt: "Payment analytics dashboard",
          width: 1920,
          height: 1080,
          caption: "Revenue trends, payment statistics and financial visualizations.",
        },
        {
          src: "/images/projects/tx-meter/admin/tx-meter-ride-management.png",
          alt: "Ride management dashboard",
          width: 1920,
          height: 1080,
          caption: "Centralized ride records, operational details and status tracking.",
        },
      ],
    },
    {
      id: "driver-application",
      title: "Driver Mobile Application",
      description:
        "A mobile workflow for managing rides, GPS tracking, fare calculation and driver information.",
      layout: "portrait",
      images: [
        {
          src: "/images/projects/tx-meter/mobile/tx-meter-mobile-dashboard.jpg",
          alt: "Driver home screen",
          width: 390,
          height: 844,
          caption: "Daily ride count, earnings, online duration, average fare and GPS status.",
        },
        {
          src: "/images/projects/tx-meter/mobile/tx-meter-mobile-ongoing-ride.jpg",
          alt: "Active ride screen",
          width: 390,
          height: 844,
          caption: "Real-time fare calculation, accumulated distance and elapsed time.",
        },
        {
          src: "/images/projects/tx-meter/mobile/tx-meter-mobile-ride-history.jpg",
          alt: "Driver ride history",
          width: 390,
          height: 844,
          caption: "Historical ride records, ride details and payment statuses.",
        },
        {
          src: "/images/projects/tx-meter/mobile/tx-meter-mobile-profile.jpg",
          alt: "Driver profile screen",
          width: 390,
          height: 844,
          caption: "Driver profile and personal information management.",
        },
      ],
    },
    {
      id: "payment-workflow",
      title: "Integrated Payment Workflow",
      description:
        "From ride completion to mobile payment collection, webhook confirmation and digital receipt delivery.",
      layout: "portrait",
      diagram: {
        src: "/images/diagrams/tx-meter-payment.svg",
        alt: "TX-Meter payment processing and webhook validation workflow",
        width: 800,
        height: 1200,
        caption:
          "Webhook-based payment confirmation with duplicate event detection, merchant validation and transaction amount verification.",
      },

      images: [
        {
          src: "/images/projects/tx-meter/mobile/tx-meter-mobile-ride-pending.jpg",
          alt: "Completed ride awaiting payment",
          width: 390,
          height: 844,
          caption: "Completed ride with the final fare awaiting payment.",
        },
        {
          src: "/images/projects/tx-meter/mobile/tx-meter-mobile-viva-payment.jpeg",
          alt: "Viva Wallet Tap to Pay interface",
          width: 390,
          height: 844,
          caption: "Payment handoff to Viva Wallet with the calculated fare.",
        },
        {
          src: "/images/projects/tx-meter/mobile/tx-meter-mobile-ride-receipt.jpg",
          alt: "Payment confirmation and digital receipt",
          width: 390,
          height: 844,
          caption: "Confirmed payment with a QR code for accessing the digital receipt.",
        },
      ],
    },
  ],

  caseStudy: {
    problem:
      "Taxi operators need a centralized way to manage rides, monitor ongoing operations, calculate fares and track payments. Drivers also need a mobile workflow that combines ride tracking, fare calculation and payment collection without relying on disconnected applications.",

    solution:
      "TX-Meter combines a driver-facing mobile application with a centralized administration platform. The mobile application calculates fares using GPS-derived distance and elapsed time, while the administration platform provides real-time operational monitoring, ride management and payment analytics.",

    contributions: [
      "Independently designed and implemented the complete application architecture.",
      "Developed a multi-tenant backend using NestJS and PostgreSQL.",
      "Built a React administration dashboard for ride management, operational monitoring and payment analytics.",
      "Developed a cross-platform driver application using React Native and Expo.",
      "Implemented GPS-based distance tracking and real-time fare calculation.",
      "Designed tenant-specific pricing policies with configurable validity periods.",
      "Implemented real-time ride monitoring using Server-Sent Events.",
      "Integrated Viva Wallet payment handoff and webhook-based payment confirmation.",
      "Implemented digital receipt access through QR codes.",
      "Designed JWT-based authentication.",
    ],

    architecture: {
      description:
        "TX-Meter uses a multi-tenant client-server architecture consisting of a React administration dashboard, a React Native driver application and a centralized NestJS backend. The mobile application collects device GPS coordinates and calculates ride fares using distance, elapsed time and tenant-specific pricing policies. PostgreSQL stores operational data, ride records, pricing configurations and payment events. Server-Sent Events enable real-time operational monitoring, while Viva Wallet provides mobile payment collection with webhook-based payment confirmation.",

      diagram: {
        src: "/images/diagrams/tx-meter-architecture.svg",
        alt: "TX-Meter system architecture showing client applications, backend services, PostgreSQL and Viva Wallet integration",
        width: 1200,
        height: 900,
        caption:
          "System architecture connecting the administration platform, driver application, centralized backend and external payment provider.",
      },

      components: [
        "React and TypeScript administration dashboard",
        "React Native and Expo driver application",
        "NestJS REST API",
        "PostgreSQL persistence",
        "JWT-based authentication",
        "Multi-tenant pricing policies",
        "Device GPS tracking and fare calculation",
        "Ride lifecycle management",
        "Server-Sent Events for real-time monitoring",
        "Operational and payment analytics",
        "Viva Wallet Tap to Pay integration",
        "Idempotent payment webhook processing",
        "QR-based digital receipt delivery",
      ],
    },

    technicalDecisions: [
      {
        title: "Multi-tenant architecture",
        description:
          "Tenant-specific pricing policies allow individual taxi companies to configure their own fare structures, including base fares, distance-based rates, time-based rates and pricing validity periods.",
      },
      {
        title: "GPS-based distance calculation",
        description:
          "The mobile application collects GPS coordinates during active rides, calculates distances between consecutive location points and accumulates the total distance for real-time fare calculation.",
      },
      {
        title: "Configurable fare calculation",
        description:
          "Ride pricing combines a base fare, distance-based charges and time-based charges according to the applicable tenant pricing policy.",
      },
      {
        title: "Server-Sent Events",
        description:
          "SSE provides continuous server-to-client updates for the administration dashboard, enabling live ride monitoring and operational alerts without requiring repeated polling.",
      },
      {
        title: "Operational anomaly monitoring",
        description:
          "The live operations dashboard identifies rides that exceed average duration, helping administrators recognize potentially unusual operational activity.",
      },
      {
        title: "Integrated mobile payment workflow",
        description:
          "The driver application transfers the calculated fare to Viva Wallet on the same device, enabling customers to complete payments using Tap to Pay.",
      },
      {
        title: "Idempotent webhook processing",
        description:
          "Incoming payment events are persisted and checked for previous processing. Event types, required fields, merchant identifiers, payment status and transaction amounts are validated before updating the corresponding payment record.",
      },
      {
        title: "Digital receipt delivery",
        description:
          "Following payment confirmation, the application provides a QR code through which customers can access their digital receipt.",
      },
    ],

    results: [
      "Implemented a driver application covering the ride lifecycle from ride initiation to payment confirmation.",
      "Built a centralized administration platform for real-time monitoring and operational analytics.",
      "Implemented configurable company-specific fare calculation.",
      "Integrated mobile payment handoff and webhook-based payment confirmation.",
      "The project remains unpublished, with active development currently paused.",
    ],
  },
} as const satisfies Project;
