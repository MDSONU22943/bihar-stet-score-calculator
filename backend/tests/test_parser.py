import pytest
from app.parser import parse_text, analyze_pdf, THRESHOLDS

def sheet(n=150,score=87):
    return 'Secondary Teacher Eligibility Test (STET) – 2026\nSubject Name:\nComputer Science P2\n'+'\n'.join(f'Question No. {i}\nSelected Answer\n'+('Option 1' if i<=score else 'Option 2')+'\nCorrect Answer\nOption 1' for i in range(1,n+1))

def test_score():
    r=parse_text(sheet(),'General'); assert (r['correct'],r['incorrect'],r['percentage'],r['marks_difference'])==(87,63,58,12)
@pytest.mark.parametrize('category,threshold',THRESHOLDS.items())
def test_threshold(category,threshold):
    import math
    assert parse_text(sheet(score=math.ceil(threshold)),category)['meets_qualifying_threshold']
    assert not parse_text(sheet(score=math.ceil(threshold)-1),category)['meets_qualifying_threshold']
def test_incomplete():
    with pytest.raises(ValueError): parse_text(sheet(149),'General')
def test_unattempted():
    r=parse_text(sheet().replace('Selected Answer\nOption 2','Selected Answer\nNot Answered',1),'General'); assert r['unattempted']==1
def test_bad_pdf():
    with pytest.raises(ValueError): analyze_pdf(b'not pdf','General')
def test_unknown_answer():
    with pytest.raises(ValueError): parse_text(sheet().replace('Correct Answer\nOption 1','Correct Answer\nOption 1, Option 2',1),'General')
def test_duplicate():
    with pytest.raises(ValueError): parse_text(sheet().replace('Question No. 150','Question No. 149'),'General')
