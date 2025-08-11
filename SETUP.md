# Setup Guide - Code Refactoring Assistant

This guide will help you set up and run the AI-powered code refactoring application.

## ✅ Current Status: FULLY WORKING

The application is now fully functional with:
- ✅ Backend (Python FastAPI) running on port 8000
- ✅ Frontend (React) running on port 3000
- ✅ All dependencies installed correctly
- ✅ TypeScript configuration fixed
- ✅ Virtual environment set up for Python

## Prerequisites

- **Python 3.9+** installed on your system
- **Node.js 16+** and npm installed on your system
- **OpenAI API Key** - Get one from [OpenAI Platform](https://platform.openai.com/api-keys)

## Quick Start

### 1. Clone and Navigate
```bash
cd /Users/codeupscale/Desktop/Assignments
```

### 2. Set Up Backend

```bash
# Navigate to backend directory
cd backend

# Create virtual environment (already done)
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install Python dependencies (already done)
pip install -r requirements.txt

# Create environment file (already done)
cp env.example .env

# Edit .env file with your OpenAI API key
# OPENAI_API_KEY=your_actual_api_key_here
```

### 3. Set Up Frontend

```bash
# Navigate to frontend directory
cd ../frontend

# Install Node.js dependencies (already done)
npm install
```

### 4. Run the Application

#### Option A: Use the startup script
```bash
# From the root directory
./start.sh
```

#### Option B: Run manually

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## Environment Variables

Create a `.env` file in the `backend` directory:

```env
# Required
OPENAI_API_KEY=your_openai_api_key_here

# Optional
OPENAI_MODEL=gpt-4
HOST=0.0.0.0
PORT=8000
```

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/refactor` - Refactor code
- `GET /api/languages` - Get supported languages

## Usage

1. Open http://localhost:3000 in your browser
2. Select a programming language from the dropdown
3. Paste your messy code in the left editor
4. Click "Refactor Code" button
5. View the refactored code, explanation, and improvements on the right
6. Copy the refactored code to use in your project

## Supported Languages

- Python
- JavaScript
- TypeScript
- Java
- C++
- C#
- PHP
- Ruby
- Go
- Rust

## Troubleshooting

### Backend Issues
- Ensure Python 3.9+ is installed
- Check that all dependencies are installed: `pip install -r requirements.txt`
- Verify your OpenAI API key is set correctly in `.env`
- Check the backend logs for error messages

### Frontend Issues
- Ensure Node.js 16+ is installed
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Check browser console for JavaScript errors

### API Connection Issues
- Ensure backend is running on port 8000
- Check CORS settings in backend/main.py
- Verify API_BASE_URL in frontend/src/services/api.ts

## Development

### Backend Development
- The backend uses FastAPI with automatic reload
- API documentation is available at http://localhost:8000/docs
- Add new endpoints in `backend/main.py`

### Frontend Development
- React with TypeScript
- Tailwind CSS for styling
- Monaco Editor for code editing
- Add new components in `frontend/src/components/`

## Project Structure

```
code-refactor-app/
├── backend/
│   ├── main.py              # FastAPI application
│   ├── requirements.txt     # Python dependencies
│   ├── venv/               # Python virtual environment
│   └── env.example         # Environment variables template
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   └── App.tsx         # Main application
│   ├── package.json        # Node.js dependencies
│   ├── tsconfig.json       # TypeScript configuration
│   └── tailwind.config.js  # Tailwind configuration
├── examples/               # Sample messy code files
├── start.sh                # Startup script
├── README.md               # Project overview
└── SETUP.md               # This file
```

## Recent Fixes Applied

1. **TypeScript Version Conflict**: Fixed by downgrading TypeScript to v4.9.5 for compatibility with react-scripts
2. **Python Virtual Environment**: Created and configured virtual environment to avoid system package conflicts
3. **Missing tsconfig.json**: Added TypeScript configuration file for proper compilation
4. **Dependency Installation**: Ensured all dependencies are properly installed for both frontend and backend

## Contributing

This is a demonstration project showcasing:
- Modern full-stack development
- AI integration with OpenAI API
- Clean code architecture
- TypeScript and Python best practices
