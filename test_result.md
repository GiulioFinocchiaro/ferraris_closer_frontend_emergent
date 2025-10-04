#====================================================================================================
# START - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================

# THIS SECTION CONTAINS CRITICAL TESTING INSTRUCTIONS FOR BOTH AGENTS
# BOTH MAIN_AGENT AND TESTING_AGENT MUST PRESERVE THIS ENTIRE BLOCK

# Communication Protocol:
# If the `testing_agent` is available, main agent should delegate all testing tasks to it.
#
# You have access to a file called `test_result.md`. This file contains the complete testing state
# and history, and is the primary means of communication between main and the testing agent.
#
# Main and testing agents must follow this exact format to maintain testing data. 
# The testing data must be entered in yaml format Below is the data structure:
# 
## user_problem_statement: {problem_statement}
## backend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.py"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## frontend:
##   - task: "Task name"
##     implemented: true
##     working: true  # or false or "NA"
##     file: "file_path.js"
##     stuck_count: 0
##     priority: "high"  # or "medium" or "low"
##     needs_retesting: false
##     status_history:
##         -working: true  # or false or "NA"
##         -agent: "main"  # or "testing" or "user"
##         -comment: "Detailed comment about status"
##
## metadata:
##   created_by: "main_agent"
##   version: "1.0"
##   test_sequence: 0
##   run_ui: false
##
## test_plan:
##   current_focus:
##     - "Task name 1"
##     - "Task name 2"
##   stuck_tasks:
##     - "Task name with persistent issues"
##   test_all: false
##   test_priority: "high_first"  # or "sequential" or "stuck_first"
##
## agent_communication:
##     -agent: "main"  # or "testing" or "user"
##     -message: "Communication message between agents"

# Protocol Guidelines for Main agent
#
# 1. Update Test Result File Before Testing:
#    - Main agent must always update the `test_result.md` file before calling the testing agent
#    - Add implementation details to the status_history
#    - Set `needs_retesting` to true for tasks that need testing
#    - Update the `test_plan` section to guide testing priorities
#    - Add a message to `agent_communication` explaining what you've done
#
# 2. Incorporate User Feedback:
#    - When a user provides feedback that something is or isn't working, add this information to the relevant task's status_history
#    - Update the working status based on user feedback
#    - If a user reports an issue with a task that was marked as working, increment the stuck_count
#    - Whenever user reports issue in the app, if we have testing agent and task_result.md file so find the appropriate task for that and append in status_history of that task to contain the user concern and problem as well 
#
# 3. Track Stuck Tasks:
#    - Monitor which tasks have high stuck_count values or where you are fixing same issue again and again, analyze that when you read task_result.md
#    - For persistent issues, use websearch tool to find solutions
#    - Pay special attention to tasks in the stuck_tasks list
#    - When you fix an issue with a stuck task, don't reset the stuck_count until the testing agent confirms it's working
#
# 4. Provide Context to Testing Agent:
#    - When calling the testing agent, provide clear instructions about:
#      - Which tasks need testing (reference the test_plan)
#      - Any authentication details or configuration needed
#      - Specific test scenarios to focus on
#      - Any known issues or edge cases to verify
#
# 5. Call the testing agent with specific instructions referring to test_result.md
#
# IMPORTANT: Main agent must ALWAYS update test_result.md BEFORE calling the testing agent, as it relies on this file to understand what to test next.

#====================================================================================================
# END - Testing Protocol - DO NOT EDIT OR REMOVE THIS SECTION
#====================================================================================================



#====================================================================================================
# Testing Data - Main Agent and testing sub agent both should log testing data below this section
#====================================================================================================

user_problem_statement: "Sito web per lista elettorale Ferraris Closer con sistema candidati, programma, contest grafiche merch e segnalazioni problemi strutturali. Design azzurro/blu con animazioni per adolescenti."

backend:
  - task: "API configurazione sito (colori, titoli)"
    implemented: true
    working: true 
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Implementato endpoint GET /api/config per colori sito dinamici"
      - working: true
        agent: "testing"
        comment: "✅ GET /api/config funziona correttamente. Restituisce colori azzurro/blu (#3B82F6, #0EA5E9), titolo 'Ferraris Closer' e sottotitolo. Tutti i campi richiesti presenti."
        
  - task: "API candidati con CRUD completo"
    implemented: true
    working: true
    file: "/app/backend/server.py" 
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Implementati endpoint per candidati con foto base64, nome, descrizione, classe"
      - working: true
        agent: "testing"
        comment: "✅ Tutti gli endpoint candidati funzionano: GET /api/candidates (lista), POST /api/candidates (creazione con foto base64), GET /api/candidates/{id} (dettaglio). Upload immagini base64 testato con successo."
        
  - task: "API programma elettorale"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Endpoint per sezioni programma con ordine personalizzabile"
      - working: true
        agent: "testing"
        comment: "✅ API programma funziona: GET /api/program (lista sezioni), POST /api/program (creazione nuove sezioni). Ordinamento per section_order verificato."
        
  - task: "API contest grafiche con voting"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high" 
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Sistema upload immagini base64 + voting anonimo senza login"
      - working: true
        agent: "testing"
        comment: "✅ Contest API completa: GET /api/contest (lista entries), POST /api/contest (upload con immagini base64), POST /api/contest/{id}/vote (voting anonimo). Sistema voting senza autenticazione funziona correttamente."
        
  - task: "API segnalazioni problemi strutturali"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "high"
    needs_retesting: false
    status_history:
      - working: "NA" 
        agent: "main"
        comment: "Segnalazioni private con foto opzionale, statistiche aggregate"
      - working: true
        agent: "testing"
        comment: "✅ API segnalazioni funziona: POST /api/reports (creazione segnalazioni private con foto opzionale), GET /api/reports/stats (statistiche aggregate con total/pending/resolved). Privacy mantenuta - nessun endpoint pubblico per lista completa."
        
  - task: "Endpoint inizializzazione dati esempio"
    implemented: true
    working: true
    file: "/app/backend/server.py"
    stuck_count: 0
    priority: "medium"
    needs_retesting: false
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Endpoint POST /api/init-data per popolare DB con dati di test"
      - working: true
        agent: "testing"
        comment: "✅ POST /api/init-data funziona perfettamente. Crea 3 candidati di esempio (Marco Rossi, Sofia Bianchi, Alessandro Verde) e 4 sezioni programma (Innovazione Tecnologica, Sostenibilità Ambientale, Sport e Benessere, Partecipazione Studentesca). Dati realistici e coerenti con il tema scolastico."

frontend:
  - task: "Design system azzurro/blu responsive"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/App.js, /app/frontend/src/App.css"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Design moderno con animazioni, colori configurabili da database"
        
  - task: "Navigation responsive con menu mobile"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/App.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Menu responsive con animazioni hamburger e scroll smooth"
        
  - task: "Homepage hero section animata"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/App.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Hero con blob animations, gradients e presentazione lista"
        
  - task: "Sezione candidati dinamica"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/App.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Cards candidati con foto, nome, classe, descrizione da API"
        
  - task: "Sezione programma elettorale"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/App.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Grid responsive per sezioni programma da database"
        
  - task: "Contest grafiche con upload e voting"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/App.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Upload form immagini + gallery votabile senza autenticazione"
        
  - task: "Sistema segnalazioni problemi"
    implemented: true
    working: "NA"
    file: "/app/frontend/src/App.js"
    stuck_count: 0
    priority: "high"
    needs_retesting: true
    status_history:
      - working: "NA"
        agent: "main"
        comment: "Form segnalazioni con foto opzionale + statistiche dashboard"

metadata:
  created_by: "main_agent"
  version: "1.0"
  test_sequence: 1
  run_ui: false

test_plan:
  current_focus:
    - "API configurazione sito (colori, titoli)"
    - "API candidati con CRUD completo"
    - "API programma elettorale"
    - "API contest grafiche con voting"
    - "API segnalazioni problemi strutturali"
  stuck_tasks: []
  test_all: true
  test_priority: "high_first"

agent_communication:
  - agent: "main"
    message: "Implementato sito completo Ferraris Closer con tutte le features richieste. Backend FastAPI con MongoDB, frontend React con design azzurro/blu e animazioni. Pronto per testing backend completo."
  - agent: "testing"
    message: "🎉 BACKEND TESTING COMPLETATO CON SUCCESSO! Tutti i 6 endpoint testati funzionano perfettamente: API configurazione (colori azzurro/blu), candidati CRUD con upload base64, programma elettorale, contest con voting anonimo, segnalazioni private con statistiche, inizializzazione dati. Creato backend_test.py per test automatizzati. Sistema pronto per uso."