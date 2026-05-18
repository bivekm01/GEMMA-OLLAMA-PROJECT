FROM python:3.10-slim

WORKDIR /app

# Install dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Run the FastAPI application using uvicorn. 
# Cloud Run sets the PORT environment variable dynamically.
CMD sh -c "uvicorn main:app --host 0.0.0.0 --port ${PORT:-8000}"
