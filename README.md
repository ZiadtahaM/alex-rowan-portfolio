# Alex Rowan Portfolio

Professional consulting portfolio and case study show for independent engineering and design consulting.

## Tech Stack

- Markup and Styling: HTML5, CSS3
- Server: Node.js HTTP server (`server.js`)
- Quality Assurance: Node.js test script (`qa.mjs`)

## Getting Started

### Prerequisites

- Node.js 18 or higher

### Execution

1. Start the local server:
   ```bash
   node server.js
   ```
2. Open `http://localhost:3000` in your web browser.
3. Run the automated QA validation checks:
   ```bash
   node qa.mjs
   ```

## Architecture

![Architecture Overview](architecture.svg)

The project consists of a multi-page web layout featuring dedicated routes for background information, service descriptions, project case studies, and contact intake. A minimal Node.js HTTP server delivers static assets and handles routing. While automated QA scripts validate markup consistency, asset references, and link integrity across all HTML pages.
