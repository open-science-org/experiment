import unittest

from textstats import average_word_length, word_count, words


class Base(unittest.TestCase):
    def test_words(self):
        self.assertEqual(words('a b c'), ['a', 'b', 'c'])

    def test_word_count(self):
        self.assertEqual(word_count('one two'), 2)

    def test_average(self):
        self.assertEqual(average_word_length('ab cdef'), 3.0)


if __name__ == '__main__':
    unittest.main()
