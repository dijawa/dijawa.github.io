"""Smaller gzip files for the data that comes with the first map.

Zopfli searches longer for the same content, so a browser reads the result like
any other gzip. pip install zopfli
"""
import gzip
from pathlib import Path

import zopfli.gzip


def pack(raw):
    data = zopfli.gzip.compress(bytes(raw), numiterations=15)
    assert gzip.decompress(data)==raw
    return data


if __name__=='__main__':
    # Run once after the last writer of the base map (including Ancol).
    # Building a later region does not change this file.
    path = Path('data/metro.bin.gz')
    previous = path.read_bytes()
    compressed = pack(gzip.decompress(previous))
    if len(compressed)<len(previous):
        path.write_bytes(compressed)
