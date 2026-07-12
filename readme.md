# QR Code Generator

A lightweight and professional **Node.js** application that generates **QR codes** from user-provided text. The application supports both **SVG** and **PNG** output formats through a clean web interface built with **Tailwind CSS**.

---

## Features

- Generate QR codes from any text or URL
- Export QR codes in **SVG** format
- Export QR codes in **PNG** format
- Responsive user interface built with Tailwind CSS
- Fast server-side QR code generation
- Simple and intuitive workflow
- Lightweight and easy to deploy

---

## Technology Stack

- **Node.js**
- **Express.js**
- **Tailwind CSS**
- QR code generation library (SVG & PNG support)

---



## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd <project-folder>
```

Install dependencies:

```bash
npm install
```

---

## Running the Application

Start the development server:

```bash
npm start
```

or

```bash
node server.js
```

The application will start on the configured port.

---

## Application Route

The application's main interface is served through the following endpoint:

```text
GET /generate-qr
```

This route returns the application's entry-point HTML page where users can enter text and generate QR codes.

---

## Usage

1. Open the application in your browser.
2. Navigate to:

```
/generate-qr
```

3. Enter the desired text or URL.
4. Select the preferred output format:
   - SVG
   - PNG
5. Generate the QR code.
6. Download or use the generated image.

---

## Supported Output Formats

| Format | Description |
|---------|-------------|
| SVG | Scalable vector graphic suitable for printing and responsive designs. |
| PNG | Raster image format ideal for sharing and general-purpose usage. |

---

## User Interface

The frontend has been developed using **Tailwind CSS**, providing:

- Clean modern layout
- Responsive design
- Minimalistic interface
- Fast loading experience
- Mobile-friendly components

---

## API Overview

### Entry Page

```
GET /generate-qr
```

Returns the application's HTML interface.

---

#

## Requirements

- Node.js 18+ (recommended)
- npm



## Development

Install dependencies:

```bash
npm install
```

Run the server:

```bash
npm start
```

---

## License

This project is intended for educational, personal, and commercial use, subject to the license provided with the repository.

---

## Author (Abdullah Rashid)

Developed using **Node.js**, **Express.js**, and **Tailwind CSS** to provide a simple, efficient, and professional QR code generation solution supporting both **SVG** and **PNG** formats.