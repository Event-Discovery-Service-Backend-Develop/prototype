import requests
from bs4 import BeautifulSoup
from datetime import datetime
from ..app.database import SessionLocal
from ..app.models import Conference

def scrape_wikicfp():
    url = "http://www.wikicfp.com/cfp/allcfp"
    response = requests.get(url)
    soup = BeautifulSoup(response.text, 'html.parser')
    
    # Parse table rows
    rows = soup.find_all('tr')[1:]  # Skip header
    db = SessionLocal()
    for row in rows[:50]:  # Limit for demo
        cols = row.find_all('td')
        if len(cols) < 5:
            continue
        title = cols[0].text.strip()
        when = cols[1].text.strip()
        where = cols[2].text.strip()
        deadline = cols[3].text.strip()
        link = cols[0].find('a')['href'] if cols[0].find('a') else ""
        
        # Parse dates
        start_date = None
        end_date = None
        try:
            if '-' in when:
                dates = when.split('-')
                start_date = datetime.strptime(dates[0].strip(), '%Y-%m-%d')
                end_date = datetime.strptime(dates[1].strip(), '%Y-%m-%d') if len(dates) > 1 else start_date
        except:
            pass
        
        # Check if exists
        existing = db.query(Conference).filter(Conference.url == link).first()
        if not existing:
            conf = Conference(
                title=title,
                start_date=start_date,
                end_date=end_date,
                location=where,
                url=link,
                tags=""
            )
            db.add(conf)
    db.commit()
    db.close()