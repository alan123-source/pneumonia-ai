-> CXR-AI: AI-Assisted Tuberculosis and Pneumonia Screening System

An AI-assisted chest X-ray screening system designed to support preliminary detection of Tuberculosis (TB) and Pneumonia using deep learning, explainable AI, and human-in-the-loop medical practitioner verification.



1. Project Overview

CXR-AI is an AI-assisted medical screening platform that analyzes chest X-ray images to identify potential signs of Tuberculosis and Pneumonia.

The system aims to provide preliminary screening results, visual explanations, experimental severity assessment, and a human review mechanism involving verified medical practitioners.

The platform includes three main user roles:

- Screening User: Uploads chest X-ray images and views screening results.
- Authorized Reviewer: Reviews AI-generated screening results and provides professional feedback.
- Administrator: Manages users, verifies practitioner credentials, monitors system activity, and reviews feedback.

Important: CXR-AI is an academic and research-oriented screening system. It is not intended to replace professional medical diagnosis or clinical judgment.


2. Objectives

- Develop an AI-assisted system for preliminary Tuberculosis and Pneumonia screening.
- Apply deep learning models to chest X-ray classification.
- Evaluate multiple pretrained CNN architectures.
- Provide visual explanations using Grad-CAM.
- Explore experimental severity scoring.
- Generate understandable explanations of AI predictions.
- Implement practitioner verification and human-in-the-loop review.
- Maintain screening history and generate reports.


3. Disease Classification Modules

The system currently focuses on two independent screening modules.

| Module       | Classification     | Dataset
| Tuberculosis | TB / Non-TB        | TBX11K 
| Pneumonia    | Pneumonia / Normal | Chest X-ray Pneumonia Dataset 

COVID-19 and Lung Opacity classification are excluded from the current project scope.

-> Deep Learning Models

The following architectures are planned for experimentation and evaluation:

- VGG16
- ResNet50
- DenseNet121
- MobileNet

The most suitable model will be selected separately for each disease module based on evaluation metrics and computational efficiency.

-> Explainable AI

Grad-CAM (Gradient-weighted Class Activation Mapping) will be used to generate visual heatmaps highlighting image regions that influence the model's predictions.

-> Experimental Severity Assessment

The project also explores Mild, Moderate, and Severe severity categories. This feature is experimental and is not clinically validated.

4. Technology Stack

-> Frontend

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

-> Backend

- Python
- FastAPI
- SQLAlchemy
- Pydantic
- Uvicorn

-> Database

- PostgreSQL
- Alembic

-> AI and Machine Learning

- Python
- TensorFlow / Keras
- PyTorch
- OpenCV
- MediaPipe
- Scikit-learn
- Grad-CAM

-> Development Tools

- Git
- GitHub
- VS Code
- Postman
- Swagger UI


5. System Architecture

The application follows a modular architecture with a Next.js frontend, FastAPI backend, PostgreSQL database, and a separate machine-learning module.

```text
                 USER
                   |
                   v
          NEXT.JS FRONTEND
                   |
                   v
             FASTAPI BACKEND
                   |
          +--------+--------+
          |        |        |
          v        v        v
       AUTH    SCREENING   ADMIN
          |        |        |
          +--------+--------+
                   |
                   v
             POSTGRESQL
                   |
                   v
          PRIVATE FILE STORAGE

        FUTURE AI INTEGRATION
                   |
                   v
          DEEP LEARNING MODELS
                   |
          +--------+---------+
          |        |         |
          v        v         v
       PREDICTION GRAD-CAM SEVERITY
```


6. Project Structure

```text
cxr-ai/
│
├── frontend/                 # Next.js frontend application
│
├── backend/                  # FastAPI backend application
│   ├── app/
│   │   ├── core/
│   │   ├── database/
│   │   ├── models/
│   │   ├── schemas/
│   │   ├── routers/
│   │   ├── services/
│   │   ├── utils/
│   │   └── main.py
│   │
│   ├── alembic/
│   │   └── versions/
│   │
│   ├── storage/
│   ├── requirements.txt
│   ├── alembic.ini
│   └── .env.example
│
├── ml/                       # Machine learning experiments
│
├── docs/                     # Project documentation
│
├── .gitignore
└── README.md
```

---

7. Frontend Development — Completed

The frontend application has been developed using Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

The current frontend includes the following interfaces and workflows:

-> Authentication
- Login page
- Registration page

-> Screening User
- User dashboard
- New screening workflow
- X-ray upload interface
- Upload confirmation
- Analysis progress interface
- Screening result page
- Explainability page
- Severity assessment page
- Screening report page
- Screening history
- Individual screening history details

-> Practitioner Verification
- Practitioner application page
- Verification pending page
- Verification rejected page

-> Authorized Reviewer
- Reviewer dashboard
- Reviewable cases page
- Individual case review page
- Reviewer history
- Feedback workflow

-> Administrator
- Admin dashboard
- Practitioner verification management
- User management
- Model metrics interface
- Reviewer feedback management
- Error analysis interface

-> Common Interfaces
- Profile
- Settings
- Help

// Current frontend status: The main UI pages, navigation, components, and user workflows have been implemented. Mock data is currently used to demonstrate the application. Backend API integration is planned.


8. Backend Development — Initial Setup Completed

The backend is being developed using FastAPI and PostgreSQL.

-> Completed Foundation

- FastAPI backend project setup.
- PostgreSQL database created (`cxr_ai`).
- SQLAlchemy database connection configured.
- Initial SQLAlchemy models created.
- Alembic migration configuration completed.
- Initial database migration generated.

-> Database Models

The initial database design includes five main tables.

| Table           | Description |
| users           | Stores user information, credentials, and roles. |
| screening_cases | Stores screening case details and image references. |
| predictions     | Stores AI prediction results. |
| practitioner_verifications | Stores professional verification applications. |
| reviewer_feedback | Stores reviewer decisions and comments. |


9. User Roles and Access Control

The application follows a role-based access control approach.

-> Screening User
- Register and log in.
- Upload chest X-ray images.
- Select TB or Pneumonia screening.
- View screening results when available.
- Access personal screening history.
- Apply for practitioner verification.

-> Authorized Reviewer
- Access reviewable screening cases.
- View AI-generated results when available.
- Submit Agree, Disagree, or Uncertain decisions.
- Provide review comments.
- Access reviewer history.

-> Administrator
- Manage user accounts.
- Review practitioner verification applications.
- Approve or reject verification requests.
- Manage reviewer access.
- View screening activity and feedback.
- Monitor model performance when ML integration is available.

10. Current Development Progress

| Component                     | Status |
| Project architecture planning | Completed |
| Frontend initialization       | Completed |
| Frontend UI/UX implementation | Completed |
| User dashboard and workflows  | Completed |
| Reviewer interfaces           | Completed |
| Admin interfaces              | Completed |
| Backend project setup         | Completed |
| PostgreSQL database creation  | Completed |
| SQLAlchemy model foundation   | Completed |
| Alembic configuration         | Completed |
| Initial migration generation  | Completed |
| Backend REST API implementation | Pending |
| Authentication and authorization| Pending |
| X-ray upload API                | Pending |
| Practitioner verification APIs  | Pending |
| Reviewer APIs                   | Pending |
| Admin APIs                      | Pending |
| Frontend-backend integration    | Pending |
| ML model training and evaluation| Pending |
| AI inference integration        | Pending |
| Grad-CAM integration            | Pending |
| Severity scoring                | Pending |
| Final testing and deployment    | Pending |


11. Planned Development Phases

-> Phase 1 — Project Planning and Architecture
- Define project requirements.
- Finalize system architecture.
- Identify user roles.
- Design database structure.
- Plan application workflows.

-> Phase 2 — Frontend Development
- Initialize Next.js application.
- Implement authentication interfaces.
- Develop screening workflows.
- Develop reviewer and admin interfaces.
- Implement reusable UI components.

// Status: Completed

-> Phase 3 — Backend Development and Frontend Integration
- Implement REST APIs using FastAPI.
- Complete PostgreSQL integration.
- Implement authentication and JWT.
- Implement role-based access control.
- Implement X-ray upload and storage.
- Implement screening APIs.
- Implement practitioner verification.
- Implement reviewer and admin APIs.
- Connect the frontend to real backend data.

// Status: Next phase

-> Phase 4 — Machine Learning Development
- Dataset exploration.
- Image preprocessing.
- Data augmentation.
- Model training.
- Evaluate VGG16, ResNet50, DenseNet121, and MobileNet.
- Select suitable models for TB and Pneumonia.

-> Phase 5 — AI Integration and Explainability
- Integrate trained models with the backend.
- Implement prediction APIs.
- Generate Grad-CAM heatmaps.
- Implement plain-language explanations.
- Explore experimental severity scoring.

-> Phase 6 — Human-in-the-Loop and Administration
- Complete practitioner verification workflow.
- Enable authorized reviewer feedback.
- Implement administrative monitoring.
- Support model error analysis.

-> Phase 7 — Testing, Documentation, and Deployment
- Backend testing.
- Frontend testing.
- Integration testing.
- Security validation.
- Performance evaluation.
- Final documentation.
- Deployment.

12. Installation and Setup

-> Prerequisites

Install the following tools:

- Python
- Node.js and npm
- PostgreSQL
- Git

-> Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd cxr-ai
```

-> Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env.local` file when backend integration is configured:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Frontend development server:

```text
http://localhost:3000
```

-> Backend Setup

Open another terminal:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows PowerShell:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure the backend `.env` file using `.env.example` as a reference.

The database URL should point to the PostgreSQL database named `cxr_ai`.

Start the backend:

```bash
uvicorn app.main:app --reload
```

Backend development server:

```text
http://localhost:8000
```

Swagger API documentation:

```text
http://localhost:8000/docs
```


13. Environment Variables

Never commit actual credentials or secret keys.

Example backend `.env.example`:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@localhost:5432/cxr_ai

SECRET_KEY=replace_with_a_secure_secret
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

FRONTEND_URL=http://localhost:3000
```

Use actual values in the local `.env` file.

---

14. Data Privacy and Security

Since the system processes medical images and professional verification documents, security is an important requirement.

The application is designed to incorporate:

- Secure password hashing.
- JWT-based authentication.
- Backend-enforced role-based access control.
- Private X-ray image storage.
- Private practitioner verification documents.
- File type and size validation.
- Environment variable protection.
- Ownership checks for screening records.
- Restricted administrative operations.

Medical images and professional documents must not be exposed through publicly accessible storage paths.





