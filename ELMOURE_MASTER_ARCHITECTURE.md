# ELMOURE MASTER ARCHITECTURE & ENGINEERING BLUEPRINT
**Document Version:** 1.0.0  
**Effective Date:** 2026-11-15  
**Brand:** ELMOURE (Premium Leather Goods & Lifestyle)  
**Status:** Canonical Engineering Blueprint  

---

## 1. REPOSITORY AUDIT & CURRENT STATE ANALYSIS

A thorough, line-by-line inspection of the active codebase (`d:/Projects/Leather Belt websites/Elmoure Betls`) was performed prior to drafting this architecture document.

### 1.1 Inventory of Discovered Assets

| Area / File | Current Status | Description & Actual Capability |
| :--- | :--- | :--- |
| **Framework (`package.json`)** | `CURRENT` | Next.js 16.3.0 (Turbopack), React 19, TypeScript 5.7.3. |
| **Styling (`app/globals.css`)** | `CURRENT` | Tailwind CSS v4 (`@tailwindcss/postcss` 4.3.3), `tw-animate-css`, sharp luxury theme (`--radius: 0rem`), pure white background `#ffffff`, custom fonts. |
| **Fonts (`app/layout.tsx`)** | `CURRENT` | Google Fonts loaded via Next.js: `Inter` (sans) and `Cormorant_Garamond` (serif, weights 400, 500, 600, 700). |
| **Catalog Data (`lib/products.ts`)** | `CURRENT (Hard-coded)` | In-memory TypeScript array of 6 belt products with hardcoded prices, image URLs, sizes, and descriptions. No dynamic database. |
| **Cart System (`components/cart-context.tsx`)** | `CURRENT (Client-only)` | React context using `useReducer` persisted purely in `localStorage` (`elmoure-cart`). No server session, no reservation locks. |
| **Checkout (`components/checkout-view.tsx`)** | `MOCKUP` | Client-side form with mock submission clearing `localStorage` and displaying a "Thank You" screen. No payment gateway, no backend order record. |
| **Customer Accounts (`app/account/page.tsx`)** | `PLANNED` | Placeholder page stating *"Account access is coming soon."* |
| **Contact & FAQs (`app/contact/page.tsx`)** | `CURRENT (Mock Form)` | Static contact form with client state toggle. FAQs displayed via accordion. No database or email dispatch API. |
| **Brand Identity** | `CURRENT` | Fully customized to **ELMOURE** with custom centered-dot wordmark divider in `nav.tsx` and `footer.tsx`. |
| **Database & ORM** | `PLANNED (Missing)` | No PostgreSQL connection, no schema files, no migration harness. |
| **Payment Gateway** | `PLANNED (Missing)` | No payment SDK, no webhook listeners, no payment transaction ledger. |
| **Shipping & Courier** | `PLANNED (Missing)` | No courier API integration (Trax, PostEx, TCS, DHL, FedEx). |
| **Authentication** | `PLANNED (Missing)` | No JWT, session cookies, or user tables. |

---

## 2. EXECUTIVE ARCHITECTURE SUMMARY

ELMOURE is an artisanal, quiet-luxury leather goods house founded in Pakistan, engineered to scale from a domestic market leader to an internationally recognized luxury leather brand. 

To withstand 10 to 20 years of continuous growth without catastrophic rewrites, ELMOURE rejects both brittle monolithic spaghetticode and premature enterprise microservices. It adopts a **Modular Transactional Monolith** with strictly decoupled domain boundaries.

```mermaid
flowchart TD
    subgraph Clients["1. Client Tier"]
        Web["Next.js Web Client (Responsive / PWA)"]
        Mobile["Future Mobile Apps (iOS / Android)"]
    end

    subgraph Edge["2. Edge & Security Tier"]
        DNS["DNS (Cloudflare / Vercel Edge)"]
        WAF["WAF & Bot Mitigation"]
        CDN["Static & Image CDN"]
    end

    subgraph AppTier["3. Application Tier (Next.js Modular Monolith)"]
        Router["App Router (SSR / SSG / RSC)"]
        ActionAPI["Server Actions & REST Route Handlers"]
        DomainCore["Domain Engine (Products, Orders, Cart, Pricing)"]
    end

    subgraph Abstraction["4. Integration Abstraction Layer"]
        PayAdapt["Payment Adapter (Safepay, COD, Stripe)"]
        ShipAdapt["Shipping Adapter (Trax, PostEx, DHL)"]
        NotifyAdapt["Notification Adapter (Resend, WhatsApp OTP)"]
    end

    subgraph DataTier["5. Persistent Data Tier"]
        PG[("Primary PostgreSQL (Neon / Supabase)")]
        Redis[("Redis Cache & Rate Limiter (Upstash)")]
        S3[("Object Storage (Cloudflare R2 / AWS S3)")]
    end

    Clients --> DNS
    DNS --> WAF
    WAF --> CDN
    CDN --> Router
    Router --> ActionAPI
    ActionAPI --> DomainCore
    DomainCore --> Abstraction
    DomainCore --> PG
    DomainCore --> Redis
    Abstraction --> S3
```

### Core Design Decisions:
1. **What Remains Simple:** Next.js Server Components, PostgreSQL standard relations, unified repository, lightweight Redis cache.
2. **What Is Strictly Abstracted:** Payment providers, shipping couriers, transactional messaging, currency conversions.
3. **What Is NOT Over-Engineered on Day One:** No Kubernetes clusters, no Kafka event brokers, no separate microservices repositories.
4. **Permanent Core:** PostgreSQL schema, immutable financial transaction ledger, clean Domain-Driven service contracts.

---

## 3. CORE ARCHITECTURAL PRINCIPLES

1. **Vendor Agnosticism:** Never import a vendor SDK (e.g., Stripe, Safepay, Trax) directly into UI components or core order processing. Every vendor must implement an internal TypeScript interface (`IPaymentGateway`, `IShippingProvider`).
2. **Strict Financial Immutability:** Order items, tax rates, shipping costs, and exchange rates must be snapshotted at the moment of order placement. Historical records are never updated when product catalog prices change.
3. **Currency Integrity:** Money is never stored as floating-point numbers (`FLOAT`/`DOUBLE`). All monetary fields are stored as **exact integers in smallest currency units** (cents, paisas) or `NUMERIC(14, 4)`.
4. **Graceful Degradation:** If Redis fails, the database handles rate limits and session lookups. If third-party search is offline, PostgreSQL trigram full-text search takes over immediately.
5. **Idempotency by Default:** Every payment webhook, order creation request, and inventory reservation must be idempotent via unique idempotency keys.
6. **Zero Raw Cardholder Data:** ELMOURE will never store, transmit, or touch credit card numbers, CVVs, or bank PINs on its servers. Tokenized hosted fields and PCI-DSS Level 1 third-party handlers are strictly mandatory.

---

## 4. TECHNOLOGY STACK DECISION MATRIX

| Layer | Selected Tech | Current Status | Alternatives Considered | Justification & Longevity |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend Web** | Next.js 16+ (Turbopack) | `CURRENT` | Remix, Astro, SvelteKit | Industry standard for SSR/SSG e-commerce; optimal SEO and Core Web Vitals. 8+ year longevity. |
| **Language** | TypeScript 5.7+ | `CURRENT` | Plain JavaScript, Go | End-to-end type safety preventing runtime checkout and price bugs. 10+ year longevity. |
| **CSS Architecture** | Tailwind CSS v4 | `CURRENT` | CSS Modules, Vanilla Extract | Zero-runtime CSS extraction, fast compilation, design token consistency. |
| **Database** | PostgreSQL 16+ | `RECOMMENDED` | MySQL, MongoDB | Transaction ACID compliance, robust JSONB support, row-level security, PostGIS. 20+ year standard. |
| **ORM / Query Engine**| Drizzle ORM | `RECOMMENDED` | Prisma, TypeORM, Kysely | Zero overhead, native SQL alignment, lightweight edge compatibility, non-blocking migrations. |
| **Session & Cache** | Upstash Redis | `RECOMMENDED` | Memcached, DynamoDB | Serverless HTTP-based Redis, optimal for Vercel edge/serverless function lifecycles. |
| **Object Storage** | Cloudflare R2 | `RECOMMENDED` | AWS S3, Google Cloud Storage | S3-compatible API with zero egress fees, crucial for global high-resolution luxury media. |
| **Email Delivery** | Resend | `RECOMMENDED` | SendGrid, AWS SES | Superior developer experience, React-based templates via `@react-email`, high deliverability. |
| **Search Engine** | Postgres FTS $\rightarrow$ Meilisearch | `RECOMMENDED` | Algolia, Elasticsearch | Day 1: Postgres Full Text Search. Day 2: Dedicated Meilisearch cluster once catalog exceeds 1,000 SKUs. |

---

## 5. 10-YEAR TECHNOLOGY EVOLUTION STRATEGY

```mermaid
timeline
    title ELMOURE 10-Year Evolution Roadmap
    section Year 0 - 2 (Foundation)
      Clean Modular Monolith
      Next.js + Server Actions
      PostgreSQL (Single Primary)
      Pakistan Domestic Payments (Safepay / COD)
      Local Logistics (Trax / PostEx)
    section Year 2 - 5 (National & Regional Expansion)
      Offshore Entity Setup (UK / US)
      Stripe & Global Cards Integration
      Read Replicas for Database
      Meilisearch Engine Cluster
      Warehouse Multi-Location Stock
    section Year 5 - 10+ (Global Luxury House)
      Headless Core & Mobile Apps
      Cross-Border DDP Tax Engine
      Global Fulfillment Centers (EU / UAE / US)
      Micro-frontends / Regional Storefronts
```

### Framework & Engine Migration Rules:
* All database queries reside in `repositories/` or `services/`. If Next.js is ever replaced, the UI layer changes, but the domain business logic and database queries remain untouched.
* Domain events (`OrderPlaced`, `PaymentConfirmed`, `ShipmentBooked`) use an in-memory event emitter that can transition to an external queue (e.g., AWS SQS or BullMQ) without modifying domain services.

---

## 6. APPLICATION ARCHITECTURE & DIRECTORY STRUCTURE

The repository will transition into a clean, feature-driven structure:

```
elmoure/
├── app/                        # Next.js App Router (Pages, Layouts, Metadata)
│   ├── (storefront)/           # Public e-commerce routes
│   │   ├── page.tsx            # Homepage
│   │   ├── product/[slug]/     # Product detail page
│   │   ├── category/[slug]/    # Category page
│   │   ├── cart/               # Bag page
│   │   ├── checkout/           # Checkout flow
│   │   └── account/            # Customer portal
│   ├── (admin)/admin/          # Protected internal operations portal
│   └── api/                    # Public and webhook endpoints
│       ├── webhooks/payment/   # Provider payment callbacks
│       └── webhooks/shipping/  # Courier status callbacks
├── components/                 # Reusable UI presentation components
│   ├── ui/                     # Design tokens & primitive atoms
│   ├── navigation/             # Header, footer, breadcrumbs
│   └── product/                # Cards, zoom galleries, size selectors
├── domain/                     # Pure business logic & interfaces (zero external deps)
│   ├── orders/                 # Order rules, state machine, line item math
│   ├── payments/               # Payment contracts & verification rules
│   ├── shipping/               # Weight calculations, shipping zone rules
│   └── inventory/              # Reservation expiry, stock decrement math
├── services/                   # Application orchestration (Coordinates DB + External APIs)
│   ├── order.service.ts
│   ├── checkout.service.ts
│   └── inventory.service.ts
├── repositories/               # Database access layer (Drizzle ORM queries)
│   ├── order.repository.ts
│   ├── product.repository.ts
│   └── customer.repository.ts
├── integrations/               # External vendor implementations
│   ├── payments/
│   │   ├── safepay.adapter.ts  # Pakistan Cards / Accounts
│   │   ├── stripe.adapter.ts   # International Cards / Apple Pay
│   │   └── cod.adapter.ts      # Cash on Delivery verification
│   ├── shipping/
│   │   ├── trax.adapter.ts     # Domestic Pakistan Courier
│   │   └── dhl.adapter.ts      # International Courier
│   └── messaging/
│       ├── resend.adapter.ts   # Email templates
│       └── whatsapp.adapter.ts # OTP verification
├── database/                   # Schema definitions & migrations
│   ├── schema/                 # Drizzle schema files
│   └── migrations/             # SQL migration files
└── lib/                        # Cross-cutting utilities (formatting, security, env)
```

---

## 7. DOMAIN ENTITY RELATIONSHIPS & DATABASE ARCHITECTURE

### 7.1 Entity Relationship Diagram

```mermaid
erDiagram
    CUSTOMERS ||--o{ ADDRESSES : owns
    CUSTOMERS ||--o{ ORDERS : places
    ORDERS ||--|{ ORDER_ITEMS : contains
    ORDERS ||--o{ PAYMENTS : settles
    ORDERS ||--o{ SHIPMENTS : fulfills
    PRODUCTS ||--|{ PRODUCT_VARIANTS : has
    PRODUCT_VARIANTS ||--|{ INVENTORY_LEVELS : tracks
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : references
    CATEGORIES ||--o{ PRODUCTS : categorizes
    PAYMENTS ||--o{ PAYMENT_TRANSACTIONS : logs
```

### 7.2 Production PostgreSQL DDL Specification

```sql
-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. CUSTOM ENUMS
CREATE TYPE order_status AS ENUM (
    'draft', 'pending_payment', 'payment_confirmed', 
    'processing', 'shipped', 'delivered', 'cancelled', 'returned'
);

CREATE TYPE payment_status AS ENUM (
    'pending', 'authorized', 'captured', 'failed', 'refunded', 'partially_refunded'
);

CREATE TYPE payment_gateway AS ENUM (
    'cod', 'safepay', 'payfast', 'stripe', 'bank_transfer'
);

-- 3. CUSTOMERS
CREATE TABLE customers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(32),
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    is_guest BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. PRODUCTS & VARIANTS
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug VARCHAR(255) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    materials VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    base_price_pkr INTEGER NOT NULL, -- Stored in Paisas (e.g. 18500 = PKR 185.00)
    base_price_usd INTEGER NOT NULL, -- Stored in Cents (e.g. 18500 = USD 185.00)
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE product_variants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    sku VARCHAR(64) UNIQUE NOT NULL,
    size VARCHAR(32) NOT NULL,
    color VARCHAR(64) NOT NULL,
    weight_grams INTEGER NOT NULL DEFAULT 350,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. INVENTORY & RESERVATIONS
CREATE TABLE inventory_levels (
    variant_id UUID PRIMARY KEY REFERENCES product_variants(id) ON DELETE CASCADE,
    quantity_on_hand INTEGER NOT NULL DEFAULT 0,
    quantity_reserved INTEGER NOT NULL DEFAULT 0,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. ORDERS (IMMUTABLE SNAPSHOT)
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number VARCHAR(32) UNIQUE NOT NULL, -- ELM-2026-0001
    customer_id UUID NOT NULL REFERENCES customers(id),
    status order_status NOT NULL DEFAULT 'draft',
    currency CHAR(3) NOT NULL DEFAULT 'PKR',
    subtotal INTEGER NOT NULL,
    shipping_total INTEGER NOT NULL,
    discount_total INTEGER NOT NULL DEFAULT 0,
    grand_total INTEGER NOT NULL,
    
    -- Immutable Shipping Address Snapshot
    shipping_first_name VARCHAR(100) NOT NULL,
    shipping_last_name VARCHAR(100) NOT NULL,
    shipping_address_1 VARCHAR(255) NOT NULL,
    shipping_address_2 VARCHAR(255),
    shipping_city VARCHAR(100) NOT NULL,
    shipping_postal_code VARCHAR(20),
    shipping_country_code CHAR(2) NOT NULL,
    shipping_phone VARCHAR(32) NOT NULL,
    
    placed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. ORDER ITEMS
CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    variant_id UUID NOT NULL REFERENCES product_variants(id),
    product_name VARCHAR(255) NOT NULL,
    size VARCHAR(32) NOT NULL,
    unit_price INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    total_price INTEGER NOT NULL
);

-- 8. PAYMENTS & TRANSACTIONS
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID NOT NULL REFERENCES orders(id),
    gateway payment_gateway NOT NULL,
    status payment_status NOT NULL DEFAULT 'pending',
    amount INTEGER NOT NULL,
    currency CHAR(3) NOT NULL,
    external_transaction_id VARCHAR(255),
    idempotency_key VARCHAR(255) UNIQUE NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 9. AUDIT LOGS
CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    actor_id VARCHAR(100) NOT NULL,
    action VARCHAR(100) NOT NULL,
    entity_name VARCHAR(100) NOT NULL,
    entity_id VARCHAR(100) NOT NULL,
    before_state JSONB,
    after_state JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- INDEXES
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_orders_customer ON orders(customer_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_number ON orders(order_number);
CREATE INDEX idx_payments_order ON payments(order_id);
```

---

## 8. PAYMENT & CHECKOUT ARCHITECTURE

```mermaid
sequenceDiagram
    autonumber
    actor Customer
    participant Front as Next.js Storefront
    participant Server as Order Service
    participant DB as PostgreSQL
    participant Gateway as Payment Gateway (Safepay / Stripe)

    Customer->>Front: Click "Place Order"
    Front->>Server: POST /api/checkout (Cart, Shipping Info, Gateway)
    Server->>DB: Check & Reserve Inventory (quantity_reserved + N)
    Server->>DB: Create Order (Status: PENDING_PAYMENT)
    Server->>Gateway: Initialize Payment Intent (Idempotency Key)
    Gateway-->>Server: Return Checkout URL / Client Secret
    Server-->>Front: Redirect Customer / Open Modal
    Customer->>Gateway: Authorize Payment (3D Secure / Card / OTP)
    Gateway->>Server: Webhook: PAYMENT_SUCCEEDED (HMAC Signature)
    Server->>Server: Verify Signature & Idempotency
    Server->>DB: Update Payment: CAPTURED
    Server->>DB: Update Order: PAYMENT_CONFIRMED
    Server->>DB: Deduct Actual Inventory (quantity_on_hand - N, reserved - N)
    Server-->>Customer: Trigger Order Confirmation (Email + WhatsApp)
```

### Handling Pakistan Domestic & Global Payments:
* **Domestic (PKR):** Cash on Delivery (COD) with mandatory automated OTP verification, plus **Safepay / PayFast** for direct bank and card processing.
* **International (USD/EUR/GBP):** **Stripe** routed through a designated foreign subsidiary (UK LTD or US LLC) enabling Apple Pay and frictionless one-click card settlements.
* **Zero Double-Deduction:** Inventory is temporarily reserved with an expiry window (15 minutes). If payment fails or webhook does not arrive, a background worker releases the reservation.

---

## 9. SHIPPING & LOGISTICS ENGINE

### Provider Abstraction Contract:
```typescript
export interface ShippingProvider {
  calculateRate(destination: Address, weightGrams: number): Promise<Money>;
  createShipment(order: Order): Promise<ShipmentBookingResult>;
  cancelShipment(trackingNumber: string): Promise<boolean>;
  getTrackingStatus(trackingNumber: string): Promise<TrackingInfo>;
}
```

* **Domestic Logistics (Pakistan):** Adapters for **Trax, PostEx, and TCS**. Trax/PostEx webhooks trigger automatic status updates from `SHIPPED` to `DELIVERED`, which automates COD cash reconciliation.
* **Global Logistics:** Adapters for **DHL Express and FedEx International**. Automatically generates commercial invoices with leather HS Code `4203.30` and customs declarations.

---

## 10. MULTI-CURRENCY & INTERNATIONALIZATION (i18n)

1. **Base Currency Principle:** Catalog base prices are pinned in **PKR** for domestic orders and fixed **USD** for international orders to avoid currency volatility distorting luxury margins.
2. **Display Currency vs Payment Currency:**
   * Domestic: Display PKR, Settle PKR.
   * Middle East: Display AED/SAR, Settle in USD or native currency via Stripe.
   * Europe: Display EUR, Settle in EUR.
3. **No Dynamic Historical Recalculation:** Historical completed orders never recalculate amounts using contemporary exchange rates.

---

## 11. SECURITY, COMPLIANCE & PRIVACY

1. **OWASP Top 10 Mitigation:**
   * SQL injection prevented via parameterization through Drizzle ORM.
   * XSS prevented by React's native string escaping and strict Content Security Policy (CSP).
   * CSRF protection built into Next.js Server Actions with origin and header verification.
2. **PCI-DSS Scope Minimization:** Elmoure operates strictly under **PCI-DSS SAQ A** by delegating all card fields to tokenized iframes provided by Stripe and Safepay.
3. **Admin Security:** Mandatory Multi-Factor Authentication (TOTP) and IP whitelisting for all administrative access.

---

## 12. PERFORMANCE & OBSERVABILITY

1. **Core Web Vitals Thresholds:**
   * **LCP (Largest Contentful Paint):** $\le 1.8\text{ seconds}$ on mobile.
   * **CLS (Cumulative Layout Shift):** $\le 0.05$.
   * **INP (Interaction to Next Paint):** $\le 100\text{ milliseconds}$.
2. **Observability Stack:**
   * Error tracking: **Sentry**.
   * Core telemetry: OpenTelemetry standard with correlation IDs tracking user journey: `view_product` $\rightarrow$ `reserve_stock` $\rightarrow$ `capture_payment` $\rightarrow$ `dispatch_order`.

---

## 13. IMPLEMENTATION ROADMAP & IMMEDIATE NEXT STEPS

### Phase 1: Foundational Database & Product Engine (Weeks 1–2)
- [ ] Connect PostgreSQL (Supabase / Neon).
- [ ] Implement Drizzle ORM schema defined in Section 7.
- [ ] Migrate static `lib/products.ts` catalog into relational database tables.
- [ ] Implement authenticated Admin interface for product creation and stock adjustment.

### Phase 2: Transactional Core & Domestic Checkout (Weeks 3–4)
- [ ] Build server-side Cart & Order state machines.
- [ ] Implement Safepay & COD payment adapters.
- [ ] Implement Trax / PostEx shipping booking integration.
- [ ] Connect Resend for transactional customer emails.

### Phase 3: Internationalization & Global Expansion (Weeks 5–6)
- [ ] Multi-currency detection via Vercel Edge Headers (`x-vercel-ip-country`).
- [ ] Stripe international payment adapter activation.
- [ ] DHL Express international label automation.

---

## 14. ARCHITECTURE DECISION RECORDS (ADR) SUMMARY

* **ADR-001 (Monolith vs Microservices):** Adopt a modular Next.js monolith. Microservices add premature deployment complexity without current business necessity.
* **ADR-002 (Database Selection):** PostgreSQL 16+ chosen for ACID reliability, foreign key constraints, and JSON audit logging.
* **ADR-003 (Payment Abstraction):** Strict interface isolation between storefront logic and gateways (Safepay, Stripe, COD).

---
*End of Blueprint. Maintained by Elmoure Core Engineering Team.*
