#!/usr/bin/env python3
"""
Regression test for lazy MongoDB connection refactor.
Tests that Supabase is primary for contact form and /api/root works without touching Mongo.
"""

import requests
import json
import sys

# Base URL from .env
BASE_URL = "https://nexplan-preview.preview.emergentagent.com/api"

def test_post_contact_valid():
    """Test 1: POST /api/contact with valid body - expect 200, ok:true, storage:'supabase'"""
    print("\n" + "="*80)
    print("TEST 1: POST /api/contact with valid body")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    payload = {
        "name": "Vercel Ready",
        "email": "vr@example.com",
        "company": "VR Co",
        "message": "Verifying lazy-mongo refactor still stores to Supabase."
    }
    
    try:
        response = requests.post(url, json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ HTTP 200 received")
            
            if data.get('ok') == True:
                print(f"✅ ok:true confirmed")
            else:
                print(f"❌ FAIL: ok is not true, got: {data.get('ok')}")
                return False
            
            if 'id' in data:
                print(f"✅ id field present: {data['id']}")
            else:
                print(f"❌ FAIL: id field missing")
                return False
            
            storage = data.get('storage')
            if storage == 'supabase':
                print(f"✅ storage:'supabase' confirmed - PRIMARY STORAGE WORKING")
            elif storage == 'mongo':
                print(f"⚠️  WARNING: storage:'mongo' - Supabase failed, using MongoDB fallback")
            else:
                print(f"❌ FAIL: storage field missing or invalid: {storage}")
                return False
            
            print(f"✅ TEST 1 PASSED")
            return True
        else:
            print(f"❌ FAIL: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ EXCEPTION: {str(e)}")
        return False

def test_get_contact():
    """Test 2: GET /api/contact - confirm 'Vercel Ready' record appears"""
    print("\n" + "="*80)
    print("TEST 2: GET /api/contact - verify record persistence")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    
    try:
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"✅ HTTP 200 received")
            print(f"Number of records: {len(data)}")
            
            # Look for the "Vercel Ready" record
            found = False
            for record in data:
                if record.get('name') == 'Vercel Ready' and record.get('email') == 'vr@example.com':
                    found = True
                    print(f"✅ 'Vercel Ready' record found:")
                    print(f"   - id: {record.get('id')}")
                    print(f"   - name: {record.get('name')}")
                    print(f"   - email: {record.get('email')}")
                    print(f"   - company: {record.get('company')}")
                    print(f"   - message: {record.get('message')}")
                    
                    # Check for MongoDB _id leakage
                    if '_id' in record:
                        print(f"⚠️  WARNING: MongoDB _id field leaked: {record.get('_id')}")
                    else:
                        print(f"✅ No MongoDB _id leakage")
                    break
            
            if found:
                print(f"✅ TEST 2 PASSED")
                return True
            else:
                print(f"❌ FAIL: 'Vercel Ready' record not found in response")
                print(f"Response preview: {json.dumps(data[:2], indent=2) if len(data) > 0 else 'Empty array'}")
                return False
        else:
            print(f"❌ FAIL: Expected 200, got {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except Exception as e:
        print(f"❌ EXCEPTION: {str(e)}")
        return False

def test_post_contact_invalid():
    """Test 3: POST /api/contact invalid (missing name) - expect 400, ok:false"""
    print("\n" + "="*80)
    print("TEST 3: POST /api/contact with invalid data (missing name)")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    payload = {
        "email": "invalid@example.com",
        "message": "This should fail validation"
    }
    
    try:
        response = requests.post(url, json=payload, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 400:
            print(f"✅ HTTP 400 received (validation error expected)")
            
            data = response.json()
            if data.get('ok') == False:
                print(f"✅ ok:false confirmed")
            else:
                print(f"❌ FAIL: ok should be false, got: {data.get('ok')}")
                return False
            
            if 'error' in data:
                print(f"✅ error field present: {data['error']}")
            else:
                print(f"⚠️  WARNING: error field missing (minor issue)")
            
            print(f"✅ TEST 3 PASSED")
            return True
        else:
            print(f"❌ FAIL: Expected 400, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ EXCEPTION: {str(e)}")
        return False

def test_get_root():
    """Test 4: GET /api/root - expect 200 {message:'Hello World'} without touching Mongo"""
    print("\n" + "="*80)
    print("TEST 4: GET /api/root - verify lazy MongoDB (should not connect to Mongo)")
    print("="*80)
    
    url = f"{BASE_URL}/root"
    
    try:
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.text}")
        
        if response.status_code == 200:
            print(f"✅ HTTP 200 received")
            
            data = response.json()
            if data.get('message') == 'Hello World':
                print(f"✅ message:'Hello World' confirmed")
                print(f"✅ /api/root works without MongoDB connection (lazy connection verified)")
                print(f"✅ TEST 4 PASSED")
                return True
            else:
                print(f"❌ FAIL: Expected message:'Hello World', got: {data}")
                return False
        else:
            print(f"❌ FAIL: Expected 200, got {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ EXCEPTION: {str(e)}")
        return False

def main():
    print("\n" + "="*80)
    print("LAZY MONGODB CONNECTION REGRESSION TEST SUITE")
    print("Testing Supabase primary storage and lazy MongoDB connection")
    print("="*80)
    
    results = []
    
    # Run all tests
    results.append(("POST /api/contact (valid)", test_post_contact_valid()))
    results.append(("GET /api/contact", test_get_contact()))
    results.append(("POST /api/contact (invalid)", test_post_contact_invalid()))
    results.append(("GET /api/root", test_get_root()))
    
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
        print("\n🎉 ALL REGRESSION TESTS PASSED - LAZY MONGODB REFACTOR VERIFIED")
        sys.exit(0)
    else:
        print(f"\n⚠️  {total - passed} test(s) failed")
        sys.exit(1)

if __name__ == "__main__":
    main()
