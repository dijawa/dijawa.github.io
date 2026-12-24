"""Smaller gzip files for the data that comes with the first map.

Zopfli searches longer for the same content, so a browser reads the result like
any other gzip. pip install zopfli
"""
import gzip
import json
import struct
from pathlib import Path

import zopfli.gzip


def pack(raw):
    data = zopfli.gzip.compress(bytes(raw), numiterations=15)
    assert gzip.decompress(data)==raw
    return data


def pack_grades(tiles):
    # Indices are consecutive on most decks. Keep elevations and distances
    # as integer centimetres, with the optional pier exclusions in metres.
    compact = {}
    for name,profiles in tiles.items():
        rows = compact[name] = []
        last = 0
        for key,(lanes,flags,points,*other) in sorted(profiles.items(),key=lambda item:int(item[0])):
            cm = [round(v*100) for v in points]
            assert all(p/100==v for p,v in zip(cm,points))
            rows.append([int(key)-last,lanes,flags,cm,*other])
            last = int(key)
    return pack(json.dumps(compact,separators=(',',':')).encode())


def unpack_grades(rows):
    if isinstance(rows,dict):
        return rows
    index,result = 0,{}
    for delta,lanes,flags,cm,*other in rows:
        index += delta
        result[str(index)] = [lanes,flags,[p/100 for p in cm],*other]
    return result


def pack_flyovers(paths):
    # Consecutive deck sections have nearly identical normals and grades.
    # Store differences in whole centimetres so decoding is lossless.
    for path in paths:
        prev = [0]*5
        delta = []
        for row in path.pop('sections'):
            values = [round(x*100) for x in row]
            assert len(row)==5 and all(v/100==x for v,x in zip(values,row))
            delta.extend(v-p for v,p in zip(values,prev))
            prev = values
        path['cm'] = delta
    return pack(json.dumps(paths,separators=(',',':')).encode())


if __name__=='__main__':
    # Run once after the last writer of the base map (including Ancol).
    # Building a later region does not change this file.
    path = Path('data/metro.bin.gz')
    previous = path.read_bytes()
    raw = gzip.decompress(previous)
    end = 4+int.from_bytes(raw[:4],'little')
    meta = json.loads(raw[4:end])
    if not meta.get('planes'):
        # Keep the two byte channels together by type as in the Java preview.
        # A flag lets older interleaved maps still load during development.
        meta['planes'] = True
        head = json.dumps(meta,separators=(',',':')).encode()
        raw = struct.pack('<I',len(head))+head+raw[end::2]+raw[end+1::2]
    compressed = pack(raw)
    if len(compressed)<len(previous):
        path.write_bytes(compressed)

    # The initial landmark coverage mask is also fetched on the first visit.
    path = Path('assets/landmarks/coverage.bin.gz')
    previous = path.read_bytes()
    compressed = pack(gzip.decompress(previous))
    if len(compressed)<len(previous):
        path.write_bytes(compressed)
