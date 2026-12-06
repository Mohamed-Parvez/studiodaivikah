# Studio Daivikah — System Design Document

**Target Platform**: Next.js 16 (App Router) / PostgreSQL (Neon) / Vercel Serverless  
**Version**: 2.3.0  

---

## 1. High-Level System Architecture

```mermaid
flowchart TD
    subgraph ClientLayer["Client Layer (Browsers & Devices)"]
        WebUser["Public Visitors / Applicants"]
        AdminUser["Studio Administrators"]
        Crawler["Search Engines (Googlebot, Bing)"]
    end

    subgraph EdgeCDN["Edge & CDN Tier (Vercel Edge Network)"]
        DNS["DNS / SSL Routing (studiodaivikah.com)"]
        EdgeCache["Edge Cache & Static Asset Delivery"]
    end

    subgraph AppLayer["Application Tier (Next.js 16 App Router)"]
        RSC["React Server Components (SSR / ISR)"]
        RCC["React Client Components (Interactive UI)"]
        APIRoutes["Route Handlers (/api/*)"]
        SharedModules["Shared Modules (types/, constants/, lib/)"]
        SEOEngine["SEO Engine (Metadata, Sitemap, Schema.org)"]
    end

    subgraph StorageLayer["Cloud Storage Tier"]
        Cloudinary["Cloudinary CDN (Images & Raw Documents)"]
    end

    subgraph DataLayer["Persistence Tier"]
        Prisma["Prisma ORM 6"]
        NeonDB[("Neon Serverless PostgreSQL\n(AWS us-east-1 Pooler)")]
    end

    subgraph ExternalServices["External Integration Services"]
        GmailSMTP["Nodemailer SMTP (Google Workspace / Gmail)"]
        VercelAnalytics["Vercel Web Analytics"]
        GSC["Google Search Console"]
    end

    WebUser --> DNS
    AdminUser --> DNS
    Crawler --> DNS
    DNS --> EdgeCache
    EdgeCache --> RSC
    EdgeCache --> RCC
    RCC --> APIRoutes
    RSC --> SharedModules
    RCC --> SharedModules
    APIRoutes --> SharedModules
    RSC --> Prisma
    APIRoutes --> Prisma
    APIRoutes --> StorageLayer
    APIRoutes --> GmailSMTP
    Prisma --> NeonDB
    SEOEngine --> GSC
    RCC --> VercelAnalytics
```

---

## 2. Database Architecture & ERD

```mermaid
erDiagram
    Project ||--o| Blog : "has"
    Project2 ||--o| Blog2 : "has"
    Job ||--o{ JobApplication : "receives"

    Project {
        string id PK
        string type
        string title
        string image
        boolean isHidden
        datetime createdAt
        datetime updatedAt
    }

    Blog {
        string id PK
        string projectId FK
        string[] paragraphs
        string[] images
        datetime createdAt
        datetime updatedAt
    }

    Project2 {
        string id PK
        string title
        string image
        boolean isHidden
        datetime createdAt
        datetime updatedAt
    }

    Blog2 {
        string id PK
        string projectId FK
        string[] paragraphs
        string[] images
        datetime createdAt
        datetime updatedAt
    }

    Job {
        string id PK
        string title
        string department
        string location
        string jobType
        string experience
        string salary
        string description
        string[] responsibilities
        string[] requirements
        string[] benefits
        boolean isOpen
        boolean isHidden
        datetime createdAt
        datetime updatedAt
    }

    JobApplication {
        string id PK
        string jobId FK
        string name
        string email
        string phone
        string experience
        string portfolioUrl
        string resumeUrl
        string message
        string status
        datetime createdAt
        datetime updatedAt
    }

    Team {
        string id PK
        string image
        string name
        string role
        string description
        boolean isHidden
        datetime createdAt
        datetime updatedAt
    }

    Publication {
        string id PK
        string title
        string description
        string link
        string image
        boolean isHidden
        datetime createdAt
        datetime updatedAt
    }

    News {
        string id PK
        string src
        string title
        string image
        boolean isHidden
        datetime createdAt
        datetime updatedAt
    }

    Showcase {
        string id PK
        string image
        boolean isHidden
        datetime createdAt
        datetime updatedAt
    }
```

---

## 3. Request Flow Diagram

```mermaid
flowchart LR
    User["Visitor / Applicant / Admin"] --> NextApp["Next.js App Router (Vercel)"]

    NextApp -->|"Page Visit (SSR / ISR)"| ServerRender["Server Component (SEO + Initial Data)"]
    ServerRender -->|"Prisma Query"| DB[("Neon PostgreSQL")]
    ServerRender -->|"HTML + Hydrated UI"| User

    NextApp -->|"1. Upload Resume File"| UploadResume["POST /api/careers/upload-resume"]
    UploadResume -->|"2. Stream Raw File"| Cloudinary["Cloudinary CDN"]
    Cloudinary -->|"3. Return Cloudinary secure_url"| UploadResume
    UploadResume -->|"4. resumeUrl"| NextApp

    NextApp -->|"5. Submit Form + resumeUrl"| ApplyAPI["POST /api/careers/apply"]
    ApplyAPI -->|"6. Save JobApplication.resumeUrl"| DB
    ApplyAPI -->|"7. Dual Emails with Resume Link / Attachment"| SMTP["Nodemailer Gmail SMTP"]

    NextApp -->|"Contact Form"| ContactAPI["POST /api/contact"]
    ContactAPI -->|"Send Inquiry & Reply"| SMTP

    NextApp -->|"Admin CMS Actions"| AdminAPI["/api/portfolio, /api/blog, /api/careers, /api/team, /api/upload"]
    AdminAPI -->|"Media Upload"| Cloudinary
    Cloudinary -->|"Return Image URL"| AdminAPI
    AdminAPI -->|"Save Image URL & Content"| DB
```
