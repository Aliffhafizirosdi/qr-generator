# QR Code Generator

A beautifully designed web application for generating high-quality QR codes instantly. Built with Python, Flask, and Vanilla JavaScript.

This tool is especially useful for quickly converting URLs, contact information, or any text data into scannable QR codes that you can download and use anywhere. A great application of data encoding mechanisms visually mapped into accessible endpoints.

## Features

- **Instant Generation:** Creates QR codes using an efficient backend pipeline
- **Direct Download:** One-click download of the generated QR code in PNG format
- **Responsive UI:** Clean, modern interface designed specifically for minimal friction
- **High Error Correction:** Configured to produce resilient QR codes that scan easily even if slightly damaged
- **Security:** Complete local separation; data is processed via server API and immediately returned without persistence

## How It Works

```mermaid
flowchart TD
    A[User Enters URL/Text] --> B[Clicks Generate]
    B --> C[Fetch Request POST /generate]
    C --> D[Flask Backend Receives JSON]
    D --> E[Python 'qrcode' Library Creates Matrix]
    E --> F[Pillow Converts Matrix to PNG Buffer]
    F --> G[Flask Returns Binary Image Data]
    G --> H[Frontend JavaScript Ingests Blob]
    H --> I[Creates Object URL]
    I --> J[Displays Image in Browser]
    J --> K[User Can Click Download]
```

## Getting Started

### Prerequisites

- Python 3.7 or higher
- pip (Python package list manager)

### Installation

```bash
git clone https://github.com/Darkshaz/qr-generator.git
cd qr-generator
pip install -r requirements.txt
```

### Running the App

```bash
python app.py
```

The application will be available at `http://localhost:8000`

## Usage

1. Open the application in your browser
2. Paste any link, text, or data into the text area
3. Click "Generate QR Code" (or press Ctrl+Enter)
4. A high-resolution QR code preview will appear
5. Click "Download PNG" to save the image to your computer

## Tech Stack

- **Backend:** Python, Flask, `qrcode`, `pillow`
- **Frontend:** HTML5, CSS3 (Custom Design System), JavaScript (Fetch API, Blob Management)
- **Icons:** FontAwesome

## License

MIT License
