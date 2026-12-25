"""One coarse overview for the whole of Java, and the regions beyond the first map.

    python3 tools/build_java.py

Reads data/metro.bin.gz and every data/metro-<name>.bin.gz and writes
data/java.bin.gz. The app reads this small file after the first picture. It holds
the outline of every later region, so the land is always complete, and a grid of
512 m for the whole island. The fine grid and the list of tiles of a region stay
in its own file and are only read when the camera comes near. The grid covers all
of Java; land that is not in the map yet is empty.
"""
import gzip
import json
import struct
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from squeeze import pack

CELL = 512
# Width, height, west, south and cell, from Ujung Kulon to Sakala, and north to Keramian.
GRID = 2464, 840, -397*CELL, -588*CELL, CELL


def read(path):
    raw = gzip.decompress(path.read_bytes())
    end = 4+struct.unpack_from('<I',raw)[0]
    meta = json.loads(raw[4:end])
    w, h = meta['grid'][:2]
    mask = np.frombuffer(raw,np.uint8,offset=end)
    return meta, mask.reshape(2,h,w).transpose(1,2,0) if meta.get('planes') else mask.reshape(h,w,2)


def packed_ring(ring):
    """Signed metre offsets in five-bit chunks. Skip the JSON backslash."""
    chars = []
    for i,x in enumerate(ring):
        delta = x-(ring[i-2] if i>=2 else 0)
        value = 2*delta if delta>=0 else -2*delta-1
        while value>=32:
            chars.append(chr(93+(value&31)))
            value >>= 5
        chars.append(chr(60+value))
    return ''.join(chars)


def main():
    width, height, west, south, cell = GRID
    total, cells = np.zeros((height*width,2)), np.zeros(height*width)
    regions = []
    for path in [Path('data/metro.bin.gz'),*sorted(Path('data').glob('metro-*.bin.gz'))]:
        meta, mask = read(path)
        w, h, x0, y0, step = meta['grid']
        inside = Image.new('1',(w,h))
        draw = ImageDraw.Draw(inside)
        for ring in meta['land']:
            draw.polygon([((x-x0)/step,(y-y0)/step) for x,y in zip(ring[::2],ring[1::2])],fill=1)
        rows, cols = np.nonzero(np.asarray(inside))
        spot = ((y0+(rows+.5)*step-south)//cell).astype(int)*width+((x0+(cols+.5)*step-west)//cell).astype(int)
        for c in range(2):
            total[:,c] += np.bincount(spot,mask[rows,cols,c].astype(float)*step*step,height*width)
        cells += np.bincount(spot,minlength=height*width)*step*step
        if path.stem!='metro.bin':
            name = path.name[:-7]
            # Store metre offsets from the previous vertex, keeping the exact seam.
            rings = [packed_ring(ring) for ring in meta['land']]
            regions.append(dict(id=name[6:],landPacked=rings,count=sum(t['count'] for t in meta['tiles']),
                                roads=sum(t['roads'] for t in meta['tiles'])))
            if Path('assets',name).is_dir():
                regions[-1]['folder'] = name
    # Average over the land only, or the coast would fade into the sea.
    out = np.zeros((height*width,2),np.uint8)
    out[:,1] = 128
    known = cells>0
    out[known] = np.round(total[known]/cells[known,None])
    # Only the 512 m preview travels with the first map. Use fewer shades
    # at that scale, retaining faint roads and streams on either side of 128.
    density, transport = out.T
    density[:] = np.minimum(255,np.rint(density/16)*16)
    delta = transport.astype(int)-128
    strong = np.abs(delta)>2
    levels = np.maximum(1,np.rint(np.abs(delta[strong])/8))
    transport[strong] = np.clip(128+np.sign(delta[strong])*8*levels,0,255)
    meta = json.dumps(dict(grid=GRID,regions=regions),separators=(',',':')).encode()
    # One plane after the other packs smaller than the pairs in the other grids.
    blob = struct.pack('<I',len(meta))+meta+out.T.tobytes()
    Path('data/java.bin.gz').write_bytes(pack(blob))
    print('kisi',GRID,'wilayah',[r['id'] for r in regions],'sel terisi',int(known.sum()))


if __name__=='__main__':
    main()
