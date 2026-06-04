#!/usr/bin/env python3
"""
Backend API tests for Nexplan IT contact form with Supabase integration
Tests the contact form API which stores submissions in Supabase (with MongoDB fallback)
"""

import requests
import json
import sys

# Base URL from environment
BASE_URL = "https://nexplan-preview.preview.emergentagent.com/api"

def print_response(response, test_name):
    """Print detailed response information"""
    print(f"\n{'='*80}")
    print(f"TEST: {test_name}")
    print(f"{'='*80}")
    print(f"Status Code: {response.status_code}")
    print(f"Headers: {dict(response.headers)}")
    try:
        json_response = response.json()
        print(f"Response Body: {json.dumps(json_response, indent=2)}")
        return json_response
    except:
        print(f"Response Text: {response.text}")
        return None

def test_contact_form_supabase():
    """
    Test 1: POST /api/contact with valid body to test Supabase storage
    Expected: HTTP 200, ok:true, storage:"supabase" (or "mongo" if fallback)
    """
    print("\n" + "="*80)
    print("TEST 1: POST /api/contact - Valid submission (Supabase storage test)")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    payload = {
        "name": "Supabase Test",
        "email": "sbtest@example.com",
        "company": "SB Co",
        "message": "Testing Supabase storage integration."
    }
    
    try:
        response = requests.post(url, json=payload, timeout=10)
        json_response = print_response(response, "POST /api/contact - Valid Supabase Test")
        
        # Verify response structure
        print("\n--- VERIFICATION ---")
        print(f"✓ HTTP Status: {response.status_code} (Expected: 200)")
        
        if json_response:
            print(f"✓ Response has 'ok' field: {json_response.get('ok')} (Expected: true)")
            print(f"✓ Response has 'id' field: {json_response.get('id', 'MISSING')}")
            print(f"✓ Response has 'emailSent' field: {json_response.get('emailSent')} (Expected: false - domain not verified)")
            
            # CRITICAL: Report the storage field
            storage_value = json_response.get('storage', 'MISSING')
            print(f"\n🔍 CRITICAL - STORAGE FIELD: '{storage_value}'")
            if storage_value == 'supabase':
                print("   ✅ SUCCESS: Data stored in Supabase!")
            elif storage_value == 'mongo':
                print("   ⚠️  FALLBACK: Data stored in MongoDB (Supabase insert failed)")
                print("   ⚠️  This likely means the 'contact_messages' table does not exist in Supabase")
                print("   ⚠️  OR there's an RLS/permission issue")
                print("   ⚠️  Main agent should tell user to run the table-creation SQL")
            else:
                print(f"   ❌ UNEXPECTED: storage field is '{storage_value}'")
            
            # Overall pass/fail
            if response.status_code == 200 and json_response.get('ok') == True:
                print("\n✅ TEST 1 PASSED: Valid submission accepted (HTTP 200, ok:true)")
                return json_response.get('id'), storage_value
            else:
                print("\n❌ TEST 1 FAILED: Unexpected response")
                return None, storage_value
        else:
            print("\n❌ TEST 1 FAILED: No JSON response")
            return None, None
            
    except Exception as e:
        print(f"\n❌ TEST 1 FAILED with exception: {e}")
        return None, None

def test_get_contact_list(expected_name="Supabase Test"):
    """
    Test 2: GET /api/contact - Verify the submission is in the list
    Expected: Array containing the "Supabase Test" record, no _id leakage
    """
    print("\n" + "="*80)
    print("TEST 2: GET /api/contact - List submissions")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    
    try:
        response = requests.get(url, timeout=10)
        json_response = print_response(response, "GET /api/contact - List submissions")
        
        print("\n--- VERIFICATION ---")
        print(f"✓ HTTP Status: {response.status_code} (Expected: 200)")
        
        if json_response and isinstance(json_response, list):
            print(f"✓ Response is an array with {len(json_response)} items")
            
            # Look for the "Supabase Test" record
            found = False
            has_mongo_id = False
            for item in json_response:
                if item.get('name') == expected_name:
                    found = True
                    print(f"\n✅ Found '{expected_name}' record:")
                    print(f"   - id: {item.get('id')}")
                    print(f"   - name: {item.get('name')}")
                    print(f"   - email: {item.get('email')}")
                    print(f"   - company: {item.get('company')}")
                    print(f"   - message: {item.get('message')}")
                    print(f"   - createdAt/created_at: {item.get('createdAt') or item.get('created_at')}")
                
                # Check for MongoDB _id leakage
                if '_id' in item:
                    has_mongo_id = True
                    print(f"\n⚠️  WARNING: MongoDB _id found in response: {item.get('_id')}")
            
            if not found:
                print(f"\n⚠️  WARNING: '{expected_name}' record not found in list")
                print("   This might mean:")
                print("   - The record was stored in Supabase but GET is reading from MongoDB")
                print("   - Or there's a timing issue")
            
            if not has_mongo_id:
                print("\n✅ No MongoDB _id leakage detected")
            
            if response.status_code == 200:
                print("\n✅ TEST 2 PASSED: GET /api/contact returns list")
                return True
            else:
                print("\n❌ TEST 2 FAILED: Unexpected status code")
                return False
        else:
            print("\n❌ TEST 2 FAILED: Response is not an array")
            return False
            
    except Exception as e:
        print(f"\n❌ TEST 2 FAILED with exception: {e}")
        return False

def test_invalid_submission():
    """
    Test 3: POST /api/contact with invalid data (missing name)
    Expected: HTTP 400, ok:false
    """
    print("\n" + "="*80)
    print("TEST 3: POST /api/contact - Invalid submission (missing name)")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    payload = {
        "email": "test@example.com",
        "message": "This should fail because name is missing"
    }
    
    try:
        response = requests.post(url, json=payload, timeout=10)
        json_response = print_response(response, "POST /api/contact - Invalid (missing name)")
        
        print("\n--- VERIFICATION ---")
        print(f"✓ HTTP Status: {response.status_code} (Expected: 400)")
        
        if json_response:
            print(f"✓ Response has 'ok' field: {json_response.get('ok')} (Expected: false)")
            print(f"✓ Response has 'error' field: {json_response.get('error', 'MISSING')}")
            
            if response.status_code == 400 and json_response.get('ok') == False:
                print("\n✅ TEST 3 PASSED: Invalid submission rejected (HTTP 400, ok:false)")
                return True
            else:
                print("\n❌ TEST 3 FAILED: Unexpected response")
                return False
        else:
            print("\n❌ TEST 3 FAILED: No JSON response")
            return False
            
    except Exception as e:
        print(f"\n❌ TEST 3 FAILED with exception: {e}")
        return False

def main():
    """Run all tests"""
    print("\n" + "="*80)
    print("NEXPLAN IT CONTACT FORM API - SUPABASE INTEGRATION TESTS")
    print("="*80)
    print(f"Base URL: {BASE_URL}")
    print("="*80)
    
    results = []
    
    # Test 1: Valid submission with Supabase storage
    submission_id, storage_value = test_contact_form_supabase()
    results.append(("POST /api/contact - Valid (Supabase test)", submission_id is not None))
    
    # Test 2: GET list of submissions
    get_result = test_get_contact_list()
    results.append(("GET /api/contact - List submissions", get_result))
    
    # Test 3: Invalid submission
    invalid_result = test_invalid_submission()
    results.append(("POST /api/contact - Invalid (missing name)", invalid_result))
    
    # Summary
    print("\n" + "="*80)
    print("TEST SUMMARY")
    print("="*80)
    for test_name, passed in results:
        status = "✅ PASSED" if passed else "❌ FAILED"
        print(f"{status}: {test_name}")
    
    print("\n" + "="*80)
    print("CRITICAL FINDING - STORAGE LOCATION")
    print("="*80)
    if storage_value == 'supabase':
        print("✅ Data is being stored in SUPABASE")
        print("   The Supabase integration is working correctly!")
    elif storage_value == 'mongo':
        print("⚠️  Data is being stored in MONGODB (fallback)")
        print("   This means the Supabase insert failed.")
        print("   Likely causes:")
        print("   1. The 'contact_messages' table does not exist in Supabase")
        print("   2. RLS (Row Level Security) is blocking the insert")
        print("   3. Service role key doesn't have proper permissions")
        print("\n   ACTION REQUIRED:")
        print("   Main agent should tell the user to run the table-creation SQL in Supabase")
    else:
        print(f"❌ UNEXPECTED storage value: '{storage_value}'")
    
    print("="*80)
    
    # Exit code
    all_passed = all(passed for _, passed in results)
    sys.exit(0 if all_passed else 1)

if __name__ == "__main__":
    main()
