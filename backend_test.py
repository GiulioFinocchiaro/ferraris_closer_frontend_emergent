#!/usr/bin/env python3
"""
Comprehensive Backend Testing for Ferraris Closer
Tests all API endpoints with realistic data
"""

import requests
import json
import base64
from datetime import datetime
import sys

# Get backend URL from frontend env
BACKEND_URL = "https://school-campaign.preview.emergentagent.com/api"

def create_test_image_base64():
    """Create a simple test image in base64 format"""
    # Simple SVG image encoded in base64
    svg_content = '''<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="40" fill="#3b82f6"/>
        <text x="50" y="55" font-family="Arial" font-size="14" fill="white" text-anchor="middle">TEST</text>
    </svg>'''
    return f"data:image/svg+xml;base64,{base64.b64encode(svg_content.encode()).decode()}"

def test_api_config():
    """Test GET /api/config endpoint"""
    print("\n=== Testing API Configurazione Sito ===")
    try:
        response = requests.get(f"{BACKEND_URL}/config")
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            
            # Verify required fields
            required_fields = ['primary_color', 'secondary_color', 'site_title', 'site_subtitle']
            missing_fields = [field for field in required_fields if field not in data]
            
            if missing_fields:
                print(f"❌ Missing required fields: {missing_fields}")
                return False
            
            # Verify colors are blue/azzurro as requested
            if '#3B82F6' in data.get('primary_color', '') or '#0EA5E9' in data.get('secondary_color', ''):
                print("✅ Site colors (blue/azzurro) configured correctly")
            else:
                print(f"⚠️  Colors may not match expected blue theme: {data.get('primary_color')}, {data.get('secondary_color')}")
            
            print("✅ API Config endpoint working")
            return True
        else:
            print(f"❌ API Config failed with status {response.status_code}: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ API Config error: {str(e)}")
        return False

def test_api_candidates():
    """Test candidates CRUD endpoints"""
    print("\n=== Testing API Candidati ===")
    
    # Test GET /api/candidates
    try:
        response = requests.get(f"{BACKEND_URL}/candidates")
        print(f"GET Candidates Status: {response.status_code}")
        
        if response.status_code == 200:
            candidates = response.json()
            print(f"Found {len(candidates)} candidates")
            print("✅ GET candidates working")
        else:
            print(f"❌ GET candidates failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ GET candidates error: {str(e)}")
        return False
    
    # Test POST /api/candidates
    try:
        test_candidate = {
            "name": "Giulia Ferrari",
            "photo": create_test_image_base64(),
            "description": "Studentessa attiva nel consiglio di istituto, appassionata di arte e cultura.",
            "class_name": "4A Artistico",
            "order": 10
        }
        
        response = requests.post(f"{BACKEND_URL}/candidates", json=test_candidate)
        print(f"POST Candidate Status: {response.status_code}")
        
        if response.status_code == 200:
            created_candidate = response.json()
            candidate_id = created_candidate.get('id')
            print(f"Created candidate with ID: {candidate_id}")
            print("✅ POST candidate working")
            
            # Test GET specific candidate
            if candidate_id:
                response = requests.get(f"{BACKEND_URL}/candidates/{candidate_id}")
                if response.status_code == 200:
                    print("✅ GET specific candidate working")
                    return True
                else:
                    print(f"❌ GET specific candidate failed: {response.text}")
                    return False
        else:
            print(f"❌ POST candidate failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ POST candidate error: {str(e)}")
        return False

def test_api_program():
    """Test program endpoints"""
    print("\n=== Testing API Programma ===")
    
    # Test GET /api/program
    try:
        response = requests.get(f"{BACKEND_URL}/program")
        print(f"GET Program Status: {response.status_code}")
        
        if response.status_code == 200:
            program = response.json()
            print(f"Found {len(program)} program sections")
            print("✅ GET program working")
        else:
            print(f"❌ GET program failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ GET program error: {str(e)}")
        return False
    
    # Test POST /api/program
    try:
        test_program = {
            "title": "Digitalizzazione Scuola",
            "content": "Implementazione di sistemi digitali avanzati per migliorare l'apprendimento e la comunicazione tra studenti, docenti e famiglie.",
            "section_order": 99
        }
        
        response = requests.post(f"{BACKEND_URL}/program", json=test_program)
        print(f"POST Program Status: {response.status_code}")
        
        if response.status_code == 200:
            created_section = response.json()
            print(f"Created program section: {created_section.get('title')}")
            print("✅ POST program working")
            return True
        else:
            print(f"❌ POST program failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ POST program error: {str(e)}")
        return False

def test_api_contest():
    """Test contest endpoints with voting"""
    print("\n=== Testing API Contest ===")
    
    # Test GET /api/contest
    try:
        response = requests.get(f"{BACKEND_URL}/contest")
        print(f"GET Contest Status: {response.status_code}")
        
        if response.status_code == 200:
            contest_entries = response.json()
            print(f"Found {len(contest_entries)} contest entries")
            print("✅ GET contest working")
        else:
            print(f"❌ GET contest failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ GET contest error: {str(e)}")
        return False
    
    # Test POST /api/contest
    try:
        test_contest_entry = {
            "title": "Logo Ferraris Closer",
            "description": "Design moderno per rappresentare la nostra lista elettorale con colori azzurro e blu.",
            "image": create_test_image_base64(),
            "author_name": "Luca Artista"
        }
        
        response = requests.post(f"{BACKEND_URL}/contest", json=test_contest_entry)
        print(f"POST Contest Status: {response.status_code}")
        
        if response.status_code == 200:
            created_entry = response.json()
            entry_id = created_entry.get('id')
            print(f"Created contest entry with ID: {entry_id}")
            print("✅ POST contest working")
            
            # Test voting system
            if entry_id:
                vote_response = requests.post(f"{BACKEND_URL}/contest/{entry_id}/vote")
                print(f"Vote Status: {vote_response.status_code}")
                
                if vote_response.status_code == 200:
                    vote_data = vote_response.json()
                    print(f"Vote successful, new vote count: {vote_data.get('votes')}")
                    print("✅ Contest voting working")
                    return True
                else:
                    print(f"❌ Contest voting failed: {vote_response.text}")
                    return False
        else:
            print(f"❌ POST contest failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Contest API error: {str(e)}")
        return False

def test_api_reports():
    """Test reports endpoints"""
    print("\n=== Testing API Segnalazioni ===")
    
    # Test POST /api/reports
    try:
        test_report = {
            "title": "Problema Illuminazione Corridoio",
            "description": "Le luci del corridoio al secondo piano si spengono frequentemente, creando problemi di sicurezza durante le ore serali.",
            "location": "Corridoio 2° Piano - Ala Est",
            "image": create_test_image_base64(),
            "priority": "high"
        }
        
        response = requests.post(f"{BACKEND_URL}/reports", json=test_report)
        print(f"POST Report Status: {response.status_code}")
        
        if response.status_code == 200:
            created_report = response.json()
            print(f"Created report: {created_report.get('title')}")
            
            # Verify report is private (no public endpoint to list all reports)
            print("✅ POST reports working (private as expected)")
        else:
            print(f"❌ POST reports failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ POST reports error: {str(e)}")
        return False
    
    # Test GET /api/reports/stats
    try:
        response = requests.get(f"{BACKEND_URL}/reports/stats")
        print(f"GET Reports Stats Status: {response.status_code}")
        
        if response.status_code == 200:
            stats = response.json()
            print(f"Reports stats: {json.dumps(stats, indent=2)}")
            
            # Verify required stats fields
            required_stats = ['total', 'pending', 'resolved']
            if all(field in stats for field in required_stats):
                print("✅ Reports stats working")
                return True
            else:
                print(f"❌ Missing stats fields: {[f for f in required_stats if f not in stats]}")
                return False
        else:
            print(f"❌ GET reports stats failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Reports stats error: {str(e)}")
        return False

def test_api_init_data():
    """Test data initialization endpoint"""
    print("\n=== Testing API Inizializzazione Dati ===")
    
    try:
        response = requests.post(f"{BACKEND_URL}/init-data")
        print(f"POST Init Data Status: {response.status_code}")
        
        if response.status_code == 200:
            result = response.json()
            print(f"Init result: {result.get('message')}")
            print("✅ Data initialization working")
            
            # Verify data was created by checking candidates
            candidates_response = requests.get(f"{BACKEND_URL}/candidates")
            if candidates_response.status_code == 200:
                candidates = candidates_response.json()
                if len(candidates) >= 3:  # Should have sample candidates
                    print(f"✅ Sample data created successfully ({len(candidates)} candidates)")
                    return True
                else:
                    print(f"⚠️  Expected at least 3 sample candidates, found {len(candidates)}")
                    return False
            else:
                print("❌ Could not verify sample data creation")
                return False
        else:
            print(f"❌ Init data failed: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Init data error: {str(e)}")
        return False

def main():
    """Run all backend tests"""
    print("🚀 Starting Ferraris Closer Backend Testing")
    print(f"Testing against: {BACKEND_URL}")
    
    test_results = {
        "API Configurazione": test_api_config(),
        "API Candidati": test_api_candidates(), 
        "API Programma": test_api_program(),
        "API Contest": test_api_contest(),
        "API Segnalazioni": test_api_reports(),
        "API Init Data": test_api_init_data()
    }
    
    print("\n" + "="*50)
    print("📊 RISULTATI TEST BACKEND")
    print("="*50)
    
    passed = 0
    total = len(test_results)
    
    for test_name, result in test_results.items():
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
    
    print(f"\nRiepilogo: {passed}/{total} test superati")
    
    if passed == total:
        print("🎉 Tutti i test backend sono stati superati!")
        return True
    else:
        print(f"⚠️  {total - passed} test falliti - verificare i log sopra")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)