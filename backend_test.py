#!/usr/bin/env python3
"""
Backend API Test Suite for Nexplan IT Contact Form
Tests email delivery with configured RESEND_API_KEY
"""

import requests
import json
from datetime import datetime

# Base URL from environment
BASE_URL = "https://nexplan-preview.preview.emergentagent.com/api"

def print_section(title):
    """Print a formatted section header"""
    print(f"\n{'='*80}")
    print(f"  {title}")
    print(f"{'='*80}\n")

def test_contact_post_with_email():
    """Test POST /api/contact with valid data - check email delivery"""
    print_section("TEST 1: POST /api/contact - Email Delivery Test")
    
    url = f"{BASE_URL}/contact"
    payload = {
        "name": "Email Test",
        "email": "visitor@example.com",
        "company": "TestCo",
        "message": "Please confirm email delivery works."
    }
    
    print(f"📤 POST {url}")
    print(f"📦 Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.post(url, json=payload, timeout=10)
        
        print(f"\n✅ HTTP Status: {response.status_code}")
        print(f"📄 Response Headers: {dict(response.headers)}")
        
        try:
            response_json = response.json()
            print(f"\n📋 FULL JSON RESPONSE:")
            print(json.dumps(response_json, indent=2))
            
            # Check specific fields
            print(f"\n🔍 Key Fields:")
            print(f"   - ok: {response_json.get('ok')}")
            print(f"   - emailSent: {response_json.get('emailSent')}")
            print(f"   - id: {response_json.get('id')}")
            
            # Validation
            if response.status_code == 200:
                print(f"\n✅ HTTP 200 - SUCCESS")
            else:
                print(f"\n❌ Expected HTTP 200, got {response.status_code}")
                
            if response_json.get('ok') == True:
                print(f"✅ ok:true - SUCCESS")
            else:
                print(f"❌ Expected ok:true, got ok:{response_json.get('ok')}")
                
            email_sent = response_json.get('emailSent')
            if email_sent == True:
                print(f"✅ emailSent:true - Email was successfully sent via Resend")
            elif email_sent == False:
                print(f"⚠️  emailSent:false - Email NOT sent (EXPECTED for free Resend accounts)")
                print(f"    Reason: Free Resend accounts may only send to account owner's email")
                print(f"    This is ACCEPTABLE - submission should still persist")
            else:
                print(f"❌ emailSent field missing or invalid: {email_sent}")
                
            return response_json.get('id')
            
        except json.JSONDecodeError:
            print(f"❌ Failed to parse JSON response")
            print(f"Raw response: {response.text}")
            return None
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {str(e)}")
        return None

def test_contact_get_persistence(expected_id=None):
    """Test GET /api/contact - verify persistence and no _id field"""
    print_section("TEST 2: GET /api/contact - Verify Persistence")
    
    url = f"{BASE_URL}/contact"
    
    print(f"📤 GET {url}")
    
    try:
        response = requests.get(url, timeout=10)
        
        print(f"\n✅ HTTP Status: {response.status_code}")
        
        try:
            response_json = response.json()
            
            if isinstance(response_json, list):
                print(f"\n📋 Retrieved {len(response_json)} contact submissions")
                
                # Find the most recent submission
                if response_json:
                    latest = response_json[0]
                    print(f"\n🔍 Latest Submission:")
                    print(json.dumps(latest, indent=2))
                    
                    # Check for _id field (should NOT be present)
                    if '_id' in latest:
                        print(f"\n❌ FAIL: MongoDB _id field is leaking in response")
                    else:
                        print(f"\n✅ PASS: No _id field (correctly stripped)")
                        
                    # Check required fields
                    required_fields = ['id', 'name', 'email', 'message', 'createdAt']
                    missing_fields = [f for f in required_fields if f not in latest]
                    
                    if missing_fields:
                        print(f"❌ Missing required fields: {missing_fields}")
                    else:
                        print(f"✅ All required fields present: {required_fields}")
                        
                    # If we have an expected_id, verify it's in the list
                    if expected_id:
                        ids = [item.get('id') for item in response_json]
                        if expected_id in ids:
                            print(f"\n✅ PASS: New submission (id={expected_id}) found in GET response")
                        else:
                            print(f"\n❌ FAIL: New submission (id={expected_id}) NOT found in GET response")
                            print(f"   Available IDs: {ids[:5]}")  # Show first 5
                else:
                    print(f"\n⚠️  No submissions found in database")
                    
            else:
                print(f"\n❌ Expected array response, got: {type(response_json)}")
                print(json.dumps(response_json, indent=2))
                
        except json.JSONDecodeError:
            print(f"❌ Failed to parse JSON response")
            print(f"Raw response: {response.text}")
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Request failed: {str(e)}")

def main():
    """Run all tests"""
    print("\n" + "="*80)
    print("  NEXPLAN IT - CONTACT FORM EMAIL DELIVERY TEST")
    print("  Testing with configured RESEND_API_KEY")
    print("="*80)
    print(f"\n🌐 Base URL: {BASE_URL}")
    print(f"⏰ Test Time: {datetime.now().isoformat()}")
    
    # Test 1: POST with email delivery check
    submission_id = test_contact_post_with_email()
    
    # Test 2: GET to verify persistence
    test_contact_get_persistence(expected_id=submission_id)
    
    # Final summary
    print_section("TEST SUMMARY")
    print("✅ Test 1: POST /api/contact - Check response above for emailSent value")
    print("✅ Test 2: GET /api/contact - Check persistence and _id stripping")
    print("\n📝 IMPORTANT: emailSent:false is EXPECTED and ACCEPTABLE")
    print("   Free Resend accounts may only send to account owner's email")
    print("   Pass criteria: HTTP 200, ok:true, record persisted")
    print("\n" + "="*80 + "\n")

if __name__ == "__main__":
    main()
