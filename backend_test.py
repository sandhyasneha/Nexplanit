#!/usr/bin/env python3
"""
Backend API Test Suite for Nexplan IT Contact Form
Tests POST /api/contact and GET /api/contact with Supabase storage
"""

import requests
import json
import sys

BASE_URL = "https://nexplan-preview.preview.emergentagent.com/api"

def test_post_contact_supabase():
    """
    Test POST /api/contact with valid payload.
    CRITICAL: Verify storage='supabase' now that table exists.
    """
    print("\n" + "="*80)
    print("TEST 1: POST /api/contact - Supabase Storage Verification")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    payload = {
        "name": "Supabase Live",
        "email": "sblive@example.com",
        "company": "Live Co",
        "message": "Confirming Supabase storage is now active."
    }
    
    try:
        print(f"\n📤 Sending POST request to: {url}")
        print(f"📦 Payload: {json.dumps(payload, indent=2)}")
        
        response = requests.post(url, json=payload, timeout=10)
        
        print(f"\n📥 HTTP Status: {response.status_code}")
        print(f"📄 Response Headers: {dict(response.headers)}")
        
        try:
            response_json = response.json()
            print(f"\n✅ FULL JSON RESPONSE:")
            print(json.dumps(response_json, indent=2))
            
            # Critical checks
            print(f"\n🔍 CRITICAL FIELD CHECKS:")
            print(f"   - HTTP Status: {response.status_code} (expected: 200)")
            print(f"   - ok: {response_json.get('ok')} (expected: true)")
            print(f"   - id: {response_json.get('id')} (expected: UUID)")
            print(f"   - emailSent: {response_json.get('emailSent')} (expected: false - domain not verified)")
            print(f"   - storage: {response_json.get('storage')} (expected: 'supabase' ⚠️)")
            
            if response.status_code == 200:
                if response_json.get('storage') == 'supabase':
                    print(f"\n✅ TEST PASSED: storage='supabase' - Supabase table is working!")
                    return True, response_json
                else:
                    print(f"\n❌ TEST FAILED: storage='{response_json.get('storage')}' (expected 'supabase')")
                    print(f"⚠️  This means Supabase insert failed and fell back to MongoDB.")
                    print(f"⚠️  Check server logs for Supabase error details.")
                    return False, response_json
            else:
                print(f"\n❌ TEST FAILED: Expected HTTP 200, got {response.status_code}")
                return False, response_json
                
        except json.JSONDecodeError as e:
            print(f"\n❌ Failed to parse JSON response: {e}")
            print(f"Raw response: {response.text}")
            return False, None
            
    except requests.exceptions.RequestException as e:
        print(f"\n❌ Request failed: {e}")
        return False, None


def test_get_contact_supabase():
    """
    Test GET /api/contact to verify the new record appears.
    CRITICAL: Confirm it reads from Supabase with created_at field.
    """
    print("\n" + "="*80)
    print("TEST 2: GET /api/contact - Verify Supabase Record")
    print("="*80)
    
    url = f"{BASE_URL}/contact"
    
    try:
        print(f"\n📤 Sending GET request to: {url}")
        
        response = requests.get(url, timeout=10)
        
        print(f"\n📥 HTTP Status: {response.status_code}")
        
        try:
            response_json = response.json()
            
            if response.status_code == 200:
                print(f"\n✅ HTTP 200 - Retrieved {len(response_json)} contact submissions")
                
                # Find the "Supabase Live" record
                supabase_live_record = None
                for record in response_json:
                    if record.get('name') == 'Supabase Live':
                        supabase_live_record = record
                        break
                
                if supabase_live_record:
                    print(f"\n✅ FOUND 'Supabase Live' record:")
                    print(json.dumps(supabase_live_record, indent=2))
                    
                    # Check for Supabase fields
                    print(f"\n🔍 FIELD VERIFICATION:")
                    print(f"   - id: {supabase_live_record.get('id')} ✓")
                    print(f"   - name: {supabase_live_record.get('name')} ✓")
                    print(f"   - email: {supabase_live_record.get('email')} ✓")
                    print(f"   - company: {supabase_live_record.get('company')} ✓")
                    print(f"   - message: {supabase_live_record.get('message')} ✓")
                    
                    # Critical: Check for created_at (Supabase) vs createdAt (MongoDB)
                    has_created_at = 'created_at' in supabase_live_record
                    has_createdAt = 'createdAt' in supabase_live_record
                    has_mongo_id = '_id' in supabase_live_record
                    
                    print(f"   - created_at (Supabase): {supabase_live_record.get('created_at')} {'✓' if has_created_at else '❌'}")
                    print(f"   - createdAt (MongoDB): {supabase_live_record.get('createdAt')} {'(not present - good)' if not has_createdAt else '⚠️ MongoDB field'}")
                    print(f"   - _id (MongoDB): {'❌ LEAKED' if has_mongo_id else '✓ Not present (good)'}")
                    
                    if has_created_at and not has_mongo_id:
                        print(f"\n✅ TEST PASSED: Record has Supabase structure (created_at field, no _id)")
                        return True
                    elif has_createdAt:
                        print(f"\n⚠️  WARNING: Record has MongoDB structure (createdAt field) - may be reading from MongoDB fallback")
                        return False
                    else:
                        print(f"\n❌ TEST FAILED: Record structure unclear")
                        return False
                else:
                    print(f"\n⚠️  'Supabase Live' record not found in response")
                    print(f"📄 All records:")
                    print(json.dumps(response_json, indent=2))
                    return False
            else:
                print(f"\n❌ TEST FAILED: Expected HTTP 200, got {response.status_code}")
                print(f"Response: {response.text}")
                return False
                
        except json.JSONDecodeError as e:
            print(f"\n❌ Failed to parse JSON response: {e}")
            print(f"Raw response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"\n❌ Request failed: {e}")
        return False


def main():
    print("\n" + "="*80)
    print("🧪 NEXPLAN IT CONTACT FORM - SUPABASE INTEGRATION TEST")
    print("="*80)
    print(f"Base URL: {BASE_URL}")
    print(f"Testing: POST /api/contact and GET /api/contact")
    print(f"Expected: storage='supabase' (table now exists)")
    
    # Test 1: POST /api/contact
    test1_passed, post_response = test_post_contact_supabase()
    
    # Test 2: GET /api/contact
    test2_passed = test_get_contact_supabase()
    
    # Summary
    print("\n" + "="*80)
    print("📊 TEST SUMMARY")
    print("="*80)
    print(f"Test 1 - POST /api/contact: {'✅ PASSED' if test1_passed else '❌ FAILED'}")
    print(f"Test 2 - GET /api/contact: {'✅ PASSED' if test2_passed else '❌ FAILED'}")
    
    if test1_passed and test2_passed:
        print(f"\n🎉 ALL TESTS PASSED - Supabase integration is working!")
        sys.exit(0)
    else:
        print(f"\n⚠️  SOME TESTS FAILED - Check details above")
        if post_response and post_response.get('storage') == 'mongo':
            print(f"\n🔍 DIAGNOSTIC: storage='mongo' indicates Supabase insert failed.")
            print(f"   Possible causes:")
            print(f"   1. Table 'contact_messages' doesn't exist in Supabase")
            print(f"   2. RLS policies blocking insert")
            print(f"   3. Service role key lacks permissions")
            print(f"   4. Column mismatch (check table schema)")
            print(f"\n   ACTION: Check Next.js server logs for Supabase error details:")
            print(f"   sudo supervisorctl tail -f nextjs")
        sys.exit(1)


if __name__ == "__main__":
    main()
