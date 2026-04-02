# MeetFlow

#### ────────────────────────────

#### Software Requirements Specification

#### v 1.

#### AI-Powered Meeting Intelligence Platform

#### Prepared by: Muhammad Samiullah

#### Date: 01 February 2026

#### Version: 1.

#### Status: Draft

#### Classification: Internal


## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) defines the functional and non-functional requirements for
MeetFlow, an AI-powered meeting intelligence platform. MeetFlow automatically converts meetings into
structured, actionable outcomes — eliminating manual note-taking, inconsistent follow-ups, and broken
accountability. This document is the single source of truth for product development, ensuring every capability

#### described in the product vision is traceable to a verifiable requirement.

### 1.2 Scope

MeetFlow targets remote, hybrid, and execution-driven teams — with a particular focus on startups, small
teams, and organisations in underserved or emerging markets that need affordable, AI-first meeting
automation. The platform delivers end-to-end automation from secure audio capture through AI-driven analysis

#### to automated follow-up execution. The scope encompasses:

- Secure, host-initiated audio recording of meetings.
- AI-powered context understanding, extraction of decisions and action items, and structured

#### summarisation.

- Automatic ownership assignment and accountability enforcement for extracted action items.
- Automated follow-up emails and calendar updates dispatched after every meeting.
- A tiered SaaS business model (per-seat, team, enterprise) with usage-based pricing options.
- Pilot and onboarding workflows to support community-driven early adoption and enterprise expansion.

### 1.3 Definitions and Acronyms

#### Term Definition

#### Context-Aware AI AI that understands conversation semantics, meeting history, and participant roles — going

```
beyond keyword matching to infer intent, flag ambiguity, and generate contextual
```
#### suggestions.

Structured Summary (^) A formal post-meeting output containing organised minutes, extracted decisions, assigned

#### action items, and recommended next steps.

Action Item (^) A discrete task identified from meeting conversation, assigned to a specific owner with a due

#### date and tracking status.

Ownership Enforcement (^) The system's mechanism for tracking action-item completion, sending overdue reminders,

#### and escalating unresolved tasks.

Automated Follow-Up (^) System-generated emails and calendar events dispatched to all participants after a meeting,

#### containing the summary, action items, and next-meeting details.

Pilot Programme (^) A time-limited, feature-complete trial offered to select organisations to validate product-

#### market fit before general availability.

Per-Seat SaaS (^) A recurring subscription model in which each active user in an organisation constitutes one

#### billable seat.

Usage-Based Pricing (^) A billing model in which charges scale with the volume of meetings processed or minutes

#### recorded.


### 1.4 References

- Product Pitch — AI-Powered Meeting Intelligence Platform (presentation deck, January 2026).
- Google Cloud Speech-to-Text API — baseline for transcription benchmarking.
- ISO/IEC/IEEE 29148 — requirements specification structure and best practices.
- GDPR (EU) 2016/679 and CCPA (California) — data-privacy regulatory frameworks.

### 1.5 Document Overview

Section 2 provides an overall product description, stakeholder context, and operating environment. Section 3
details all functional and non-functional requirements. Section 4 contains supporting information including

#### prioritisation guidance and use-case outlines.


## 2. Overall Description

### 2.1 Product Perspective

MeetFlow addresses a widespread organisational pain point: meetings produce discussion but rarely produce
documented, owned outcomes. Decisions are forgotten, follow-ups are inconsistent, and accountability erodes.
Existing tools offer only fragments of a solution — basic transcription lacks context, note-taking apps are

#### manual and unreliable, and task trackers are disconnected from the meeting itself.

MeetFlow is positioned as a comprehensive platform, not a single feature. It integrates secure recording,
context-aware AI analysis, automatic ownership assignment, and end-to-end follow-up automation into one
unified product. The platform differentiates through context-aware AI that understands conversation nuances
beyond keywords, and through a closed-loop execution model that converts every meeting into clear next

#### steps.

### 2.2 Product Functions

#### The high-level functions of MeetFlow are:

- Secure host-side audio capture of meetings.
- AI context understanding — analysing conversation nuances, intent, and semantics.
- Extraction of decisions and action items with automatic owner assignment.
- Generation of structured, formal meeting summaries and minutes.
- Automated dispatch of follow-up emails and calendar updates to all participants.
- Ownership tracking, overdue alerts, and escalation for assigned action items.
- Tiered subscription and usage-based billing management.
- Pilot-programme and onboarding workflows for early-stage adoption.

### 2.3 User Classes and Characteristics

#### User Class Description

#### Host / Organiser Initiates and controls meetings. Reviews AI output, approves action-item assignments, and

```
manages follow-ups. Typically a team lead, manager, or sales professional. Expected to be a
```
#### frequent, daily user.

#### Participant Joins meetings hosted by others. Receives automated summaries and follow-up emails. Views

```
assigned action items and their status. Varied technical skill levels; the system must require
```
#### minimal setup.

#### Admin / IT Manager Manages organisational accounts, billing tiers, privacy settings, and integrations. Enterprise-

#### focused role; interacts with admin dashboards and configuration panels.

### 2.4 Operating Environment

- Web application — latest versions of Chrome, Edge, Firefox, and Safari.
- Mobile-responsive design for iOS and Android browsers; native apps considered for future phases.
- Cloud-hosted backend (AWS or GCP) with WebRTC for real-time audio streaming.
- Integrations with Google Calendar and Microsoft Outlook for automated scheduling.
- Email service integration (SMTP / transactional API) for automated follow-up dispatch.
- Third-party AI APIs for transcription, context analysis, and natural-language generation.


### 2.5 Design and Implementation Constraints

- Recording must be host-initiated and limited to audio capture to respect participant privacy and align

#### with the product's secure-recording promise.

- AI analysis must operate on audio transcription output; no real-time video analysis is in scope for v1.0.
- All data must be processed in compliance with GDPR and CCPA; explicit user consent is required

#### before any recording or AI processing begins.

- The system must support a minimum of 50 concurrent participants per meeting at launch, scaling to

#### 100.

- Automated follow-up emails must be dispatched within 10 minutes of meeting end.
- Billing and subscription logic must support all three pricing models (per-seat, tiered, usage-based) from

#### day one.

### 2.6 Assumptions and Dependencies

- Hosts grant explicit consent on behalf of participants before recording begins; a visible recording

#### indicator is displayed at all times.

- Participants have a stable internet connection sufficient for real-time audio streaming.
- Third-party AI APIs (transcription, NLG) are available and meet latency SLAs defined in Section 3.2.
- An SMTP or transactional-email provider is configured and operational for follow-up dispatch.
- Calendar API access (Google / Outlook) is authorised by the organisation's IT policies.


## 3. Specific Requirements

### 3.1 External Interface Requirements

#### 3.1.1 User Interfaces

- Main meeting view with real-time audio status, participant list, and host controls.
- Post-meeting summary page displaying structured minutes, decisions, action items, and owner

#### assignments.

- Action-item dashboard showing all assigned tasks, due dates, completion status, and overdue alerts.
- Admin panel for account management, billing tier selection, and organisational settings.
- Onboarding / pilot-setup wizard for new organisations entering a trial programme.

#### 3.1.2 Hardware Interfaces

- Microphone — accessed via standard browser permissions for audio capture.
- Speakers — for playback of meeting audio during live sessions.

#### 3.1.3 Software Interfaces

- Google Calendar API and Microsoft Outlook API — for automated calendar-event creation after

#### meetings.

- SMTP / transactional email API (e.g., SendGrid, AWS SES) — for dispatching follow-up emails.
- Third-party AI APIs — for speech-to-text transcription and context-aware natural-language analysis.
- Payment gateway API — for subscription billing and usage-based invoicing.

#### 3.1.4 Communications Interfaces

- WebRTC — for real-time peer-to-peer audio streaming during meetings.
- HTTPS — for all signalling, API calls, and data transfer.
- WebSocket — for real-time status updates (recording indicator, participant join/leave).

### 3.2 Functional Requirements

#### 3.2.1 Secure Meeting Recording

#### These requirements govern the capture of meeting audio — the product's foundational data-collection step.

```
FR-1.1 The system shall allow only the meeting host to initiate and stop audio recording. A visible,
persistent recording indicator shall be displayed to all participants for the entire duration of the recording
```
#### session.

```
FR-1.2 Recording shall capture audio only. Video capture is explicitly out of scope for this version of the
```
#### product.

```
FR-1.3 Before recording begins, the system shall display a consent notice to all participants. Recording
shall not start until the host confirms and participants have been notified. Any participant may leave the
```
#### meeting without penalty if they decline consent.

```
FR-1.4 Recorded audio shall be securely stored in cloud storage (encrypted at rest and in transit) and shall
be automatically deleted after AI processing is complete, unless the host explicitly opts to retain the
```

#### recording.

```
FR-1.5 The host shall be able to download or share the raw recording prior to its automatic deletion, if
```
#### retention was not enabled.

#### 3.2.2 AI Context Understanding

MeetFlow's core differentiator is context-aware AI that analyses conversation nuances beyond keyword

#### matching. These requirements define that capability.

```
FR-2.1 The system shall perform real-time speech-to-text transcription of the meeting audio using an AI
```
#### transcription service, producing a timestamped transcript throughout the meeting.

```
FR-2.2 The AI shall analyse the full transcript to understand conversational context, including speaker
```
#### intent, topic shifts, implicit agreements, and points of ambiguity or contradiction.

```
FR-2.3 The system shall identify and flag sentences or exchanges that are ambiguous, contradictory, or
```
#### likely to cause misunderstanding, and surface these in the post-meeting summary.

```
FR-2.4 Context analysis shall take into account the meeting's history — if prior meetings in the same project
```
#### or account exist, relevant context (e.g., previously unresolved items) shall be incorporated into the analysis.


#### 3.2.3 Extraction of Decisions and Action Items

The AI extracts structured outputs from the contextual analysis, forming the core of the platform's value

#### delivery.

```
FR-3.1 The system shall automatically identify all decisions made during the meeting and extract them as
```
#### discrete, labelled items in the structured summary.

```
FR-3.2 The system shall automatically identify all action items discussed or agreed upon during the
meeting. Each action item shall include: a clear description of the task, the name of the person assigned
```
#### (owner), and a suggested due date if one was mentioned or can be inferred.

```
FR-3.3 If an action item lacks an explicit owner or due date, the system shall flag it for host review and
```
#### assignment before the summary is finalised.

```
FR-3.4 The host shall be able to edit, reassign, add, or remove any decision or action item in the summary
```
#### before it is dispatched via automated follow-up.

#### 3.2.4 Structured Meeting Summaries

Every meeting processed by MeetFlow produces a formal, structured summary — the primary artefact of the

#### platform.

```
FR-4.1 Upon completion of AI processing (within 5 minutes of meeting end), the system shall generate a
structured summary containing: formal meeting minutes, a list of all decisions, a list of all action items with
```
#### owners and due dates, identified ambiguities or confusion points, and recommended next steps.

```
FR-4.2 The summary shall be accessible to the host immediately upon generation. Participants shall
```
#### receive the summary via automated follow-up email (see FR-6.x).

```
FR-4.3 The host shall be able to edit, approve, or reject the AI-generated summary before it is shared with
```
#### participants.

```
FR-4.4 All summaries shall be stored persistently and be searchable by the host and admin within the
```
#### platform.

#### 3.2.5 Ownership Assignment and Accountability Enforcement

The pitch positions ownership and accountability as a core differentiator. These requirements define the full

#### enforcement loop — from assignment through tracking to escalation.

```
FR-5.1 Each action item extracted or manually added shall be assigned to exactly one owner. The system
shall automatically suggest the owner based on conversational context (e.g., the person who volunteered or
```
#### was asked). The host may override any assignment.


FR-5.2 All assigned action items shall appear in a centralised action-item dashboard accessible to both the
host and the assigned owner. The dashboard shall display task description, owner, due date, and current

#### status (Pending / In Progress / Completed / Overdue).

FR-5.3 The system shall send an automated reminder to the owner 24 hours before an action item's due
date. If the item remains incomplete 24 hours after the due date, the system shall send an overdue alert to

#### both the owner and the host.

FR-5.4 Owners shall be able to update the status of their action items directly within the platform or via a

#### link in the reminder email.

FR-5.5 The host shall receive a weekly digest summarising the completion status of all outstanding action

#### items across their meetings.


#### 3.2.6 Automated Follow-Up Emails and Calendar Updates

End-to-end automation closes the loop between meeting and execution. Automated follow-ups are a headline

#### feature of the platform.

```
FR-6.1 Within 10 minutes of a meeting ending, the system shall automatically send a follow-up email to
every participant. The email shall contain: the structured meeting summary, the list of decisions, the list of
```
#### action items with assigned owners and due dates, and a link to the action-item dashboard.

```
FR-6.2 If a next meeting was discussed or scheduled during the conversation, the system shall
automatically create a calendar event and send calendar invitations to all relevant participants. The calendar
```
#### event shall include the summary of the current meeting as context.

```
FR-6.3 The host shall be able to configure follow-up preferences per meeting: enable/disable email
```
#### dispatch, choose which participants receive the summary, and set a custom email template.

```
FR-6.4 Follow-up emails shall be dispatched via an integrated transactional email provider. Delivery status
```
#### (sent / delivered / failed) shall be tracked and visible to the host.

#### 3.2.7 Subscription and Billing Management

MeetFlow operates on a recurring SaaS model with three pricing tiers and a usage-based option. These

#### requirements ensure the platform can support the business model from launch.

```
FR-7.1 The system shall support three subscription tiers: (a) Per-Seat — a recurring monthly or annual
subscription charged per active user; (b) Tiered Plans — fixed-price packages for teams and enterprises
with defined feature sets and participant limits; (c) Usage-Based — charges calculated on the volume of
```
#### meetings processed or minutes of audio recorded per billing cycle.

```
FR-7.2 Administrators shall be able to select, upgrade, or downgrade the organisation's plan from the
admin panel. Changes to billing shall take effect at the end of the current billing cycle unless an immediate
```
#### upgrade is explicitly requested.

```
FR-7.3 The system shall generate and deliver monthly invoices to the organisation's designated billing
contact. Invoices shall detail the plan type, number of active seats or meetings processed, and total
```
#### charges.

```
FR-7.4 Payment shall be processed securely via an integrated payment gateway. Failed payments shall
trigger an automated notification to the admin within 24 hours, with a grace period of 7 days before service
```
#### suspension.

#### 3.2.8 Pilot Programme and Onboarding

To support the go-to-market strategy of starting small with pilots and community-driven adoption, the platform

#### includes dedicated pilot and onboarding capabilities.


FR-8.1 The system shall support a Pilot Programme mode in which a selected organisation is granted full
access to all platform features for a defined trial period (default: 30 days). No payment is required during the

#### pilot.

FR-8.2 Pilot organisations shall be onboarded via a guided setup wizard that covers: account creation,
calendar integration, recording a test meeting, reviewing an AI-generated summary, and completing a

#### sample action item.

FR-8.3 At the end of a pilot period, the system shall prompt the organisation with a conversion offer. If the
organisation does not convert, all data shall be retained for 30 additional days before permanent deletion, in

#### accordance with privacy regulations.

FR-8.4 Pilot usage metrics (number of meetings, action items completed, follow-ups dispatched) shall be
tracked and visible to both the organisation's admin and MeetFlow's internal sales team for conversion

#### analysis.


### 3.3 Non-Functional Requirements

#### 3.3.1 Performance

#### NFR-P1 Real-time transcription latency shall not exceed 2 seconds from speech to displayed text.

#### NFR-P2 Post-meeting AI processing (summary generation) shall complete within 5 minutes of meeting end.

#### NFR-P3 Automated follow-up emails shall be dispatched within 10 minutes of meeting end.

#### NFR-P4 The action-item dashboard shall load within 2 seconds for up to 500 items.

#### 3.3.2 Security and Privacy

#### NFR-S1 All audio recordings and transcripts shall be encrypted at rest (AES-256) and in transit (TLS 1.2+).

```
NFR-S2 Explicit user consent must be obtained before any recording or AI processing begins. Consent
```
#### records shall be stored for audit purposes.

```
NFR-S3 The platform shall comply with GDPR (EU) and CCPA (California). Users shall have the right to
```
#### access, export, and permanently delete all their personal data.

```
NFR-S4 All third-party API integrations shall use OAuth 2.0 or equivalent secure authentication. API keys
```
#### and credentials shall be stored in an encrypted secrets manager.

```
NFR-S5 A comprehensive audit log of all AI processing, data access, and data-deletion events shall be
```
#### maintained and accessible to administrators.

#### 3.3.3 Usability

#### NFR-U1 The platform shall comply with WCAG 2.1 Level AA accessibility standards.

```
NFR-U2 A new user shall be able to complete their first meeting end-to-end (record, receive summary, view
```
#### action items) within 10 minutes of account creation, supported by the onboarding wizard.

```
NFR-U3 The platform shall be fully functional on the latest versions of Chrome, Edge, Firefox, and Safari,
```
#### and shall be mobile-responsive on iOS and Android browsers.

#### 3.3.4 Scalability and Reliability


```
NFR-SC1 The system shall support a minimum of 50 concurrent participants per meeting at launch, with
```
#### architecture capable of scaling to 100.

```
NFR-SC2 The platform shall maintain 99.9% uptime measured monthly, excluding scheduled maintenance
```
#### windows.

```
NFR-SC3 The system shall handle at least 500 concurrent meetings across the platform without
```
#### degradation.

```
NFR-SC4 On poor network conditions, the system shall degrade gracefully — transcription may pause but
```
#### the meeting shall not disconnect.

#### 3.3.5 Maintainability

```
NFR-M1 The backend shall follow a modular, service-oriented architecture to allow independent
```
#### deployment and scaling of recording, AI-processing, email, and billing components.

#### NFR-M2 All public-facing APIs shall be documented with an OpenAPI 3.0 specification.

```
NFR-M3 The system shall include automated unit and integration tests covering at least 80% of core
```
#### business logic.


## 4. Supporting Information

### 4.1 Requirement Prioritisation

Requirements are grouped into three priority bands to guide phased development. Must-Have items define the
minimum viable product. Should-Have items deliver key differentiators. Nice-to-Have items enhance the

#### experience in later iterations.

#### Priority Requirements

#### Must-Have (MVP) FR-1.x (Secure Recording), FR-2.1–2.3 (Core AI Analysis), FR-3.x (Extraction), FR-4.x

#### (Summaries), FR-6.1–6.2 (Follow-Up Emails & Calendar), NFR-S1–S3 (Security & Privacy)

#### Should-Have FR-2.4 (Historical Context), FR-5.x (Ownership Enforcement), FR-6.3–6.4 (Follow-Up Config &

#### Tracking), FR-7.x (Billing), NFR-P1–P4 (Performance)

#### Nice-to-Have FR-8.x (Pilot Programmes & Onboarding), NFR-U2 (Onboarding Wizard), NFR-SC3 (

#### Concurrent Meetings)

### 4.2 Use-Case Outlines

#### UC-1 End-to-End Meeting Flow

Actor: Host. Precondition: Account created, calendar integrated. Flow: (1) Host creates a meeting and shares
the link. (2) Participants join. (3) Host initiates recording — consent notice is displayed. (4) Meeting proceeds;
AI transcribes in real time. (5) Meeting ends; host stops recording. (6) AI processes audio and generates
summary within 5 minutes. (7) Host reviews and approves summary. (8) System dispatches follow-up emails
and creates calendar event for next meeting if applicable. Postcondition: All participants have received the

#### summary; action items are live on the dashboard.

#### UC-2 Action-Item Lifecycle

Actor: Owner. Precondition: Action item assigned and follow-up email received. Flow: (1) Owner receives
follow-up email with action-item details. (2) Owner opens dashboard via link. (3) Owner updates status to In
Progress. (4) Owner completes task and marks item as Completed. (5) If overdue, system sends alert to

#### owner and host. Postcondition: Action-item status is reflected in the host's dashboard and weekly digest.

#### UC-3 Pilot Onboarding

Actor: Admin of a pilot organisation. Precondition: Pilot invitation received. Flow: (1) Admin clicks invitation link
and creates an organisational account. (2) Setup wizard guides calendar integration. (3) Wizard prompts a
test meeting (solo or with a colleague). (4) AI generates a sample summary; admin reviews it. (5) Wizard
creates a sample action item for the admin to complete. (6) Pilot period begins. At end of pilot, conversion offer

#### is presented. Postcondition: Organisation is fully onboarded and has experienced the complete product loop.

### 4.3 Competitive Positioning Context

The following context from the product pitch informs requirement design decisions. Existing tools in the market

#### offer only partial solutions:

- Basic transcription services — provide text output but lack contextual intelligence or actionability.
- Simple note-taking applications — rely on manual input and produce unreliable, incomplete records.
- Fragmented manual task trackers — are disconnected from meetings and require duplicate data entry.


MeetFlow's requirements are designed to close all three gaps simultaneously: context-aware AI replaces
manual note-taking and basic transcription; end-to-end automation eliminates fragmented tracking; and

#### ownership enforcement delivers the accountability that existing platforms lack.

### 4.4 Market and GTM Alignment

#### The product requirements are shaped by the go-to-market strategy defined in the product pitch:

- Start Small — the platform's pilot programme (FR-8.x) and low per-seat pricing tier enable adoption by

#### startups and small teams without enterprise sales cycles.

- Pilot Programmes — FR-8.1–8.4 directly implement the pilot engagement model, including guided

#### onboarding and conversion prompts.

- Community-Driven Adoption — the low-friction onboarding wizard (FR-8.2) and automated follow-ups

#### (FR-6.x) reduce time-to-value, making word-of-mouth adoption natural.

- Enterprise Expansion — tiered and usage-based pricing (FR-7.x), admin controls, and audit logging

#### (NFR-S5) are designed to scale into enterprise accounts post-PMF.


## 5. Revision History

#### Version Date Author Description

#### 1.0 01 Feb 2026 Muhammad Samiullah Initial release. Full alignment with product pitch.

#### — End of Document —


