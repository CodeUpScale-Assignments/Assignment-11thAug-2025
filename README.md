# Code Refactoring Assistant

A full-stack application that uses OpenAI API to refactor messy code into cleaner, more efficient code.

## Features

- **Web-based UI**: Modern React frontend with real-time code editing
- **AI-Powered Refactoring**: OpenAI API integration for intelligent code improvements
- **Multiple Language Support**: Python, JavaScript, TypeScript, Java, C++, and more
- **Code Quality Analysis**: Identifies issues and suggests improvements
- **Real-time Preview**: See refactored code instantly

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for styling
- Monaco Editor for code editing
- Axios for API communication

### Backend
- Python 3.9+
- FastAPI for REST API
- OpenAI API integration
- Pydantic for data validation
- Uvicorn for ASGI server

## Project Structure

```
code-refactor-app/
├── frontend/          # React application
├── backend/           # Python FastAPI server
├── requirements.txt   # Python dependencies
└── README.md         # This file
```

## Setup Instructions

### Backend Setup
1. Navigate to the backend directory
2. Install dependencies: `pip install -r requirements.txt`
3. Set your OpenAI API key: `export OPENAI_API_KEY="your-api-key"`
4. Run the server: `uvicorn main:app --reload`

### Frontend Setup
1. Navigate to the frontend directory
2. Install dependencies: `npm install`
3. Start the development server: `npm start`

## API Endpoints

- `POST /api/refactor`: Refactor code using OpenAI
- `GET /api/health`: Health check endpoint

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (required)
- `OPENAI_MODEL`: OpenAI model to use (default: gpt-4)

## Usage

1. Open the web application in your browser
2. Paste or type your messy code in the input editor
3. Select the programming language
4. Click "Refactor Code" to get AI-powered improvements
5. Review the refactored code and copy it to your project

## Contributing

This is a demonstration project showcasing modern full-stack development practices with AI integration.
