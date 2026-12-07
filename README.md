# Campus Events API

A REST API built with NestJS and TypeScript for managing campus events and their sessions.


## Project Requirements

- Node.js installed
- npm installed

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Move into the project directory:

```bash
cd campus-events-api
```

Install the project dependencies:

```bash
npm install
```

## Running the Application

Start the development server:

```bash
npm run start:dev
```

The API will run at:

http://localhost:3000/api

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/events | Retrieve all events |
| GET | /api/events/upcoming | Retrieve upcoming events |
| GET | /api/events/:id | Retrieve one event by ID |
| GET | /api/events/:id/sessions | Retrieve sessions for an event |
| GET | /api/events/:id/sessions/:sessionId | Retrieve one session |
| POST | /api/events | Create a new event |

## Filtering, Sorting, and Pagination

The GET /api/events endpoint supports query parameters.

| Parameter | Description | Example |
|---|---|---|
| category | Filter events by category | category=technology |
| location | Filter events by location | location=Engineering Block |
| isPublished | Filter by publication status | isPublished=true |
| sortBy | Sort by eventDate or title | sortBy=title |
| order | Sort ascending or descending | order=asc |
| page | Select the page number | page=1 |
| limit | Number of events per page | limit=5 |

Example request:

```text
GET /api/events?category=technology&sortBy=title&order=asc&page=1&limit=5
```

The API filters events first, sorts the results, and then applies pagination.

The pagination response contains:

- items: Events on the current page.
- total: Total number of matching events.
- page: Current page number.
- limit: Number of events per page.
- totalPages: Total number of available pages.

## Creating a New Event

Send a POST request to:

```text
http://localhost:3000/api/events
```

Example JSON request body:

```json
{
  "title": "Software Engineering Meetup",
  "description": "A meetup for software engineering students",
  "location": "Engineering Block",
  "eventDate": "2027-02-10T09:00:00.000Z",
  "category": "technology",
  "isPublished": true
}
```

The API automatically generates an event ID.

## Sample Data

The application contains five sample events:

1. Technology Conference
2. AI Workshop
3. Football Competition
4. Music Festival
5. Programming Meetup

It also contains four sample sessions belonging to two events.

## Data Storage

This project uses in-memory arrays to store events and sessions.

No database is used.

The data is reset when the application restarts.

## Testing

Run the automated end-to-end tests:

```bash
npm run test:e2e
```

The tests cover:

- Retrieving all events.
- Retrieving upcoming events.
- Retrieving an event by ID.
- Retrieving event sessions.
- Retrieving one session.
- Filtering events by category, location, and publication status.
- Sorting events.
- Pagination.
- Handling missing events and sessions.
- Valid and invalid event creation.
- Invalid query parameters.

**Test Results:** 15 tests passed successfully.

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Event successfully created |
| 400 | Invalid request data or query parameters |
| 404 | Event or session not found |

## Project Structure

```text
campus-events-api/
│
├── src/
│   ├── events/
│   │   ├── interfaces/
│   │   │   ├── event.interface.ts
│   │   │   └── session.interface.ts
│   │   ├── events.controller.ts
│   │   ├── events.module.ts
│   │   └── events.service.ts
│   │
│   ├── app.controller.ts
│   ├── app.module.ts
│   ├── app.service.ts
│   └── main.ts
│
├── test/
│   ├── app.e2e-spec.ts
│   └── jest-e2e.json
│
├── package.json
├── tsconfig.json
└── README.md
```
