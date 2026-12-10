import re
import fitz

THRESHOLDS = {'General':75,'BC':68.25,'EBC':63.75,'SC':60,'ST':60,'Female':60,'PwD':60}
MAX_BYTES = 15 * 1024 * 1024

def parse_text(text, category):
    if category not in THRESHOLDS:
        raise ValueError('Invalid category')
    if not re.search(r'Secondary Teacher Eligibility Test\s*\(STET\)\s*[–—-]\s*2026', text, re.I):
        raise ValueError('Expected a Bihar STET 2026 response sheet')
    parts = re.split(r'(?m)^Question No\.\s*(\d+)[ \t]*$', text)
    numbers = list(map(int,parts[1::2]))
    if numbers != list(range(1,151)):
        raise ValueError('Expected 150 unique questions in sequence; incomplete or unsupported sheet')
    rows = []
    for n, block in zip(numbers,parts[2::2]):
        selected = re.findall(r'(?m)^Selected Answer[ \t]*\n?\s*(Option [1-4]|Not Answered|Unattempted|Not Attempted|NA|N/A|--|-)[ \t]*(?=\n|$)',block,re.I)
        correct = re.findall(r'(?m)^Correct Answer[ \t]*\n?\s*(Option [1-4])[ \t]*(?=\n|$)',block,re.I)
        if len(selected)!=1 or len(correct)!=1:
            raise ValueError(f'Question {n}: missing or unsupported answer format')
        a = selected[0].title() if selected[0].lower().startswith('option') else None
        b = correct[0].title()
        rows.append({'question':n,'selected':a,'correct_answer':b,'status':'unattempted' if a is None else 'correct' if a==b else 'incorrect'})
    counts={s:sum(r['status']==s for r in rows) for s in ('correct','incorrect','unattempted')}
    subject=re.search(r'(?m)^Subject Name:[ \t]*\n?([^\n]+)',parts[0]); subject=subject.group(1).strip() if subject else 'Unknown'
    paper=re.search(r'\bP([12])\b',subject)
    score=counts['correct']; threshold=THRESHOLDS[category]
    return {'exam':'Bihar STET 2026','subject':subject,'paper':int(paper.group(1)) if paper else None,'category':category,'total_questions':150,'attempted':150-counts['unattempted'],**counts,'raw_marks':score,'percentage':round(score/150*100,2),'qualifying_marks':threshold,'marks_difference':score-threshold,'meets_qualifying_threshold':score>=threshold,'result_type':'provisional','questions':rows}

def analyze_pdf(data,category):
    if len(data)>MAX_BYTES or not data.startswith(b'%PDF-'):
        raise ValueError('Upload a valid PDF up to 15 MB')
    try:
        with fitz.open(stream=data,filetype='pdf') as doc:
            if doc.needs_pass or not 1<=len(doc)<=150:
                raise ValueError('Encrypted PDF or unsupported page count')
            text='\n'.join(p.get_text() for p in doc)
    except (fitz.FileDataError, RuntimeError) as e:
        raise ValueError('Cannot read PDF') from e
    return parse_text(text,category)
