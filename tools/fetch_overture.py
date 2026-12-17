import io, sys, re, json, requests, pyarrow.parquet as pq, pyarrow as pa
B="https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com"
REL="release/2026-12-16.0"
S=requests.Session(); S.verify="/root/.ccr/ca-bundle.crt"
class HF(io.RawIOBase):
    def __init__(s,url,size): s.url=url; s.size=size; s.pos=0
    def seekable(s): return True
    def readable(s): return True
    def tell(s): return s.pos
    def seek(s,o,w=0):
        s.pos = o if w==0 else s.pos+o if w==1 else s.size+o; return s.pos
    def readinto(s,b):
        n=min(len(b), s.size-s.pos)
        if n<=0: return 0
        for t in range(5):
            try:
                r=S.get(s.url,headers={"Range":f"bytes={s.pos}-{s.pos+n-1}"},timeout=120); r.raise_for_status(); break
            except Exception as e: print("retry",e,file=sys.stderr)
        d=r.content; b[:len(d)]=d; s.pos+=len(d); return len(d)
def keys(prefix):
    out=[]; tok=None
    while True:
        u=f"{B}/?list-type=2&prefix={prefix}"+(f"&continuation-token={requests.utils.quote(tok)}" if tok else "")
        x=S.get(u).text
        out+=list(zip(re.findall(r"<Key>([^<]*)",x),map(int,re.findall(r"<Size>([^<]*)",x))))
        m=re.search(r"<NextContinuationToken>([^<]*)",x)
        if not m: break
        tok=m.group(1)
    return [(k,s) for k,s in out if k.endswith(".parquet")]
def fetch(theme,typ,bbox,cols,out):
    x0,y0,x1,y1=bbox; tables=[]
    for k,sz in keys(f"{REL}/theme={theme}/type={typ}/"):
        f=pq.ParquetFile(io.BufferedReader(HF(f"{B}/{k}",sz),buffer_size=1<<20))
        md=f.metadata; names=[md.schema.column(i).path for i in range(md.num_columns)]
        idx={n:names.index(n) for n in ["bbox.xmin","bbox.xmax","bbox.ymin","bbox.ymax"]}
        rgs=[]
        for r in range(md.num_row_groups):
            rg=md.row_group(r); st={n:rg.column(i).statistics for n,i in idx.items()}
            if st["bbox.xmin"].min<=x1 and st["bbox.xmax"].max>=x0 and st["bbox.ymin"].min<=y1 and st["bbox.ymax"].max>=y0: rgs.append(r)
        if rgs:
            print(k.split('/')[-1][:10], "rowgroups", len(rgs), file=sys.stderr)
            t=f.read_row_groups(rgs,columns=cols+["bbox"])
            bb=t.column("bbox").combine_chunks()
            import pyarrow.compute as pc
            m=pc.and_(pc.and_(pc.less_equal(bb.field("xmin"),x1),pc.greater_equal(bb.field("xmax"),x0)),pc.and_(pc.less_equal(bb.field("ymin"),y1),pc.greater_equal(bb.field("ymax"),y0)))
            tables.append(t.filter(m))
    t=pa.concat_tables(tables); pq.write_table(t,out); print(out,t.num_rows,file=sys.stderr)
if __name__=="__main__":
    theme,typ,out=sys.argv[1:4]; cols=sys.argv[4].split(",")
    fetch(theme,typ,(106.790,-6.231,106.884,-6.133),cols,out)
