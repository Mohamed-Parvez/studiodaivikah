# Studio Daivikah — System Design Document

**Target Platform**: Next.js 16 (App Router) / PostgreSQL (Neon) / Vercel Serverless  
**Domain**: Architecture & Interior Design Digital Platform and Content Management System  
**Version**: 2.2.0  

---

## 1. Executive Summary & System Goals

Studio Daivikah is a full-stack digital web platform and content management system (CMS) tailored for an architectural and interior design firm based in Chennai, India. The platform serves two primary user personas:

1. **Public Visitors & Prospective Clients**:
   - Experience high-fidelity architectural visual showcases, residential/commercial portfolios, editorial design articles (blogs), press publications, and team bios.
   - Explore career vacancies and submit job applications with dual resume mechanisms (PDF/DOC file uploads or external portfolio/drive links).
   - Initiate architectural consultations and service inquiries.
2. **Firm Administrators**:
   - Manage real-time site content (Portfolio Projects, Blog Articles, Team Members, Publications, Featured News, Showcase Gallery, Job Openings) through a dedicated administrative dashboard (`/admin`).
   - Review incoming job applications and download candidate resumes.

### Key Architectural Non-Functional Requirements
- **High Performance & LCP Optimization**: Server-Side Rendering / ISR (`revalidate = 60` on Portfolio) paired with WebP/AVIF asset optimization, blur placeholders, and `next/font` (`Jost`).
- **Modular Maintainability**: Centralized domain types (`types/`), shared brand/SEO/domain constants (`constants/`), and reusable SEO/Cloudinary helpers (`lib/seo.ts`, `lib/cloudinaryWidget.ts`).
- **Search Engine Optimization (SEO) & Sitelinks**: Focused 5-route XML sitemap (`/sitemap.xml`), JSON-LD Schema.org `@graph` (`WebSite`, `ArchitecturalStudio`, `SiteNavigationElement`, `BreadcrumbList`), Google Search Console verification, and explicit `NOINDEX_FOLLOW_ROBOTS` exclusion on detail subroutes (`/portfolio/[id]`, `/blog/[id]`).
- **Cloud-Native Media & Document Storage**: All media assets and candidate resumes (`.pdf`, `.doc`, `.docx`) upload directly to **Cloudinary** via in-memory streaming with zero local disk writes (`EROFS`-safe on serverless platforms).
- **Guaranteed Notification Delivery**: Dual asynchronous email notification pipeline for job applications with attachment existence checks and fallback retry logic.

---

## 2. High-Level System Architecture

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

### Component & Module Breakdown

| Layer / Directory | Technology / Responsibility |
| :--- | :--- |
| **Frontend Runtime** | React 19, Next.js 16.3.0, Tailwind CSS 4, Jost Google Font |
| **Shared Types (`types/`)** | `content.ts`, `careers.ts`, `site.ts`, `cloudinary.ts`, `index.ts` |
| **Shared Constants (`constants/`)** | `site.ts` (`SITE_CONFIG`, `NAV_ITEMS`, `SOCIAL_LINKS`), `portfolio.ts`, `careers.ts`, `services.ts`, `about.ts`, `cloudinary.ts` |
| **Shared Utilities (`lib/`)** | `Client.ts` (Prisma), `seo.ts` (`BreadcrumbList`, `STUDIO_PUBLISHER_JSON_LD`, `NOINDEX_FOLLOW_ROBOTS`), `cloudinaryWidget.ts`, `cloudinary.ts`, `staticImages.ts` |
| **API & Routing (`app/api/`)** | Next.js Route Handlers for CMS CRUD, resume uploads, contact forms, and career applications |
| **Database ORM** | Prisma Client 6.11.1 (`prisma/schema.prisma`) |
| **Database Engine** | Neon Serverless PostgreSQL (`aws.neon.tech:5432`) |
| **File Storage** | Cloudinary (`res.cloudinary.com`) for images and `raw` documents (resumes) |
| **Notification Engine** | Nodemailer 7.0.6 (`apply/route.ts`, `contact/route.ts`) |
| **Analytics & SEO** | Vercel Analytics, Next.js Metadata API, Schema.org JSON-LD, `sitemap.ts`, `robots.ts` |

---

## 3. Database Architecture & Data Models

The persistence layer uses PostgreSQL managed by Prisma ORM.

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

### Entity Role Specifications
1. **`Project` & `Blog`**: Portfolio architectural projects (`/portfolio`). Includes a `type` classification (`architecture`, `interior design`, `visualization`, `project management`, `sustainability`, `ongoing`, `completed`) and an optional `Blog` child record with paragraphs and image arrays.
2. **`Project2` & `Blog2`**: Editorial design articles and studio updates (`/blog`).
3. **`Job` & `JobApplication`**: Dynamic recruitment engine (`/careers`) with structured arrays (`responsibilities`, `requirements`, `benefits`) and applicant submissions storing portfolio/resume links and status tracking (`PENDING`, `REVIEWED`, `SHORTLISTED`, `REJECTED`).
4. **`Team`, `Publication`, `News`, `Showcase`**: Standalone CMS models powering team bios (`/services`), published press works (`/publications`), media coverage (`/featured`), and showcase gallery (`/about`).

---

## 4. Subsystem Pipelines & Workflows

### 4.1 Career Application & Dual Email Notification Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Candidate (Web Browser)
    participant Client as Frontend (/careers)
    participant UploadAPI as /api/careers/upload-resume
    participant ApplyAPI as /api/careers/apply
    participant DB as Neon PostgreSQL (Prisma)
    participant SMTP as Nodemailer SMTP

    alt Resume as Direct File
        Candidate->>Client: Selects PDF/DOCX resume file
        Client->>UploadAPI: POST multipart/form-data
        UploadAPI->>UploadAPI: Stream file buffer directly to Cloudinary (raw)
        UploadAPI-->>Client: Returns { fileUrl: string }
    else Resume as External Link
        Candidate->>Client: Enters Google Drive / Portfolio link
    end

    Candidate->>Client: Clicks "Submit Application"
    Client->>ApplyAPI: POST application payload
    ApplyAPI->>DB: prisma.jobApplication.create(...)
    
    par Candidate Confirmation
        ApplyAPI->>SMTP: Send acknowledgment email (Candidate)
        SMTP-->>Candidate: Receives "Application Received" email
    and Admin Notification (With Fallback Resilience)
        ApplyAPI->>ApplyAPI: Prepare attachment from Cloudinary URL (or legacy buffer/file)
        alt Direct Attachment Succeeded
            ApplyAPI->>SMTP: Send Notification + Resume Attachment (High Priority)
        else Attachment Unavailable / Stream Failed
            ApplyAPI->>SMTP: Retry Notification without attachment (Clickable Resume Link)
        end
        SMTP-->>ApplyAPI: Admin Email Delivered
    end

    ApplyAPI-->>Client: Returns HTTP 201 Success
    Client-->>Candidate: Displays Confirmation UI
```

---

### 4.2 Cloud-Native Cloudinary Storage Architecture

In serverless environments (Vercel / AWS Lambda), the local disk is strictly read-only (`EROFS`). All image and resume uploads stream directly from memory buffers into Cloudinary without touching local disk or Vercel Blob:

```mermaid
flowchart TD
    Start["Incoming File Upload Request"] --> Validate["Validate File Size (<10MB) & Extension"]
    Validate --> CheckCreds{"Cloudinary Env Vars Set?\n(CLOUDINARY_CLOUD_NAME / KEY / SECRET)"}
    CheckCreds -- No --> ConfigError["Return HTTP 500 Configuration Error"]
    CheckCreds -- Yes --> StreamUpload["Stream In-Memory Buffer to Cloudinary"]
    StreamUpload --> UploadSuccess{"Upload OK?"}
    UploadSuccess -- Yes --> ReturnCDN["Return Secure HTTPS Cloudinary URL"]
    UploadSuccess -- No --> UploadError["Log Error & Return HTTP 500"]
```

---

### 4.3 SEO & Google Sitelinks Architecture

The site aligns Schema.org metadata, XML sitemaps, and SSR content to promote the primary pages (**About**, **Services**, **Portfolio**, **Contact**) in Google Search:

```mermaid
flowchart LR
    subgraph MetadataGraph["JSON-LD Schema.org (@graph in layout.tsx)"]
        WebSite["WebSite Entity\n(@id: #website)"]
        Studio["ArchitecturalStudio\n(@id: #organization)"]
        SiteNav["SiteNavigationElement (ItemList)\n1. About (/about)\n2. Services (/services)\n3. Portfolio (/portfolio)\n4. Contact (/contact)"]
    end

    subgraph Subpages["Subpage Breadcrumbs & SSR"]
        BC_About["BreadcrumbList: Home > About Us"]
        BC_Services["BreadcrumbList: Home > Services"]
        BC_Portfolio["BreadcrumbList + SSR Projects (revalidate: 60)"]
        BC_Contact["BreadcrumbList: Home > Contact"]
    end

    subgraph DetailExclusion["Detail Route Index Exclusion (NOINDEX_FOLLOW_ROBOTS)"]
        NoIndexPortfolio["/portfolio/[id] -> robots: noindex, follow"]
        NoIndexBlog["/blog/[id] -> robots: noindex, follow"]
    end

    subgraph Sitemaps["Sitemap & Robots Rules"]
        Sitemap["sitemap.ts -> /sitemap.xml\n(5 focused routes: /, /about, /services, /portfolio, /contact)"]
        Robots["robots.ts -> /robots.txt\nAllow: /\nDisallow: /admin, /api/"]
    end

    Googlebot["Googlebot Crawler"] --> Robots
    Googlebot --> Sitemap
    Googlebot --> MetadataGraph
    Googlebot --> Subpages
    Googlebot --> DetailExclusion
    Googlebot ==> SitelinksCluster["Google SERP Result:\nArchitecture and Interior Design firm | Studio Daivikah | Chennai\n[About Us]  [Portfolio]  [Services]  [Contact Us]"]
```

---

## 5. API Interface Catalog

All route handlers are implemented under `app/api/`:

### Public Content APIs
- `GET /api/portfolio`: Lists non-hidden architectural projects (with optional `?includeBlog=true`).
- `GET /api/portfolio/[id]` & `/api/portfolio/[id]/blog`: Returns project details and narrative content.
- `GET /api/blog`: Lists non-hidden blog articles (`Project2`).
- `GET /api/blog/[id]` & `/api/blog/[id]/blog`: Returns blog article details (`Blog2`).
- `GET /api/team`: Fetches active team member profiles.
- `GET /api/publications`: Fetches press releases and external publication links.
- `GET /api/news`: Fetches featured media/news announcements.
- `GET /api/showcase`: Fetches showcase carousel images.

### Careers & Recruitment APIs
- `GET /api/careers`: Lists open, non-hidden job postings.
- `POST /api/careers/upload-resume`: Streams PDF/DOC resume uploads directly to Cloudinary (`resource_type: "raw"`).
- `POST /api/careers/apply`: Persists `JobApplication` and sends dual emails (candidate confirmation + high-priority admin notification).
- `GET /api/careers/applications`: Lists candidate applications for administrative review.

### Administrative & CMS APIs
- `POST /api/admin/login`: Validates admin credentials for `/admin` access.
- `POST /api/upload`: Server-side cropped image upload handler streaming directly to Cloudinary (`folder: "mpd"`).
- `POST / PUT / DELETE /api/[entity]/[id]`: Mutation routes for managing Portfolio, Blog, Careers, News, Publications, Showcase, and Team records.

---

## 6. Security, Resilience & Performance

1. **Admin & Detail Route Search Isolation**: `/admin` and `/api/` are disallowed in `robots.ts` and excluded from `sitemap.xml`. Individual project and article detail routes (`/portfolio/[id]`, `/blog/[id]`) emit `NOINDEX_FOLLOW_ROBOTS` via `lib/seo.ts` so only core sitelink pages appear under brand search.
2. **Input Validation**: Forms validate payloads client-side and server-side (`zod` schemas on Contact; structured validation on Career Applications).
3. **Email Attachment Resilience**: Career application notifications attach Cloudinary resume URLs directly and validate local/legacy `data:` buffers cleanly, automatically retrying without attachments if attachment streaming fails.
4. **Image & Build Optimization**: Configured `next.config.ts` with AVIF/WebP negotiation, 30-day cache TTL (`2592000s`), `agentRules: false`, and Cloudinary/Unsplash remote patterns.

---

## 7. Infrastructure & Deployment Topology

```mermaid
flowchart TD
    subgraph Development["Local Development Environment"]
        DevServer["Next.js Turbopack Dev Server\n(localhost:3000)"]
        LocalGit["Git Working Tree (branch: main)"]
    end

    subgraph SourceControl["Version Control & CI/CD"]
        GitHub["GitHub Repository\n(Mohamed-Parvez/studiodaivikah)"]
    end

    subgraph ProductionCloud["Production Cloud Environment"]
        VercelBuild["Vercel Build Pipeline\n(prisma generate -> next build --webpack)"]
        VercelFunctions["Vercel Serverless Functions\n(Edge & Node.js Lambda)"]
        VercelCDN["Vercel Global Edge Network"]
        NeonPostgres[("Neon Serverless PostgreSQL\n(AWS us-east-1)")]
        CloudinaryCloud["Cloudinary Media Cloud"]
        GoogleSMTP["Google SMTP Server"]
    end

    LocalGit -->|git push origin main| GitHub
    GitHub -->|Webhook Trigger| VercelBuild
    VercelBuild --> VercelFunctions
    VercelBuild --> VercelCDN
    VercelFunctions <--> NeonPostgres
    VercelFunctions <--> CloudinaryCloud
    VercelFunctions --> GoogleSMTP
```

### Environment Variable Matrix
| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `DATABASE_URL` | Server | Connection string to Neon PostgreSQL pooler. |
| `EMAIL` | Server | Administrative sender and recipient Gmail/Workspace address. |
| `APP_PASS` | Server | Google App Password for Nodemailer SMTP authentication. |
| `ADMIN_EMAIL` | Server | Optional override recipient address for job application alerts. |
| `CLOUDINARY_CLOUD_NAME` | Server | Cloudinary cloud identifier for `lib/cloudinary.ts` and API uploads. |
| `CLOUDINARY_API_KEY` | Server | Cloudinary API key for server-side image and resume uploads. |
| `CLOUDINARY_API_SECRET` | Server | Cloudinary API secret for signed stream uploads. |
