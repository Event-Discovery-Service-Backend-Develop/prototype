import sqlite3
conn = sqlite3.connect(r'c:\Users\Acer\Desktop\2504\backend\eventdb.db')
tables = conn.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
print(tables)
conn.close()