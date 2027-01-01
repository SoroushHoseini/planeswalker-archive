"""Build a complete AI ZIP from maintained reference texts and canonical data.
Canonical JSON appendix guarantees current record fields remain available during migration."""
from pathlib import Path
import zipfile, argparse
root=Path(__file__).resolve().parents[1]
def main():
    parser=argparse.ArgumentParser()
    parser.add_argument("--output",type=Path,default=root/"Planeswalker_AI_References.zip")
    args=parser.parse_args()
    with zipfile.ZipFile(args.output,"w",zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        z.writestr("START_HERE.txt","Complete archive references. Load current numbered texts and canonical data appendix. Shared rules supersede stale generalizations. Historical files are not live state. Spell tier always means native tier.\n")
        z.write(root/"shared/rules/authority-scale.md","Shared/Authority_and_Recovery.md")
        z.write(root/"atlas/planes.txt","Shared/Multiversal_Atlas.txt")
        z.write(root/"atlas/planes.json","Shared/Multiversal_Atlas.json")
        z.write(root/"shared/rules/transit-manifestation.md","Shared/Transit_Manifestation.md")
        for char,source in (("solomon","catalog.json"),("alice","master.json"),("nixie","catalog.json")):
            base=root/"characters"/char
            for folder,pattern,label in (("ai-text","*.txt",""),("companions","*.txt","Companions/"),("rules","*.md","Rules/"),("data","*","Registers/")):
                for p in sorted((base/"reference"/folder).glob(pattern)):
                    if p.is_file():z.write(p,char.title()+"/"+label+p.name)
            z.write(base/"data"/source,char.title()+"/Canonical_Data.json")
            p=base/"reference/revision-history/ABSOLUTE_EPOCH_RESEARCH.txt"
            if p.exists():z.write(p,char.title()+"/History/"+p.name)
    print(args.output)
if __name__=="__main__":main()
