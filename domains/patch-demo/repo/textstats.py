"""Small text statistics."""


def words(text):
    """The words of a text."""
    return text.split(' ')


def word_count(text):
    """How many words a text has."""
    return len(words(text))


def average_word_length(text):
    """The mean length of a text's words."""
    ws = words(text)
    return sum(len(w) for w in ws) / len(ws)
