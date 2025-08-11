from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import openai
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize OpenAI client
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise ValueError("OPENAI_API_KEY environment variable is required")

app = FastAPI(
    title="Code Refactoring API",
    description="AI-powered code refactoring service using OpenAI",
    version="1.0.0"
)

# Configure CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CodeRefactorRequest(BaseModel):
    code: str
    language: str
    refactoring_type: Optional[str] = "general"
    additional_context: Optional[str] = ""

class CodeRefactorResponse(BaseModel):
    refactored_code: str
    explanation: str
    improvements: list[str]
    language: str

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "code-refactoring-api"}

@app.post("/api/refactor", response_model=CodeRefactorResponse)
async def refactor_code(request: CodeRefactorRequest):
    """Refactor code using OpenAI API"""
    try:
        prompt = f"""
You are an expert software engineer with 20+ years of experience. Refactor this {request.language} code:

```{request.language}
{request.code}
```

Context: {request.additional_context}

Provide refactored code, explanation, and improvements in JSON format:
{{
    "refactored_code": "refactored code here",
    "explanation": "explanation of improvements",
    "improvements": ["improvement 1", "improvement 2"],
    "language": "{request.language}"
}}
"""
        
        from openai import OpenAI
        client = OpenAI(api_key=OPENAI_API_KEY)
        
        response = client.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an expert software engineer. Respond with valid JSON."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
            max_tokens=2000
        )
        
        content = response.choices[0].message.content.strip()
        
        import json
        try:
            result = json.loads(content)
            return CodeRefactorResponse(
                refactored_code=result.get("refactored_code", ""),
                explanation=result.get("explanation", ""),
                improvements=result.get("improvements", []),
                language=request.language
            )
        except json.JSONDecodeError:
            return CodeRefactorResponse(
                refactored_code=content,
                explanation="AI provided refactored code",
                improvements=["Code refactored for better readability"],
                language=request.language
            )
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error: {str(e)}")

@app.get("/api/languages")
async def get_supported_languages():
    """Get supported programming languages"""
    return {
        "languages": [
            {"id": "python", "name": "Python"},
            {"id": "javascript", "name": "JavaScript"},
            {"id": "typescript", "name": "TypeScript"},
            {"id": "java", "name": "Java"},
            {"id": "cpp", "name": "C++"},
            {"id": "csharp", "name": "C#"},
            {"id": "php", "name": "PHP"},
            {"id": "ruby", "name": "Ruby"},
            {"id": "go", "name": "Go"},
            {"id": "rust", "name": "Rust"}
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
