from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Form
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import base64


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class SiteConfig(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    primary_color: str = "#3B82F6"  # Blue
    secondary_color: str = "#FCD34D"  # Yellow
    site_title: str = "Ferraris Closer"
    site_subtitle: str = "La nostra lista per un futuro migliore"
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Candidate(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    photo: str  # Base64 encoded image
    description: str
    class_name: str  # "classe" is reserved keyword in Python
    order: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Program(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    content: str
    section_order: int = 0
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContestEntry(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    image: str  # Base64 encoded image
    votes: int = 0
    author_name: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Report(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    location: str
    image: Optional[str] = None  # Base64 encoded image, optional
    status: str = "pending"  # pending, reviewing, resolved
    priority: str = "medium"  # low, medium, high
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Create Models
class CandidateCreate(BaseModel):
    name: str
    photo: str
    description: str
    class_name: str
    order: int = 0

class ProgramCreate(BaseModel):
    title: str
    content: str
    section_order: int = 0

class ContestEntryCreate(BaseModel):
    title: str
    description: str
    image: str
    author_name: str

class ReportCreate(BaseModel):
    title: str
    description: str
    location: str
    image: Optional[str] = None
    priority: str = "medium"


# Site Configuration Endpoints
@api_router.get("/config", response_model=SiteConfig)
async def get_site_config():
    config = await db.site_config.find_one()
    if not config:
        # Create default config
        default_config = SiteConfig()
        await db.site_config.insert_one(default_config.dict())
        return default_config
    return SiteConfig(**config)

# Candidates Endpoints
@api_router.get("/candidates", response_model=List[Candidate])
async def get_candidates():
    candidates = await db.candidates.find().sort("order", 1).to_list(length=None)
    return [Candidate(**candidate) for candidate in candidates]

@api_router.post("/candidates", response_model=Candidate)
async def create_candidate(candidate: CandidateCreate):
    candidate_dict = candidate.dict()
    candidate_obj = Candidate(**candidate_dict)
    await db.candidates.insert_one(candidate_obj.dict())
    return candidate_obj

@api_router.get("/candidates/{candidate_id}", response_model=Candidate)
async def get_candidate(candidate_id: str):
    candidate = await db.candidates.find_one({"id": candidate_id})
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidato non trovato")
    return Candidate(**candidate)

# Program Endpoints
@api_router.get("/program", response_model=List[Program])
async def get_program():
    program_sections = await db.program.find().sort("section_order", 1).to_list(length=None)
    return [Program(**section) for section in program_sections]

@api_router.post("/program", response_model=Program)
async def create_program_section(program: ProgramCreate):
    program_dict = program.dict()
    program_obj = Program(**program_dict)
    await db.program.insert_one(program_obj.dict())
    return program_obj

# Contest Endpoints
@api_router.get("/contest", response_model=List[ContestEntry])
async def get_contest_entries():
    entries = await db.contest_entries.find().sort("votes", -1).to_list(length=None)
    return [ContestEntry(**entry) for entry in entries]

@api_router.post("/contest", response_model=ContestEntry)
async def create_contest_entry(entry: ContestEntryCreate):
    entry_dict = entry.dict()
    entry_obj = ContestEntry(**entry_dict)
    await db.contest_entries.insert_one(entry_obj.dict())
    return entry_obj

@api_router.post("/contest/{entry_id}/vote")
async def vote_contest_entry(entry_id: str):
    result = await db.contest_entries.update_one(
        {"id": entry_id},
        {"$inc": {"votes": 1}}
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Contest entry non trovato")
    
    # Get updated entry
    entry = await db.contest_entries.find_one({"id": entry_id})
    return {"success": True, "votes": entry["votes"]}

# Reports Endpoints  
@api_router.post("/reports", response_model=Report)
async def create_report(report: ReportCreate):
    report_dict = report.dict()
    report_obj = Report(**report_dict)
    await db.reports.insert_one(report_obj.dict())
    return report_obj

@api_router.get("/reports/stats")
async def get_reports_stats():
    total_reports = await db.reports.count_documents({})
    pending_reports = await db.reports.count_documents({"status": "pending"})
    resolved_reports = await db.reports.count_documents({"status": "resolved"})
    
    return {
        "total": total_reports,
        "pending": pending_reports,
        "resolved": resolved_reports
    }

# Initialize sample data
@api_router.post("/init-data")
async def initialize_sample_data():
    # Clear existing data
    await db.site_config.delete_many({})
    await db.candidates.delete_many({})
    await db.program.delete_many({})
    await db.contest_entries.delete_many({})
    
    # Create site config
    config = SiteConfig(
        primary_color="#3B82F6",  # Azzurro
        secondary_color="#FCD34D"  # Giallo
    )
    await db.site_config.insert_one(config.dict())
    
    # Create sample candidates
    sample_candidates = [
        {
            "name": "Marco Rossi",
            "photo": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iIzNiODJmNiIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+TVI8L3RleHQ+PC9zdmc+",
            "description": "Rappresentante di classe attivo, appassionato di tecnologia e innovazione scolastica.",
            "class_name": "5A Informatica",
            "order": 1
        },
        {
            "name": "Sofia Bianchi",
            "photo": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iIzBlYTVlOSIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+U0I8L3RleHQ+PC9zdmc+",
            "description": "Delegata degli studenti con esperienza in progetti ambientali e sostenibilità.",
            "class_name": "4B Scienze",
            "order": 2
        },
        {
            "name": "Alessandro Verde",
            "photo": "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0iIzA2OWE4ZSIvPjx0ZXh0IHg9IjUwIiB5PSI1NSIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSI+QVY8L3RleHQ+PC9zdmc+",
            "description": "Capitano della squadra di calcio scolastica, promotore di attività sportive inclusive.",
            "class_name": "3C Liceo",
            "order": 3
        }
    ]
    
    for candidate_data in sample_candidates:
        candidate = Candidate(**candidate_data)
        await db.candidates.insert_one(candidate.dict())
    
    # Create sample program
    program_sections = [
        {
            "title": "Innovazione Tecnologica",
            "content": "Implementazione di nuove tecnologie per migliorare l'esperienza didattica: laboratori multimediali aggiornati, WiFi potenziato in tutto l'istituto e piattaforme digitali innovative per la comunicazione scuola-famiglia.",
            "section_order": 1
        },
        {
            "title": "Sostenibilità Ambientale", 
            "content": "Progetti green per rendere la scuola più sostenibile: raccolta differenziata ottimizzata, orti scolastici, pannelli solari e iniziative di sensibilizzazione ambientale per tutti gli studenti.",
            "section_order": 2
        },
        {
            "title": "Sport e Benessere",
            "content": "Potenziamento delle attività sportive con nuovi tornei inter-classe, corsi di fitness, spazi ricreativi all'aperto e programmi per la salute mentale degli studenti.",
            "section_order": 3
        },
        {
            "title": "Partecipazione Studentesca",
            "content": "Maggiore coinvolgimento degli studenti nelle decisioni scolastiche attraverso assemblee mensili, consigli consultivi e un sistema di feedback diretto con la dirigenza.",
            "section_order": 4
        }
    ]
    
    for section_data in program_sections:
        section = Program(**section_data)
        await db.program.insert_one(section.dict())
    
    return {"message": "Dati di esempio inizializzati con successo"}

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "Ferraris Closer API - La lista elettorale per il futuro"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()