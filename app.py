import json
import os
import threading
from datetime import datetime, timedelta, timezone
import requests
from dotenv import load_dotenv
from flask import Flask, abort, jsonify, request, send_from_directory

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
load_dotenv(os.path.join(BASE_DIR, '.env'))

app = Flask(__name__, static_folder=None)
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0

RSVP_FILE = os.path.join(BASE_DIR, 'rsvp_responses.json')
RSVP_LOCK = threading.Lock()
IST = timezone(timedelta(hours=5, minutes=30))


def get_google_sheet_webhook_url():
    return os.environ.get('GOOGLE_SHEET_WEBHOOK_URL', '').strip()


def load_rsvp_entries():
    if not os.path.exists(RSVP_FILE):
        return []
    try:
        with open(RSVP_FILE, 'r', encoding='utf-8') as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except (OSError, json.JSONDecodeError):
        return []


def save_rsvp_entries(entries):
    with open(RSVP_FILE, 'w', encoding='utf-8') as f:
        json.dump(entries, f, ensure_ascii=False, indent=2)


def push_to_google_sheet(entry):
    webhook_url = get_google_sheet_webhook_url()
    if not webhook_url:
        return False, 'webhook_not_configured'

    payload = {
        'submitted_at': entry['submitted_at_ist'],
        'name': entry['name'],
        'guests': entry['guests'],
        'message': entry['message'],
    }
    try:
        resp = requests.post(webhook_url, json=payload, timeout=10, allow_redirects=True)
        if resp.status_code >= 400:
            return False, f'http_{resp.status_code}'
        return True, None
    except requests.RequestException as exc:
        return False, str(exc)


@app.after_request
def add_no_cache_headers(response):
    response.headers['Cache-Control'] = 'no-store, no-cache, must-revalidate, max-age=0'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response


@app.route('/')
def index():
    return send_from_directory('.', 'index.html')


@app.route('/api/rsvp', methods=['GET', 'POST'])
def handle_rsvp():
    if request.method == 'GET':
        with RSVP_LOCK:
            entries = load_rsvp_entries()
        attending_entries = [e for e in entries if e.get('attendance') == 'attending']
        total_guests = sum(int(e.get('guests') or 0) for e in attending_entries)
        return jsonify({
            'ok': True,
            'google_sheet_configured': bool(get_google_sheet_webhook_url()),
            'total_responses': len(entries),
            'attending_families': len(attending_entries),
            'total_guests': total_guests,
            'responses': entries,
        })

    payload = request.get_json(silent=True) or {}
    name = str(payload.get('name', '')).strip()[:120]
    phone = str(payload.get('phone', '')).strip()[:30]
    attendance = str(payload.get('attendance', 'attending')).strip()
    message = str(payload.get('message', '')).strip()[:400]

    if not name:
        return jsonify({'ok': False, 'error': 'કૃપા કરીને આપનું શુભ નામ દાખલ કરો.'}), 400

    if attendance not in ('attending', 'declined'):
        attendance = 'attending'

    try:
        guests = int(payload.get('guests', 1))
    except (TypeError, ValueError):
        guests = 1
    guests = max(1, min(guests, 50)) if attendance == 'attending' else 0

    raw_events = payload.get('events', [])
    events = [str(ev).strip()[:80] for ev in raw_events if str(ev).strip()] if (isinstance(raw_events, list) and attendance == 'attending') else []

    now_utc = datetime.now(timezone.utc)
    now_ist = now_utc.astimezone(IST)

    entry = {
        'id': now_utc.strftime('%Y%m%d%H%M%S%f'),
        'name': name,
        'phone': phone,
        'attendance': attendance,
        'guests': guests,
        'events': events,
        'message': message,
        'submitted_at': now_utc.isoformat(),
        'submitted_at_ist': now_ist.strftime('%d/%m/%Y %I:%M:%S %p IST'),
    }

    synced, sync_error = push_to_google_sheet(entry)
    entry['synced_to_sheet'] = synced
    if sync_error and sync_error != 'webhook_not_configured':
        entry['sheet_sync_error'] = sync_error

    with RSVP_LOCK:
        entries = load_rsvp_entries()
        entries.append(entry)
        save_rsvp_entries(entries)

    return jsonify({
        'ok': True,
        'sheet_configured': bool(get_google_sheet_webhook_url()),
        'synced_to_sheet': synced,
        'sheet_sync_error': sync_error if (sync_error and sync_error != 'webhook_not_configured') else None,
        'message': 'આપની શુભ ઉપસ્થિતિ સફળતાપૂર્વક નોંધાઈ ગઈ છે.',
        'entry': entry,
    }), 201


@app.route('/<path:path>')
def static_files(path):
    normalized = path.replace('\\', '/').lstrip('/')
    blocked_names = {'rsvp_responses.json', 'google_apps_script.js', '.env', '.env.example'}
    if (
        normalized in blocked_names
        or normalized.endswith('.py')
        or normalized.startswith('.')
    ):
        abort(404)
    return send_from_directory('.', path)

if __name__ == '__main__':
    print("🏰 Royal Indian Heritage Wedding Invitation running on Flask at http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=False)

