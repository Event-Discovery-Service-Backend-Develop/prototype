import urllib.request, json

for path, payload in [('/auth/register', {'username': 'testuser', 'password': 'testpass'}), ('/auth/login', {'username': 'testuser', 'password': 'testpass'})]:
    req = urllib.request.Request(f'http://127.0.0.1:8000{path}', data=json.dumps(payload).encode('utf-8'), headers={'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(req, timeout=5) as resp:
            print(path, resp.status, resp.read().decode())
    except Exception as e:
        print(path, 'ERROR', e)
