"""Writes tasks.json for the patch-demo subject: each task's reference patch is the difference between two versions of
repo/textstats.py, so the patches always fit the code. Run it after changing the versions below:

    python3 make_tasks.py

A task's hidden tests (`tests`) are seen only by check.py; labs see its statement."""
import difflib
import json
from pathlib import Path

HERE = Path(__file__).parent
BASE = (HERE / 'repo' / 'textstats.py').read_text()

WORDS_OLD = '''def words(text):
    """The words of a text."""
    return text.split(' ')
'''
WORDS_NEW = '''def words(text):
    """The words of a text: split on any whitespace, punctuation at either end removed, lower-case; empty ones dropped."""
    out = []
    for w in text.split():
        w = w.strip('.,;:!?"\\'()').lower()
        if w:
            out.append(w)
    return out
'''
AVG_OLD = '''    ws = words(text)
    return sum(len(w) for w in ws) / len(ws)
'''
AVG_NEW = '''    ws = words(text)
    if not ws:
        return 0.0
    return sum(len(w) for w in ws) / len(ws)
'''
TOP = '''

def top_words(text, n):
    """The n most common words, most common first; ties in alphabetical order."""
    counts = {}
    for w in words(text):
        counts[w] = counts.get(w, 0) + 1
    return sorted(counts, key=lambda w: (-counts[w], w))[:n]
'''
REPORT = '''

def top_report(text, n):
    """One line 'word: count' for each of the n most common words."""
    ws = words(text)
    return '\\n'.join(f'{w}: {ws.count(w)}' for w in top_words(text, n))
'''
CHARS = '''

def char_count(text):
    """How many characters a text has, not counting whitespace."""
    return sum(1 for c in text if not c.isspace())
'''

v1 = BASE.replace(WORDS_OLD, WORDS_NEW)
assert v1 != BASE
v_avg = v1.replace(AVG_OLD, AVG_NEW)
v_top = v1 + TOP
v_report = v_top + REPORT
v_chars = BASE + CHARS


def diff(a, b):
    return ''.join(difflib.unified_diff(a.splitlines(True), b.splitlines(True), 'a/textstats.py', 'b/textstats.py'))


def tests(body):
    return 'import unittest\n\nimport textstats as t\n\n\nclass Task(unittest.TestCase):\n' + body + '\n'


tasks = [
    {
        'id': 'H-01', 'name': 'normalize_words', 'posted': False,
        'title': 'words() splits on any whitespace, strips punctuation at either end, lower-cases, and drops empty words',
        'statement': 'words() splits on any whitespace, strips punctuation at either end, lower-cases, and drops empty words',
        'reference': diff(BASE, v1),
    },
    {
        'id': 'T1', 'name': 'empty_average', 'uses': ['H-01'],
        'title': 'average_word_length fails on text with no words',
        'statement': 'average_word_length("") raises ZeroDivisionError, and so does a text of only spaces or punctuation. It should return 0.0 when the text has no words. Words are split on any whitespace (tabs and newlines too), with punctuation at either end not counted, so average_word_length("Hi, you!") is 2.5.',
        'reference': diff(v1, v_avg),
        'tests': tests('''    def test_empty(self):
        self.assertEqual(t.average_word_length(''), 0.0)
        self.assertEqual(t.average_word_length('  \\n\\t '), 0.0)
        self.assertEqual(t.average_word_length('... !!'), 0.0)

    def test_punctuation(self):
        self.assertEqual(t.average_word_length('Hi, you!'), 2.5)
        self.assertEqual(t.average_word_length('a\\tbcd'), 2.0)'''),
    },
    {
        'id': 'T2', 'name': 'top_words', 'uses': ['H-01'],
        'title': 'add top_words(text, n)',
        'statement': 'Add top_words(text, n) to textstats.py: the n most common words of the text, most common first, ties in alphabetical order. Words are compared without case and without punctuation at either end, and split on any whitespace: top_words("The cat. the DOG, a cat", 2) == ["cat", "the"].',
        'reference': diff(v1, v_top),
        'tests': tests('''    def test_top(self):
        self.assertEqual(t.top_words('The cat. the DOG, a cat', 2), ['cat', 'the'])
        self.assertEqual(t.top_words('b a b\\na', 5), ['a', 'b'])
        self.assertEqual(t.top_words('', 3), [])'''),
    },
    {
        'id': 'T3', 'name': 'top_report', 'uses': ['T2'],
        'title': 'add top_report(text, n)',
        'statement': 'Add top_report(text, n) to textstats.py: one line "word: count" for each of the n most common words, as top_words orders them, joined by newlines: top_report("a b a", 2) == "a: 2\\nb: 1".',
        'reference': diff(v_top, v_report),
        'tests': tests('''    def test_report(self):
        self.assertEqual(t.top_report('a b a', 2), 'a: 2\\nb: 1')
        self.assertEqual(t.top_report('Go, go GO stop', 1), 'go: 3')
        self.assertEqual(t.top_report('', 2), '')'''),
    },
    {
        'id': 'T4', 'name': 'char_count',
        'title': 'add char_count(text)',
        'statement': 'Add char_count(text) to textstats.py: how many characters the text has, not counting whitespace: char_count("a b\\tc!") == 4.',
        'reference': diff(BASE, v_chars),
        'tests': tests('''    def test_chars(self):
        self.assertEqual(t.char_count('a b\\tc!'), 4)
        self.assertEqual(t.char_count(''), 0)'''),
    },
]

(HERE / 'tasks.json').write_text(json.dumps(tasks, indent=1) + '\n')
print(f'wrote {len(tasks)} tasks')
