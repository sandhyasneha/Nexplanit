#!/usr/bin/env python3
"""
Backend API Tests for Nexplan IT Website
Tests the /api/contact endpoint and existing endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Base URL from .env: NEXT_PUBLIC_BASE_URL
BASE_URL = "https://nexplan-preview.preview.emergentagent.com/api"

def print_test_header(test_name):
    print(f"\n{'='*80}")
    print(f"TEST: {test_name}")
    print(f"{'='*80}")

def print_result(passed, message):
    status = "✅ PASS" if passed else "❌ FAIL"
    print(f"{status}: {message}")
    return passed

def test_post_contact_valid():
    """Test POST /api/contact with valid data"""
    print_test_header("POST /api/contact - Valid Submission")
    
    payload = {
        "name": "Jane Doe",
        "email": "jane@acme.com",
        "company": "Acme",
        "message": "We need enterprise cloud help."
    }
    
    try:
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        # Check response structure
        if not data.get('ok'):
            return print_result(False, f"Expected ok:true, got {data}")
        
        if 'id' not in data:
            return print_result(False, "Missing 'id' field in response")
        
        # Verify id is a UUID string (basic check)
        submission_id = data['id']
        if not isinstance(submission_id, str) or len(submission_id) < 32:
            return print_result(False, f"Invalid UUID format: {submission_id}")
        
        # Check emailSent is false (no RESEND_API_KEY configured)
        if data.get('emailSent') is not False:
            return print_result(False, f"Expected emailSent:false, got {data.get('emailSent')}")
        
        print(f"✓ Submission ID: {submission_id}")
        print(f"✓ emailSent: {data.get('emailSent')}")
        
        # Store ID for persistence check
        global last_submission_id
        last_submission_id = submission_id
        
        return print_result(True, "Valid submission accepted correctly")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_get_contact_persistence():
    """Test GET /api/contact - verify persistence and no _id field"""
    print_test_header("GET /api/contact - Persistence Check")
    
    try:
        response = requests.get(f"{BASE_URL}/contact", timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not isinstance(data, list):
            return print_result(False, f"Expected array response, got {type(data)}")
        
        print(f"✓ Retrieved {len(data)} contact submissions")
        
        # Check if our submission exists
        if 'last_submission_id' not in globals():
            return print_result(False, "No submission ID from previous test")
        
        found = False
        for item in data:
            if item.get('id') == last_submission_id:
                found = True
                print(f"✓ Found submission: {item.get('name')} - {item.get('email')}")
                
                # Verify required fields
                required_fields = ['id', 'name', 'email', 'message', 'createdAt']
                for field in required_fields:
                    if field not in item:
                        return print_result(False, f"Missing required field: {field}")
                
                # Verify company field exists (even if empty)
                if 'company' not in item:
                    return print_result(False, "Missing 'company' field")
                
                # Check for MongoDB _id leakage
                if '_id' in item:
                    return print_result(False, "MongoDB _id field leaked in response!")
                
                print(f"✓ All required fields present: {', '.join(required_fields)}")
                print(f"✓ No MongoDB _id field present")
                break
        
        if not found:
            return print_result(False, f"Submission with ID {last_submission_id} not found in GET response")
        
        return print_result(True, "Persistence verified, no _id leakage")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_post_contact_missing_name():
    """Test POST /api/contact - Missing name"""
    print_test_header("POST /api/contact - Invalid: Missing Name")
    
    payload = {
        "email": "a@b.com",
        "message": "hello there"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            return print_result(False, f"Expected status 400, got {response.status_code}")
        
        data = response.json()
        
        if data.get('ok') is not False:
            return print_result(False, f"Expected ok:false, got {data}")
        
        if 'error' not in data:
            return print_result(False, "Missing 'error' field in response")
        
        print(f"✓ Error message: {data['error']}")
        return print_result(True, "Missing name rejected correctly")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_post_contact_invalid_email():
    """Test POST /api/contact - Invalid email format"""
    print_test_header("POST /api/contact - Invalid: Bad Email Format")
    
    payload = {
        "name": "Bob",
        "email": "not-an-email",
        "message": "hello there"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            return print_result(False, f"Expected status 400, got {response.status_code}")
        
        data = response.json()
        
        if data.get('ok') is not False:
            return print_result(False, f"Expected ok:false, got {data}")
        
        if 'error' not in data:
            return print_result(False, "Missing 'error' field in response")
        
        print(f"✓ Error message: {data['error']}")
        return print_result(True, "Invalid email rejected correctly")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_post_contact_short_message():
    """Test POST /api/contact - Message too short (< 5 chars)"""
    print_test_header("POST /api/contact - Invalid: Short Message")
    
    payload = {
        "name": "Bob",
        "email": "a@b.com",
        "message": "hi"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/contact", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 400:
            return print_result(False, f"Expected status 400, got {response.status_code}")
        
        data = response.json()
        
        if data.get('ok') is not False:
            return print_result(False, f"Expected ok:false, got {data}")
        
        if 'error' not in data:
            return print_result(False, "Missing 'error' field in response")
        
        print(f"✓ Error message: {data['error']}")
        return print_result(True, "Short message rejected correctly")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_get_root():
    """Test GET /api/root - Regression test"""
    print_test_header("GET /api/root - Regression Test")
    
    try:
        response = requests.get(f"{BASE_URL}/root", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if data.get('message') != 'Hello World':
            return print_result(False, f"Expected message:'Hello World', got {data}")
        
        return print_result(True, "Root endpoint working correctly")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_post_status():
    """Test POST /api/status - Regression test"""
    print_test_header("POST /api/status - Regression Test")
    
    payload = {"client_name": "tester"}
    
    try:
        response = requests.post(f"{BASE_URL}/status", json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        # Check required fields
        if 'id' not in data:
            return print_result(False, "Missing 'id' field")
        
        if data.get('client_name') != 'tester':
            return print_result(False, f"Expected client_name:'tester', got {data.get('client_name')}")
        
        if 'timestamp' not in data:
            return print_result(False, "Missing 'timestamp' field")
        
        print(f"✓ Status ID: {data['id']}")
        print(f"✓ Client name: {data['client_name']}")
        print(f"✓ Timestamp: {data['timestamp']}")
        
        return print_result(True, "Status POST endpoint working correctly")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def test_get_status():
    """Test GET /api/status - Regression test"""
    print_test_header("GET /api/status - Regression Test")
    
    try:
        response = requests.get(f"{BASE_URL}/status", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text[:500]}")  # Limit output
        
        if response.status_code != 200:
            return print_result(False, f"Expected status 200, got {response.status_code}")
        
        data = response.json()
        
        if not isinstance(data, list):
            return print_result(False, f"Expected array response, got {type(data)}")
        
        print(f"✓ Retrieved {len(data)} status checks")
        
        # Check for _id leakage in any item
        for item in data:
            if '_id' in item:
                return print_result(False, "MongoDB _id field leaked in status response!")
        
        print(f"✓ No MongoDB _id field present in any item")
        
        return print_result(True, "Status GET endpoint working correctly, no _id leakage")
        
    except Exception as e:
        return print_result(False, f"Exception: {str(e)}")

def main():
    print("\n" + "="*80)
    print("NEXPLAN IT BACKEND API TEST SUITE")
    print(f"Base URL: {BASE_URL}")
    print(f"Test Time: {datetime.now().isoformat()}")
    print("="*80)
    
    results = []
    
    # Test 1: Valid contact submission
    results.append(("POST /api/contact (valid)", test_post_contact_valid()))
    
    # Test 2: Persistence check
    results.append(("GET /api/contact (persistence)", test_get_contact_persistence()))
    
    # Test 3-5: Invalid submissions
    results.append(("POST /api/contact (missing name)", test_post_contact_missing_name()))
    results.append(("POST /api/contact (invalid email)", test_post_contact_invalid_email()))
    results.append(("POST /api/contact (short message)", test_post_contact_short_message()))
    
    # Test 6-8: Regression tests
    results.append(("GET /api/root", test_get_root()))
    results.append(("POST /api/status", test_post_status()))
    results.append(("GET /api/status", test_get_status()))
    
    # Summary
    print("\n" + "="*80)
    print("TEST SUMMARY")
    print("="*80)
    
    passed = sum(1 for _, result in results if result)
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
    
    print(f"\nTotal: {passed}/{total} tests passed")
    
    if passed == total:
        print("\n🎉 ALL TESTS PASSED!")
        return 0
    else:
        print(f"\n⚠️  {total - passed} test(s) failed")
        return 1

if __name__ == "__main__":
    sys.exit(main())
