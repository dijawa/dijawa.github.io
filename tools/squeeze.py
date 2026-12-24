"""Smaller gzip files for the data that comes with the first map.

Zopfli searches longer for the same content, so a browser reads the result like
any other gzip. pip install zopfli
"""
import gzip

import zopfli.gzip


def pack(raw):
    data = zopfli.gzip.compress(bytes(raw), numiterations=15)
    assert gzip.decompress(data)==raw
    return data
