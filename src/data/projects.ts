export interface Project {
  id: string;
  title: string;
  category: string;
  categoryColor: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  architecture?: string[];
  myContribution: string;
  githubUrl?: string;
  liveUrl?: string;
  status: 'completed' | 'in-progress' | 'academic';
  highlight?: boolean;
}

export const projects: Project[] = [
  {
    id: "sap-enterprise-portal",
    title: "SAP Enterprise Portal Suite",
    category: "Enterprise SAP Development",
    categoryColor: "#6EE7B7",
    description: "A collection of enterprise portal solutions connecting SAP backend business processes with modern frontend applications — covering Customer, Vendor, Employee, Maintenance, Shop Floor, Quality, and EHSM portals.",
    longDescription: "This enterprise portal suite bridges the gap between complex SAP backend systems and intuitive frontend experiences. Built to serve multiple business stakeholders across the enterprise, each portal is purpose-designed for its user group while sharing a common SAP integration backbone.",
    problem: "Enterprise organizations running SAP need intuitive, role-based frontend applications that surface the right business data at the right time — without exposing unnecessary system complexity to end users.",
    solution: "A unified SAP integration layer using OData services and RFC function modules, with dedicated portal frontends for each business domain, enabling seamless data exchange between SAP backend processes and modern web interfaces.",
    features: [
      "Customer Portal — order management, delivery tracking, invoice access",
      "Vendor Portal — PO management, goods receipt, payment status",
      "Employee Portal — leave management, payslips, HR workflows",
      "Maintenance Portal — work orders, plant maintenance, equipment tracking",
      "Shop Floor Portal — production orders, BOM management, confirmations",
      "Quality Management — inspection lots, quality notifications, results recording",
      "EHSM Functionality — health & safety compliance, incident management",
    ],
    techStack: ["SAP ABAP", "SAP Gateway", "SAP OData", "RFC", "SAP UI5", "Angular", "TypeScript", "Flutter"],
    architecture: [
      "Frontend Applications (Angular / SAP UI5 / Flutter)",
      "SAP Integration Layer (OData Services + RFC)",
      "SAP Backend (ABAP / RICEFW Objects)",
      "Business Data (SAP ECC / S/4HANA)",
    ],
    myContribution: "Involved in design and development of SAP OData services, ABAP backend logic, RICEFW objects, and frontend portal integration with SAP Gateway. Worked across multiple portal domains with a focus on enterprise data flow and UI/UX.",
    status: "completed",
    highlight: true,
  },
  {
    id: "progressplus",
    title: "ProgressPlus",
    category: "Full Stack Development",
    categoryColor: "#818CF8",
    description: "A Student and Teacher Management System designed to simplify academic administration and classroom management — handling students, teachers, classes, assessments, attendance, marks, and fee management.",
    longDescription: "ProgressPlus is a full-stack academic management platform that digitizes the day-to-day operations of educational institutions. From student enrollment and batch management to fee collection and assessment tracking, the system provides a unified dashboard for administrators and educators.",
    problem: "Educational institutions rely on scattered spreadsheets and manual records to manage students, track attendance, record marks, and collect fees — resulting in administrative overhead, data inconsistency, and lack of real-time visibility.",
    solution: "A comprehensive web application with a Spring Boot REST API backend and a clean, responsive frontend — giving administrators and teachers real-time access to student data, attendance records, assessment results, and financial information.",
    features: [
      "Student registration and profile management",
      "Teacher management and subject assignment",
      "Class and batch organization",
      "Assessment creation and marks entry",
      "Attendance tracking with daily records",
      "Fee management and payment status",
      "Dashboard analytics and reports",
    ],
    techStack: ["Java", "Spring Boot", "PostgreSQL", "HTML", "CSS", "JavaScript"],
    myContribution: "Designed and developed the full application — from database schema design to backend REST APIs and frontend interface. Implemented core features including student CRUD, attendance tracking, marks management, and fee processing.",
    status: "completed",
    highlight: true,
  },
  {
    id: "attendance-management",
    title: "Attendance Management System",
    category: "Web Application",
    categoryColor: "#F59E0B",
    description: "An attendance management application that organizes employee punch data and simplifies attendance tracking — supporting Excel upload, monthly cycles, and a manager-oriented workflow.",
    longDescription: "This web application streamlines employee attendance tracking by allowing managers to upload Excel punch data, view organized attendance records, and manage monthly attendance cycles — eliminating manual reconciliation work.",
    problem: "HR managers spend significant time manually reconciling raw punch data from biometric systems with attendance records. The process is error-prone, time-consuming, and lacks a clean interface for data review.",
    solution: "A web application that accepts Excel attendance files, automatically processes and organizes punch records, and displays clean attendance views for manager review — covering monthly cycles with clear status indicators.",
    features: [
      "Excel file upload and automatic parsing",
      "Attendance data visualization by employee",
      "Monthly attendance cycle management",
      "Present/Absent/Leave status tracking",
      "Manager-oriented approval workflow",
      "Export functionality for processed records",
    ],
    techStack: ["JavaScript", "Supabase", "Excel / XLSX Parsing"],
    myContribution: "Sole developer — built the complete frontend, integrated Supabase for real-time data storage, implemented Excel parsing logic, and designed the attendance dashboard and monthly cycle views.",
    status: "completed",
  },
  {
    id: "bookstore",
    title: "BookStore Application",
    category: "Backend Development",
    categoryColor: "#EC4899",
    description: "A bookstore application that allows users to browse books, search for products, manage a shopping cart, and place orders — built with a Java Spring Boot backend and Bootstrap frontend.",
    longDescription: "A full-featured e-commerce bookstore application with a RESTful Spring Boot backend, MySQL database, and a clean Bootstrap UI. Users can browse the book catalog, search by title or author, add items to their cart, and complete the order flow.",
    problem: "Building a clean, well-structured e-commerce application from scratch that demonstrates RESTful API design, database relationships, and a smooth user experience — while maintaining clean, maintainable Java code.",
    solution: "A layered Spring Boot application with clearly separated controllers, services, and repositories. MySQL handles relational data for books, users, and orders. The frontend uses Bootstrap for a responsive, clean UI.",
    features: [
      "Book catalog with category browsing",
      "Full-text search by title and author",
      "Shopping cart with quantity management",
      "Order placement and order history",
      "RESTful API with proper HTTP methods",
      "MySQL relational database with JPA/Hibernate",
    ],
    techStack: ["Java", "Spring Boot", "MySQL", "Bootstrap", "JPA / Hibernate", "REST API"],
    myContribution: "Designed the full application architecture — database schema, Spring Boot REST APIs, service layer, and Bootstrap frontend. Implemented the complete e-commerce flow from product listing to order management.",
    status: "completed",
  },
  {
    id: "doctor-on-call",
    title: "Doctor on Call",
    category: "Academic Project",
    categoryColor: "#6EE7B7",
    description: "An Emergency Healthcare Support System focused on saving lives through faster emergency response — featuring a DOC Bot that activates via biometric confirmation, tracks ambulances, and shares patient data with hospitals in real time.",
    longDescription: "Doctor on Call is an emergency healthcare platform designed to minimize response time in medical emergencies. The core innovation is the DOC Bot, which is activated through biometric confirmation and immediately coordinates ambulance tracking, relative notification, and hospital data sharing.",
    problem: "Emergency medical response suffers from slow coordination between patients, ambulances, families, and hospitals — leading to critical delays in care that can be life-threatening.",
    solution: "An automated emergency response system where biometric activation triggers a coordinated response — dispatching ambulances, alerting relatives, and sharing patient medical data with the receiving hospital simultaneously.",
    features: [
      "DOC Bot activated via biometric confirmation",
      "Real-time ambulance tracking and dispatch",
      "Automated relative notification system",
      "Patient data sharing with hospitals in real time",
      "Emergency response coordination dashboard",
    ],
    techStack: ["Java", "HTML", "CSS", "MySQL"],
    myContribution: "Developed the core emergency response logic, DOC Bot activation flow, and the patient data coordination system as part of academic final year project work.",
    status: "academic",
  },
  {
    id: "blood-to-survive",
    title: "Blood to Survive",
    category: "Academic Project",
    categoryColor: "#EF4444",
    description: "A web-based Blood Donation System connecting donors with hospitals and patients in urgent need — featuring real-time donor location tracking and live availability updates to tackle blood shortages.",
    longDescription: "Blood to Survive addresses the critical challenge of blood availability during emergencies by creating a real-time platform connecting voluntary donors with hospitals and patients. The system maintains a live donor registry with location data and availability status.",
    problem: "Blood shortages during medical emergencies stem from poor coordination between willing donors and hospitals — with no real-time visibility into donor availability or location.",
    solution: "A web platform with a live donor registry, real-time location tracking of available donors, and instant communication channels between hospitals and donors — drastically reducing the time to find compatible blood.",
    features: [
      "Real-time blood donor location tracking",
      "Live blood availability updates by type",
      "Hospital-to-donor request system",
      "Donor registration and availability management",
      "Blood group-based filtering and matching",
    ],
    techStack: ["Java", "HTML", "CSS", "MySQL"],
    myContribution: "Built the donor registration system, real-time availability tracking, and the hospital request coordination interface as part of an academic collaborative project.",
    status: "academic",
  },
];
