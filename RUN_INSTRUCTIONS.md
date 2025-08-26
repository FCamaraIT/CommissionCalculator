# Commission Calculator - Run Instructions

## Overview
This project implements a commission calculator with a C# Web API backend and React frontend, following TDD principles.

## Business Rules Implemented
- **FCamara Commission**: 20% for Local Sales + 35% for Foreign Sales
- **Competitor Commission**: 2% for Local Sales + 7.55% for Foreign Sales

## Project Structure
```
├── api/                                    # C# Web API Backend
│   ├── Controllers/                        # API Controllers
│   ├── Models/                            # Data Models
│   ├── Services/                          # Business Logic Services
│   ├── FCamara.CommissionCalculator.Tests/ # Unit & Integration Tests
│   └── ...
└── ui/                                    # React Frontend
    ├── src/                               # React Source Code
    └── ...
```

## Running the Application

### Prerequisites
- .NET 8.0 SDK
- Node.js 16+ and npm

### Backend (API)
```bash
cd api
dotnet restore
dotnet run
```
The API will be available at: `https://localhost:5000`
Swagger UI: `https://localhost:5000/swagger`

### Frontend (React)
```bash
cd ui
npm install
npm start
```
The frontend will be available at: `http://localhost:3000`

### Running Tests
```bash
cd api/FCamara.CommissionCalculator.Tests
dotnet test
```

## API Endpoints

### POST /Commision
Calculate commission based on sales data.

**Request Body:**
```json
{
  "localSalesCount": 10,
  "foreignSalesCount": 10,
  "averageSaleAmount": 100
}
```

**Response:**
```json
{
  "fCamaraCommissionAmount": 550.0,
  "competitorCommissionAmount": 95.5
}
```

## Features Implemented
- ✅ Complete commission calculation logic
- ✅ Comprehensive unit tests (TDD approach)
- ✅ Integration tests for API endpoints
- ✅ Input validation and error handling
- ✅ CORS support for frontend
- ✅ Modern, responsive React UI
- ✅ Real-time API integration
- ✅ Professional styling and UX
- ✅ Currency formatting (GBP)
- ✅ Error handling with user feedback

## Testing Strategy
Following TDD principles:
1. **Unit Tests**: Test business logic in isolation
2. **Integration Tests**: Test API endpoints end-to-end
3. **Input Validation**: Test edge cases and error conditions
4. **Business Rule Verification**: Ensure calculations match requirements

## Architecture Decisions
- **Service Layer**: Separated business logic from controllers
- **Dependency Injection**: Used for testability and maintainability
- **Model Validation**: DataAnnotations for input validation
- **Error Handling**: Comprehensive exception handling
- **CORS**: Configured for frontend communication
- **Responsive Design**: Mobile-first approach 