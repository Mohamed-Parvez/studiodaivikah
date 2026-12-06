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

## 4. Key Request Flows (How Features Work End-to-End)

Rather than complex background queues, the application uses straightforward **HTTP Request -> Validate -> Store -> Notify** flows powered by Next.js API Route Handlers (`/api/*`).

### 4.1 Job Application & Email Flow (`/careers`)

**Step-by-Step Flow:**
1. **Resume Input (Upload or Link)**:
   - *File Upload*: Browser posts the `.pdf`, `.doc`, or `.docx` file to `POST /api/careers/upload-resume`, which streams it directly to Cloudinary and returns a secure `https://` URL.
   - *External Link*: Applicant pastes a Google Drive / portfolio link directly.
2. **Database Persistence**:
   - Browser submits the form to `POST /api/careers/apply`.
   - The server validates fields and saves a `JobApplication` record in PostgreSQL (`status: "PENDING"`).
3. **Dual Email Delivery (`Promise.allSettled`)**:
   - **Candidate Email**: Sends an immediate confirmation receipt.
   - **Admin Email**: Sends applicant details with the resume attached (if attaching fails for any reason, the server automatically retries without the attachment while keeping the clickable resume link).

```mermaid
flowchart LR
    User["Candidate Browser"] -->|"1. Upload Resume"| UploadAPI["/api/careers/upload-resume"]
    UploadAPI -->|"2. Return URL"| Cloudinary["Cloudinary CDN (raw)"]
    User -->|"3. Submit Form + URL"| ApplyAPI["/api/careers/apply"]
    ApplyAPI -->|"4. Save Record"| DB[("Neon PostgreSQL")]
    ApplyAPI -->|"5a. Receipt"| CandidateMail["Candidate Email"]
    ApplyAPI -->|"5b. Alert + Retry Fallback"| AdminMail["Admin Email"]
```

---

### 4.2 Direct Cloudinary Upload Flow (Serverless-Safe)

Because Vercel runs serverless functions on a read-only filesystem, **zero files are written to local disk**:

| Upload Type | Route / Trigger | Target Folder | Key Rules |
| :--- | :--- | :--- | :--- |
| **Candidate Resumes** | `POST /api/careers/upload-resume` | `resumes` | `.pdf`, `.doc`, `.docx`, max `10 MB`, `resource_type: "raw"` |
| **Admin Cropped Thumbnails** | `POST /api/upload` | `mpd` | Streamed buffer from `ImageCropperModal` |
| **Admin CMS Galleries** | Client Cloudinary Widget | `mpd`, `mpd/team`, `mpd/showcase`, `publications` | Direct browser-to-Cloudinary widget upload |

```mermaid
flowchart LR
    File["Select File (< 10 MB)"] --> Validate["Check Extension & Cloudinary Env Vars"]
    Validate -->|"Valid"| Stream["Stream Memory Buffer to Cloudinary"]
    Stream --> CDN["Return Secure HTTPS URL"]
    Validate -->|"Invalid / Missing Keys"| Error["Return HTTP 400 / 500 JSON"]
```

---

### 4.3 SEO & Google Sitelinks Strategy

To guide Google Search to show **only** the main firm pages (**About Us**, **Portfolio**, **Services**, **Contact Us**) under `studiodaivikah.com`, crawling and indexing are split cleanly into three tiers:

| Route Group | Routes | Search Rule | Reason |
| :--- | :--- | :--- | :--- |
| **Core Sitelinks** | `/`, `/about`, `/services`, `/portfolio`, `/contact` | Indexed + in `sitemap.xml` + `SiteNavigationElement` | Primary studio pages promoted as Google sitelinks (`/portfolio` uses SSR `revalidate: 60`) |
| **Detail Pages** | `/portfolio/[id]`, `/blog/[id]` | `NOINDEX_FOLLOW_ROBOTS` (`noindex, follow`) | Prevent individual posts/projects from appearing as sitelinks |
| **Private / System** | `/admin`, `/api/*` | Disallowed in `robots.ts` | Block search crawlers from admin dashboard and APIs |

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
