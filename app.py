import json
import os
import threading
from datetime import datetime, timezone
from flask import Flask, abort, jsonify, request, send_from_directory

app = Flask(__name__, static_folder='.', static_url_path='')
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RSVP_FILE = os.path.join(BASE_DIR, 'rsvp_responses.json')
RSVP_LOCK = threading.Lock()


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
    guests = max(1, min(guests, 20)) if attendance == 'attending' else 0

    raw_events = payload.get('events', [])
    events = [str(ev).strip()[:80] for ev in raw_events if str(ev).strip()] if (isinstance(raw_events, list) and attendance == 'attending') else []

    entry = {
        'id': datetime.now(timezone.utc).strftime('%Y%m%d%H%M%S%f'),
        'name': name,
        'phone': phone,
        'attendance': attendance,
        'guests': guests,
        'events': events,
        'message': message,
        'submitted_at': datetime.now(timezone.utc).isoformat(),
    }

    with RSVP_LOCK:
        entries = load_rsvp_entries()
        entries.append(entry)
        save_rsvp_entries(entries)

    return jsonify({
        'ok': True,
        'message': 'આપની શુભ ઉપસ્થિતિ સફળતાપૂર્વક નોંધાઈ ગઈ છે.',
        'entry': entry,
    }), 201


@app.route('/<path:path>')
def static_files(path):
    normalized = path.replace('\\', '/').lstrip('/')
    if normalized.endswith('.py') or normalized == 'rsvp_responses.json' or normalized.startswith('.'):
        abort(404)
    return send_from_directory('.', path)

if __name__ == '__main__':
    print("🏰 Royal Indian Heritage Wedding Invitation running on Flask at http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=False)

