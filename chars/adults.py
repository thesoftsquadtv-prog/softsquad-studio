# Young-adult Soft Squad designs (same 260x310 box so the engine is unchanged).
# Grown-up proportions + layered, current outfits (jackets over tops, wide trousers, midi dress, sneakers, bags, jewellery).
INK="#2a2438"
def face(m,skin,lashes=False):
    s=f'<ellipse cx="91" cy="66" rx="6" ry="9" fill="{skin}"/><ellipse cx="169" cy="66" rx="6" ry="9" fill="{skin}"/>'
    s+=f'<ellipse cx="130" cy="62" rx="38" ry="43" fill="{skin}"/>'
    lash=lambda x:(f'<path d="M{x-6} 59 l-4 -3 M{x+6} 59 l4 -3" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>' if lashes else '')
    if m in ("read","scroll"):   # awake, gazing down at the page: big soft brown eyes under relaxed lids
        for x,o in ((115,-1),(145,1)):
            s+=f'<g transform="translate({x} 70) scale(1.0) translate({-x} -70)">'
            s+=f'<path d="M{x-8} 66 q8 -2.5 16 0 q-1 12 -8 12 q-7 0 -8 -12z" fill="#ffffff"/>'
            s+=f'<ellipse cx="{x}" cy="{74.5 if m=="scroll" else 72.5}" rx="5.6" ry="6" fill="#6b4352"/>'
            s+=f'<ellipse cx="{x}" cy="{76 if m=="scroll" else 73.5}" rx="3.2" ry="3.6" fill="#2e1f2a"/>'
            s+=f'<circle cx="{x+2}" cy="71" r="1.9" fill="#fff"/><circle cx="{x-2}" cy="75.5" r="0.9" fill="#fff" opacity=".8"/>'
            s+=f'<path d="M{x-8} 66 q8 -2.5 16 0 v-6 h-16z" fill="{skin}"/>'
            s+=f'<path d="M{x-8.6} 66.2 q8.6 -3.4 17.2 0" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
            s+=f'<path d="M{x+o*8.6} 66.2 l{o*3.4} -2.2" stroke="{INK}" stroke-width="1.8" stroke-linecap="round"/>'
            s+='</g>'
        if m=="scroll":  # waiting on a reply: inner brow ends lifted (worried), small uncertain wavy mouth
            s+=f'<path d="M107 55 q8 -1 15 -6 M138 49 q7 5 15 6" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".8"/>'
            s+=f'<path d="M124 86 q3 -2.5 6 0 q3 2.5 6 0" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
        else:
            s+=f'<path d="M108 55 q7 -3 14 -1 M138 54 q7 -2 14 1" stroke="{INK}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".65"/>'
            s+=f'<path d="M124 84 q6 4 12 0" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
        s+='<ellipse cx="104" cy="81" rx="8" ry="4" fill="#ff8fa3" opacity=".24"/><ellipse cx="156" cy="81" rx="8" ry="4" fill="#ff8fa3" opacity=".24"/>'
    elif m=="sleep":
        s+=f'<path d="M108 66 q7 4 14 0 M138 66 q7 4 14 0" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/>'
        s+=f'<ellipse cx="130" cy="85" rx="3.4" ry="4" fill="#b5566a"/>'
    elif m=="calm":
        s+=f'<path d="M108 64 q7 6 14 0 M138 64 q7 6 14 0" stroke="{INK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M123 82 q7 5 14 0" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M107 53 q8 -4 15 -2 M138 51 q7 -2 15 2" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>'
    elif m=="happy":
        s+=f'<path d="M108 66 q7 -9 14 0 M138 66 q7 -9 14 0" stroke="{INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M120 80 q10 11 20 0z" fill="#d9606c" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>'
        s+=f'<path d="M107 53 q8 -5 15 -2 M138 51 q7 -3 15 2" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".8"/>'
    elif m=="listen":  # "wait… where is that coming from?": eyes glancing to the side, brows up, small o mouth
        for x in (115,145): s+=f'<ellipse cx="{x}" cy="65" rx="5.4" ry="7" fill="{INK}" transform="translate(-3 0)"/><circle cx="{x-1}" cy="62.4" r="2.1" fill="#fff"/>'+lash(x)
        s+=f'<path d="M107 50 q8 -6 15 -3 M138 47 q7 -3 15 3" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        s+=f'<ellipse cx="131" cy="85" rx="4.2" ry="5" fill="#b5566a" stroke="{INK}" stroke-width="2"/>'
    elif m=="forced":  # rehearsed "everything's great!": wide eyes, brows up, big stiff toothy grin, sweat drop
        for x in (115,145): s+=f'<ellipse cx="{x}" cy="64" rx="6.2" ry="8" fill="{INK}"/><circle cx="{x+2}" cy="61" r="2.3" fill="#fff"/>'+lash(x)
        s+=f'<path d="M106 48 q8 -6 16 -3 M138 45 q8 -3 16 3" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M115 79 h30 q0 11 -15 11 q-15 0 -15 -11z" fill="#ffffff" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/><path d="M116 80 h28" stroke="{INK}" stroke-width="1.4" opacity=".35"/>'
        s+='<path d="M161 54 q-5 8 0 12 q5 -4 0 -12z" fill="#8cc4f0"/>'
    elif m=="deadpan":  # unimpressed: heavy half-closed lids, flat brows, flat mouth
        for x in (115,145):
            s+=f'<ellipse cx="{x}" cy="67" rx="5.4" ry="6.2" fill="{INK}"/><circle cx="{x+1.6}" cy="68.6" r="1.6" fill="#fff"/>'
            s+=f'<path d="M{x-8} 66.5 h16 v-10 h-16z" fill="{skin}"/><path d="M{x-7.6} 66.6 h15.2" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>'
        s+=f'<path d="M107 55 h15 M138 55 h15" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>'
        s+=f'<path d="M124 84 h12" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>'
    elif m=="stuffed":  # proudly full: heavy half-open lids, puffed rosy cheeks, satisfied grin
        for x in (115,145):
            s+=f'<ellipse cx="{x}" cy="67" rx="5.2" ry="5.8" fill="{INK}"/><circle cx="{x+1.6}" cy="68.2" r="1.5" fill="#fff"/>'
            s+=f'<path d="M{x-8} 66 q8 2.5 16 0 v-10 h-16z" fill="{skin}"/><path d="M{x-7.8} 66 q7.8 2.6 15.6 0" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M108 54 q7 -4 14 -1 M138 53 q7 -3 14 1" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>'
        s+=f'<ellipse cx="102" cy="79" rx="9.5" ry="7" fill="#ff8fa3" opacity=".34"/><ellipse cx="158" cy="79" rx="9.5" ry="7" fill="#ff8fa3" opacity=".34"/>'
        s+=f'<path d="M121 81 q9 8 18 0" stroke="{INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>'
    elif m=="doze":  # food-coma doze: soft closed curves with outer lashes, tiny content mouth
        for x,o in ((115,-1),(145,1)):
            s+=f'<path d="M{x-7} 66 q7 5 14 0" stroke="{INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M{x+o*7} 66 l{o*3} 1.5 M{x+o*5} 68.5 l{o*2.4} 2.6" stroke="{INK}" stroke-width="1.8" stroke-linecap="round"/>'
        s+=f'<path d="M108 55 q7 -3 14 -1 M138 54 q7 -2 14 1" stroke="{INK}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".6"/>'
        s+=f'<path d="M126 84 q4 3 8 0" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
    elif m=="gasp":  # "it's on SALE?!": huge sparkly eyes, high arched brows, open delighted O mouth, flushed cheeks
        for x in (115,145):
            s+=f'<ellipse cx="{x}" cy="64" rx="7" ry="8.6" fill="{INK}"/>'
            s+=f'<path d="M{x+2.4} 56.4 l1.3 3 3 1.3 -3 1.3 -1.3 3 -1.3 -3 -3 -1.3 3 -1.3z" fill="#fff"/><circle cx="{x-2.4}" cy="68" r="1.4" fill="#fff"/>'
            s+=f'<path d="M{x-6} 57 l-3.4 -3.6 M{x+6} 57 l3.4 -3.6" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>' if lashes else ''
        s+=f'<path d="M105 50 q9 -10 18 -4 M137 46 q9 -6 18 4" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M122 81 q8 -3 16 0 q1 13 -8 13 q-9 0 -8 -13z" fill="#7a2f3e" stroke="{INK}" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="130" cy="90" rx="4" ry="2.2" fill="#e8636f"/>'
        s+=f'<ellipse cx="104" cy="79" rx="9" ry="5" fill="#ff8fa3" opacity=".36"/><ellipse cx="156" cy="79" rx="9" ry="5" fill="#ff8fa3" opacity=".36"/>'
    elif m=="receipt":  # reading a receipt that won't stop: wide eyes looking DOWN at it, worried brows, small wobbly mouth, sweat drop
        for x in (115,145):
            s+=f'<ellipse cx="{x}" cy="65" rx="6.4" ry="8.2" fill="#ffffff" stroke="{INK}" stroke-width="1.6"/>'
            s+=f'<ellipse cx="{x}" cy="69" rx="4.4" ry="4.8" fill="#4a3040"/><circle cx="{x+1.4}" cy="67.6" r="1.5" fill="#fff"/>'
        s+=f'<path d="M106 52 q8 -7 16 -2 M138 50 q8 -5 16 2" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M122 86 q2.5 -3 5 0 q2.5 3 5 0 q2.5 -3 5 0" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
        s+='<path d="M162 52 q-5 8 0 12 q5 -4 0 -12z" fill="#8cc4f0"/>'
    elif m=="sad":
        for x in (115,145): s+=f'<ellipse cx="{x}" cy="66" rx="5" ry="6.5" fill="{INK}"/><circle cx="{x+1.8}" cy="63.5" r="1.9" fill="#fff"/>'+lash(x)
        s+=f'<path d="M107 56 L122 51 M153 56 L138 51" stroke="{INK}" stroke-width="2.8" stroke-linecap="round"/>'
        s+=f'<path d="M123 89 q7 -6 14 0" stroke="{INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>'
        s+='<path d="M113 74 q-3 6 0 9 q3 -3 0 -9z" fill="#8cc4f0"/>'
    else:
        for x in (115,145): s+=f'<ellipse cx="{x}" cy="65" rx="5.4" ry="7" fill="{INK}"/><circle cx="{x+2}" cy="62.4" r="2.1" fill="#fff"/>'+lash(x)
        s+=f'<path d="M107 53 q8 -5 15 -2 M138 51 q7 -3 15 2" stroke="{INK}" stroke-width="2.6" fill="none" stroke-linecap="round"/>'
        s+=f'<path d="M121 81 q9 8 18 0" stroke="{INK}" stroke-width="2.8" fill="none" stroke-linecap="round"/>'
    s+='<ellipse cx="105" cy="78" rx="7" ry="3.4" fill="#ff8fa3" opacity=".25"/><ellipse cx="155" cy="78" rx="7" ry="3.4" fill="#ff8fa3" opacity=".25"/>'
    return s
def arms(m,col,skin,cuff=None):
    if m=="happy":   P=["M94 120 q-32 -6 -42 -58","M166 120 q32 -6 42 -58"]; ends=[(52,62),(208,62)]
    elif m=="sad":   P=["M94 120 q-12 50 30 60","M166 120 q12 50 -30 60"]; ends=[(124,180),(136,180)]
    elif m=="listen": P=["M94 120 q-12 42 -6 80","M166 120 q26 -12 12 -50"]; ends=[(88,200),(176,70)]
    elif m=="vibe": # lost in the music: left arm loose at the side, right hand pressing the headphone cup to her ear (the hand itself is drawn over the cup in vibe_hand)
        P=["M94 120 q-12 42 -6 80","M166 120 q22 -4 16 -32"]
        s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        if cuff: s+=f'<circle cx="88" cy="200" r="9.5" fill="{cuff}"/>'
        return s+f'<circle cx="88" cy="200" r="8" fill="{skin}"/>'
    elif m=="forced": # left arm stiff at side, right fist thumbs-up at chest height
        s=f'<path d="M94 120 q-10 40 -6 78" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/><path d="M166 120 q24 26 20 -10" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>'
        if cuff: s+=f'<circle cx="88" cy="198" r="9.5" fill="{cuff}"/><circle cx="186" cy="110" r="9.5" fill="{cuff}"/>'
        s+=f'<circle cx="88" cy="198" r="8" fill="{skin}"/>'
        # thumbs-up seen from the front: curled fingers stacked as a rounded block, thumb rising from its top inner (body-side) corner, tilted out
        s+=f'<path d="M181 92 q-1.5 -9 1 -12 q3 -3 5.5 0 q1.5 4 0.5 12z" fill="{skin}" stroke="rgba(0,0,0,.22)" stroke-width="1"/>'
        s+=f'<rect x="178" y="91" width="19" height="19" rx="7" fill="{skin}"/>'
        s+=f'<path d="M186 96.5 h10 M186 101 h10.5 M186 105.5 h10" stroke="rgba(0,0,0,.2)" stroke-width="1.3" stroke-linecap="round"/>'
        s+=f'<path d="M180 94 q3 3 6 2" stroke="rgba(0,0,0,.2)" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
        return s
    elif m=="deadpan": # arms crossed over the chest, the right forearm on top
        s=f'<path d="M94 120 q-12 30 4 38 q22 6 52 -4" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>'
        s+=f'<circle cx="152" cy="153" r="7.5" fill="{skin}"/>'
        s+=f'<path d="M166 120 q12 32 -4 42 q-22 8 -50 0" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>'
        s+=f'<circle cx="108" cy="162" r="7.5" fill="{skin}"/>'
        return s
    elif m in ("stuffed","doze"): # left hand laid flat on a full tummy; doze: both hands, stuffed: right fist thumbs-up ("no regrets")
        P=["M94 120 q-18 38 12 58","M166 120 q18 30 -10 50" if m=="doze" else "M166 120 q24 26 20 -10"]
        # a soft darker edge under each sleeve so it still reads against a same-colour cardigan
        s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        if cuff: s+=f'<circle cx="106" cy="178" r="9.5" fill="{cuff}"/>'
        for hx,hy,d in (((110,179,1),(152,171,-1)) if m=="doze" else ((110,179,1),)):
            s+=f'<path d="M{hx-5*d} {hy-7} q{-3*d} 7 0 14" stroke="rgba(0,0,0,.22)" stroke-width="4" fill="none" stroke-linecap="round"/>'  # cuff edge
            s+=f'<path d="M{hx-4*d} {hy-6} q{10*d} -4 {17*d} -1 q{6*d} 3 {5*d} 7 q{-1*d} 5 {-7*d} 5 q{-8*d} 1 {-15*d} -1z" fill="{skin}" stroke="rgba(0,0,0,.14)" stroke-width="1"/>'
            s+=f'<path d="M{hx+1*d} {hy-5} q{5*d} 2 {9*d} 1" stroke="rgba(0,0,0,.13)" stroke-width="1.2" fill="none" stroke-linecap="round"/>'  # tucked thumb
        if m=="stuffed":
            s+=f'<path d="M181 92 q-1.5 -9 1 -12 q3 -3 5.5 0 q1.5 4 0.5 12z" fill="{skin}" stroke="rgba(0,0,0,.22)" stroke-width="1"/>'
            s+=f'<rect x="178" y="91" width="19" height="19" rx="7" fill="{skin}"/>'
            s+=f'<path d="M186 96.5 h10 M186 101 h10.5 M186 105.5 h10" stroke="rgba(0,0,0,.2)" stroke-width="1.3" stroke-linecap="round"/>'
        return s
    elif m=="gasp": # both palms pressed to the cheeks (the hands themselves are drawn over the face in gasp_hands)
        # upper arms out to elbows at chest height, then the forearms drawn ON TOP (own soft edge) rising to the cheeks, so the bend reads
        P=["M95 118 Q78 124 70 138","M165 118 Q182 124 190 138","M70 138 Q80 118 95 102","M190 138 Q180 118 165 102"]
        s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.17)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        s+="".join(f'<path d="M{x} 104 l{6*d} 4" stroke="rgba(0,0,0,.14)" stroke-width="3" stroke-linecap="round"/>' for x,d in ((93,1),(167,-1)))
        return s
    elif m=="gifts": # hugging a stack of wrapped presents to her chest
        P=["M94 120 Q84 160 104 176","M166 120 Q176 160 156 176"]
        s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        for x,y,w,h,c,r in ((104,156,52,30,"#e0475b","#ffd166"),(110,133,40,24,"#5bb36a","#ffffff"),(116,117,28,17,"#7a5fc0","#ffd166")):
            s+=f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{c}"/><rect x="{x+w/2-3}" y="{y}" width="6" height="{h}" fill="{r}"/><rect x="{x}" y="{y+h/2-2.5}" width="{w}" height="5" fill="{r}" opacity=".85"/>'
        s+='<path d="M130 117 q-9 -9 -12 -1 q5 4 12 1 q9 -9 12 -1 q-5 4 -12 1" fill="#ffd166"/>'
        s+=f'<ellipse cx="104" cy="174" rx="9" ry="8" fill="{skin}"/><ellipse cx="156" cy="174" rx="9" ry="8" fill="{skin}"/>'
        return s
    elif m=="receipt": # both hands hold the top of a receipt that unrolls to the floor and keeps going
        R='<ellipse cx="176" cy="297" rx="44" ry="5" fill="#000" opacity=".08"/>'
        R+='<path d="M110 134 h40 v128 q0 20 20 24 h44 l-4 3 4 3 -4 3 4 3 h-46 q-38 -4 -38 -36z" fill="#fbf9f3" stroke="rgba(0,0,0,.16)" stroke-width="1"/>'
        R+='<path d="M150 262 q0 20 20 24" stroke="rgba(0,0,0,.10)" stroke-width="5" fill="none"/>'
        for i,y in enumerate(range(150,252,7)):
            w=(14,18,11,16,19,12,15,18,10,16,13,19,12,15,14)[i%15]
            R+=f'<path d="M116 {y} h{w} M{139-(i%3)} {y} h{4+(i%3)}" stroke="#9a96a6" stroke-width="2" stroke-linecap="round"/>'
        R+='<path d="M116 256 h13 M134 256 h9" stroke="#e0475b" stroke-width="3.4" stroke-linecap="round"/>'
        P=["M94 120 Q88 142 110 140","M166 120 Q172 142 150 140"]
        s=R+"".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        if cuff: s+=f'<circle cx="112" cy="139" r="9.5" fill="{cuff}"/><circle cx="148" cy="139" r="9.5" fill="{cuff}"/>'
        for hx,d in ((114,1),(146,-1)):  # thumb in front, fingers behind the paper's top edge
            s+=f'<ellipse cx="{hx}" cy="139" rx="8.5" ry="7.5" fill="{skin}"/><path d="M{hx-2*d} 134 q{5*d} -1 {6*d} 5" stroke="rgba(0,0,0,.18)" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
        return s
    elif m=="candle": # cupping a small lit jar candle at chest height, gazing at it
        P=["M94 120 Q84 152 114 160","M166 120 Q176 152 146 160"]
        s='<circle cx="130" cy="140" r="34" fill="url(#cglow)"/><defs><radialGradient id="cglow"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>'
        s+="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        s+='<rect x="118" y="138" width="24" height="28" rx="5" fill="#e9b872"/><rect x="118" y="138" width="24" height="28" rx="5" fill="none" stroke="rgba(120,70,20,.35)" stroke-width="1.2"/>'
        s+='<ellipse cx="130" cy="139" rx="11" ry="3" fill="#fff4dc"/><rect x="121" y="149" width="18" height="9" rx="2" fill="#fbf3e4"/><path d="M124 153.5 h12" stroke="#c9a77a" stroke-width="1.4"/>'
        s+='<path d="M130 139 v-4" stroke="#3a2a22" stroke-width="1.4"/><path d="M130 122 q-5 7 -3 11 q3 3 6 0 q2 -4 -3 -11z" fill="#ffb84a"/><path d="M130 127 q-2 4 -1 6 q1.5 1.5 3 0 q0.5 -3 -2 -6z" fill="#fff1c2"/>'
        for hx,d in ((121,1),(139,-1)):  # palms round the jar, fingers wrapping its sides
            s+=f'<path d="M{hx-5*d} 166 q{-3*d} -12 {1*d} -20 q{4*d} -4 {8*d} 0 q{2*d} 10 {-1*d} 20z" fill="{skin}"/><path d="M{hx+2*d} 152 h{4*d} M{hx+1.5*d} 157 h{4.5*d}" stroke="rgba(0,0,0,.16)" stroke-width="1.1" stroke-linecap="round"/>'
        return s
    elif m=="onegift": # holding out ONE small wrapped present in both hands ("a little less" is enough)
        P=["M94 120 Q84 160 106 170","M166 120 Q176 160 154 170"]
        s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        s+='<ellipse cx="130" cy="176" rx="22" ry="3" fill="#000" opacity=".06"/><rect x="113" y="146" width="34" height="26" rx="3" fill="#e0475b"/><rect x="127" y="146" width="6" height="26" fill="#ffd166"/><rect x="113" y="156.5" width="34" height="5" fill="#ffd166" opacity=".9"/>'
        s+='<path d="M130 146 q-9 -9 -12 -1 q5 4 12 1 q9 -9 12 -1 q-5 4 -12 1" fill="#ffd166"/>'
        s+=f'<ellipse cx="111" cy="167" rx="8" ry="7" fill="{skin}"/><ellipse cx="149" cy="167" rx="8" ry="7" fill="{skin}"/>'
        return s
    elif m=="read": # holding an open paperback at chest height with both hands, eyes down on the page
        P=["M94 120 Q82 150 104 163","M166 120 Q178 150 156 163"]
        s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        s+='<path d="M99 135 L130 142 L161 135 V171 L130 178 L99 171z" fill="#3f6f7a"/>'
        s+='<path d="M102 134 Q116 133 130 140 Q144 133 158 134 V168 Q144 167 130 174 Q116 167 102 168z" fill="#fbf4e4"/>'
        s+='<path d="M130 140 V174" stroke="rgba(90,70,50,.35)" stroke-width="1.6"/><path d="M124 139 Q128 141 130 140 V174 Q127 171 124 171z" fill="rgba(90,70,50,.10)"/>'
        for i in range(6):
            y=142+i*4.4
            s+=f'<path d="M107 {y:.1f} Q116 {y-0.6:.1f} {124-(i==5)*7} {y+1.4:.1f} M136 {y+1.4:.1f} Q144 {y-0.6:.1f} {153-(i==2)*6} {y:.1f}" stroke="#b9ad98" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
        for hx,d in ((104,1),(156,-1)):  # palm under the lower corner, thumb over the page edge
            s+=f'<ellipse cx="{hx}" cy="164" rx="8" ry="7.5" fill="{skin}"/><path d="M{hx+1*d} 160 q{5*d} -3 {8*d} 1" stroke="{skin}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M{hx+1*d} 160 q{5*d} -3 {8*d} 1" stroke="rgba(0,0,0,.14)" stroke-width="1" fill="none" transform="translate(0 2.6)"/>'
        return s
    elif m=="scroll": # both hands holding a phone upright at chest height, thumb on the screen, eyes down on it (screen light on the chin)
        P=["M94 120 Q82 152 112 164","M166 120 Q178 152 148 164"]
        s='<defs><radialGradient id="pglow"><stop offset="0" stop-color="#cfe2ff" stop-opacity=".5"/><stop offset="1" stop-color="#cfe2ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="130" cy="128" rx="40" ry="34" fill="url(#pglow)"/>'
        s+="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        return s
    elif m in ("mug","popcorn"): # both hands round a steaming mug / a popcorn bowl held at the chest
        P=["M94 120 Q84 152 112 160","M166 120 Q176 152 148 160"]
        s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
        if m=="mug":
            s+='<g fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity=".7"><path d="M125 136 q-4 -5 0 -9 q4 -4 0 -8"/><path d="M135 135 q4 -5 0 -9 q-4 -4 0 -7"/></g>'
            s+='<path d="M117 140 h26 v24 q0 7 -7 7 h-12 q-7 0 -7 -7z" fill="#c2577a"/><path d="M143 146 q9 0 9 7 q0 7 -9 7" stroke="#c2577a" stroke-width="4" fill="none"/><ellipse cx="130" cy="140" rx="13" ry="3" fill="#6b3a2a"/>'
            for hx,d in ((120,1),(140,-1)):  # palms round the mug, fingers curling over its front
                s+=f'<path d="M{hx-6*d} 168 q{-3*d} -12 {1*d} -20 q{5*d} -4 {9*d} 0 q{2*d} 10 {-1*d} 20z" fill="{skin}"/><path d="M{hx+2*d} 154 h{4*d} M{hx+1.5*d} 159 h{4.5*d}" stroke="rgba(0,0,0,.16)" stroke-width="1.1" stroke-linecap="round"/>'
            return s
        else:
            for i,(x,y) in enumerate(((112,136),(121,131),(131,129),(141,131),(149,136),(117,128),(127,124),(138,124),(145,128),(132,119),(122,121))):
                s+=f'<circle cx="{x}" cy="{y}" r="{6.5-(i%3)*0.6}" fill="#fff6dc" stroke="#e6cf96" stroke-width="1"/>'
            s+='<path d="M106 138 h48 l-6 24 q-18 6 -36 0z" fill="#e0475b"/><path d="M114 138 l3 25 M130 138 v26 M146 138 l-3 25" stroke="#ffffff" stroke-width="5"/>'
            hands=((112,1),(148,-1))
        for hx,d in hands: s+=f'<ellipse cx="{hx}" cy="156" rx="8" ry="7.5" fill="{skin}"/>'
        return s
    elif m=="calm":  P=["M94 120 q-6 40 20 70","M166 120 q6 40 -20 70"]; ends=[(114,190),(146,190)]
    else:            P=["M94 120 q-14 42 -8 82","M166 120 q34 -8 42 -56"]; ends=[(86,202),(208,64)]
    s="".join(f'<path d="{p}" stroke="rgba(0,0,0,.13)" stroke-width="20" fill="none" stroke-linecap="round"/><path d="{p}" stroke="{col}" stroke-width="17" fill="none" stroke-linecap="round"/>' for p in P)
    if cuff: s+="".join(f'<circle cx="{x}" cy="{y}" r="9.5" fill="{cuff}"/>' for x,y in ends)
    s+="".join(f'<circle cx="{x}" cy="{y}" r="8" fill="{skin}"/>' for x,y in ends)
    if m=="listen":  # cupped palm behind the ear: a curved hand opening forward, fingers together, thumb under
        s+=f'<path d="M171 50 q15 -4 16 16 q1 18 -14 22 q6 -10 5 -20 q-1 -11 -7 -18z" fill="{skin}" stroke="rgba(0,0,0,.22)" stroke-width="1.2"/>'
        s+=f'<path d="M176 56 q5 2 6 8 M177 66 q4 1 5 6" stroke="rgba(0,0,0,.18)" stroke-width="1.2" fill="none" stroke-linecap="round"/>'
    return s
def vibe_hand(skin):  # hand cupped OVER the right headphone cup (x167-180, y54-78): palm on the outer side, three fingertips curling over its top edge, thumb under it
    st='stroke="rgba(0,0,0,.20)" stroke-width="1.1"'
    s=f'<ellipse cx="182.5" cy="69" rx="7.5" ry="14" fill="{skin}" {st}/>'
    s+=f'<path d="M184 57 q-3 -6 -10 -4 q-5 2 -4.5 6 q2.5 -2 6 -1 q4 1 6.5 4z" fill="{skin}" {st}/>'
    for cx,cy,rx,ry,a in ((175.5,54.6,3.6,2.9,-18),(172.4,57.6,3.3,2.7,-30)):
        s+=f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" transform="rotate({a} {cx} {cy})" fill="{skin}" {st}/>'
    s+=f'<ellipse cx="176.5" cy="80.5" rx="3.6" ry="5" transform="rotate(25 176.5 80.5)" fill="{skin}" {st}/>'
    s+='<path d="M179 60 q3 1 5 4 M178.5 64 q3 1 5 4" stroke="rgba(0,0,0,.13)" stroke-width="1" fill="none" stroke-linecap="round"/>'
    return s
def phone_front(skin):  # the phone held in both hands for the 'scroll' mood, drawn over hoodie strings / necklaces
    s=''
    s+='<rect x="114" y="122" width="32" height="54" rx="6" fill="#2a2438"/><rect x="116.5" y="125.5" width="27" height="47" rx="4" fill="#eef4ff"/>'
    s+='<rect x="125" y="123.4" width="10" height="2.2" rx="1.1" fill="#4a4458"/>'
    for x,y,w,c in ((119,131,15,"#d9d4e4"),(125,138,16,"#8fb4e0"),(119,145,13,"#d9d4e4"),(126,152,15,"#8fb4e0")):
        s+=f'<rect x="{x}" y="{y}" width="{w}" height="5" rx="2.5" fill="{c}"/>'
    for hx,d in ((116,1),(144,-1)):  # palms round the lower sides, fingers wrapping the back edge
        s+=f'<path d="M{hx-6*d} 176 q{-3*d} -14 {1*d} -22 q{4*d} -3 {7*d} 1 q{1*d} 12 {-1*d} 21z" fill="{skin}"/>'
    s+=f'<path d="M144 171 q-4 -2 -7 -7 q-2.5 -4.5 0.5 -6.5 q3 -1.5 5.5 2 q2.5 4 3 8z" fill="{skin}" stroke="rgba(0,0,0,.18)" stroke-width="0.9"/>'
    s+='<path d="M137.6 158.6 q1.6 -1.6 3.4 0.2 q-0.6 1.6 -2 1.8 q-1.2 -0.4 -1.4 -2z" fill="#ffe4d4" opacity=".85"/>'
    return s
def gasp_hands(skin):
    s=""
    for hx,d in ((101,1),(159,-1)):  # palm flat on the lower cheek, wrist at the jaw, fingers up along the face, thumb toward the chin
        s+=f'<path d="M{hx-7*d} 100 q{-5*d} -16 {-1*d} -30 q{3*d} -6 {9*d} -3 q{6*d} 3 {7*d} 14 q{1*d} 12 {-3*d} 19 q{-6*d} 4 {-12*d} 0z" fill="{skin}" stroke="rgba(0,0,0,.20)" stroke-width="1.2"/>'
        s+=f'<path d="M{hx-1*d} 74 v11 M{hx+3*d} 74 v12" stroke="rgba(0,0,0,.16)" stroke-width="1.1" stroke-linecap="round"/>'
        s+=f'<path d="M{hx+5*d} 92 q{4*d} -2 {6*d} -7" stroke="{skin}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    return s
def sneakers(c,sole="#ffffff"):
    return (f'<path d="M96 284 q0 -8 12 -8 h10 q8 0 10 10 v6 h-32z" fill="{c}"/><path d="M132 286 q2 -10 10 -10 h10 q12 0 12 8 v8 h-32z" fill="{c}"/>'
            f'<rect x="94" y="290" width="36" height="6" rx="3" fill="{sole}"/><rect x="130" y="290" width="36" height="6" rx="3" fill="{sole}"/>')
def bottoms(kind,c,skin):
    if kind=="wide":  return f'<path d="M98 194 h31 l1 90 h-38z M131 194 h31 l6 90 h-38z" fill="{c}"/><path d="M130 200 v80" stroke="rgba(0,0,0,.12)" stroke-width="2"/>'
    if kind=="cargo": return f'<rect x="101" y="194" width="27" height="92" rx="9" fill="{c}"/><rect x="132" y="194" width="27" height="92" rx="9" fill="{c}"/><rect x="104" y="232" width="14" height="16" rx="3" fill="rgba(0,0,0,.12)"/><rect x="142" y="232" width="14" height="16" rx="3" fill="rgba(0,0,0,.12)"/>'
    if kind=="dress": return f'<path d="M100 194 h60 l14 66 q-44 10 -88 0z" fill="{c}"/><rect x="110" y="258" width="14" height="28" rx="6" fill="{skin}"/><rect x="136" y="258" width="14" height="28" rx="6" fill="{skin}"/>'
    return f'<rect x="102" y="194" width="25" height="92" rx="10" fill="{c}"/><rect x="133" y="194" width="25" height="92" rx="10" fill="{c}"/>'
def outfit(top,jacket=None,jl=None):
    s=f'<path d="M92 122 q2 -16 22 -18 h32 q20 2 22 18 l-4 76 q-34 6 -68 0z" fill="{top}"/>'
    if jacket:  # open jacket/cardigan over the top
        jl=jl or jacket
        s+=f'<path d="M92 122 q2 -16 22 -18 h6 l6 96 q-17 2 -34 -2z" fill="{jacket}"/><path d="M168 122 q-2 -16 -22 -18 h-6 l-6 96 q17 2 34 -2z" fill="{jacket}"/>'
        s+=f'<path d="M114 104 l8 26 l-6 4z M146 104 l-8 26 l6 4z" fill="{jl}"/>'
    return s
def adult(m,skin,top,bottom_c,shoe_c,no_arms=False,bottom="slim",jacket=None,lapel=None,sleeve=None,hair_back="",hair_front="",extra_back="",extra="",lashes=False,belt=None,strap=""):
    sh='<ellipse cx="130" cy="298" rx="62" ry="8" fill="#000" opacity=".08"/>'
    neck=f'<rect x="121" y="96" width="18" height="16" rx="6" fill="{skin}"/>'
    b=bottoms(bottom,bottom_c,skin)+sneakers(shoe_c)
    belt_s=f'<rect x="98" y="192" width="64" height="7" rx="3" fill="{belt}"/><rect x="126" y="191" width="9" height="9" rx="2" fill="#ffd166"/>' if belt else ''
    bulge=(f'<ellipse cx="130" cy="172" rx="42" ry="25" fill="{jacket or top}"/>' if m in ("stuffed","doze") else '')
    crease=('<path d="M110 190 q20 8 40 0" stroke="rgba(0,0,0,.10)" stroke-width="3" fill="none" stroke-linecap="round"/>' if m in ("stuffed","doze") else '')
    return sh+hair_back+extra_back+b+bulge+outfit(top,jacket,lapel)+crease+belt_s+neck+strap+('' if no_arms else arms(m,sleeve or jacket or top,skin))+face({'candle':'read','mug':'calm','popcorn':'happy','vibe':'calm'}.get(m,m),skin,lashes)+hair_front+extra+(gasp_hands(skin) if m=="gasp" and not no_arms else '')+(vibe_hand(skin) if m=="vibe" and not no_arms else '')+(phone_front(skin) if m=="scroll" and not no_arms else '')

HAIR={
 # Milo: oversized sage hoodie under an open denim jacket, cargo trousers, chunky sneakers, crossbody bag
 "Milo":dict(skin="#f2c9a5",top="#a8cfac",jacket="#6f8fb8",lapel="#5c7aa2",bottom="cargo",bottom_c="#4a4e5e",shoe_c="#f4f1ea",
   strap='<path d="M100 112 l62 82" stroke="#3b3540" stroke-width="5" stroke-linecap="round"/><rect x="152" y="182" width="26" height="20" rx="6" fill="#3b3540"/>',
   extra='<path d="M110 106 q20 14 40 0" stroke="#8fbf95" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M126 114 v18 M134 114 v18" stroke="#f4f1ea" stroke-width="2.6" stroke-linecap="round"/>'
         '<path d="M90 62 q-6 -48 40 -48 q46 0 40 48 q-8 -18 -20 -23 q2 10 -6 13 q-4 -13 -18 -15 q-6 13 -18 13 q0 -10 -5 -15 q-7 12 -13 27z" fill="#6b4a32"/>'),
 # Juno: cream oversized cardigan over a lilac tee, wide-leg jeans, headphones, tote bag
 "Juno":dict(skin="#e8b48f",top="#b8a6e6",jacket="#f1e6d6",lapel="#e2d3bd",bottom="wide",bottom_c="#5d7fb5",shoe_c="#f4d35e",lashes=True,
   hair_back='<path d="M88 58 q-8 84 6 104 h72 q14 -20 6 -104z" fill="#3b2a4a"/>',
   extra='<path d="M90 68 q0 -52 40 -52 q40 0 40 52 q-10 -15 -20 -19 q-10 11 -20 11 q-10 0 -20 -11 q-10 4 -20 19z" fill="#3b2a4a"/>'
         '<path d="M86 64 q-2 -56 44 -58 q46 2 44 58" stroke="#ff8fa3" stroke-width="5" fill="none"/><rect x="80" y="54" width="13" height="24" rx="6" fill="#ff8fa3"/><rect x="167" y="54" width="13" height="24" rx="6" fill="#ff8fa3"/>'
         '<path d="M160 118 q20 30 14 70" stroke="#c9b28f" stroke-width="4" fill="none"/><rect x="160" y="182" width="34" height="38" rx="6" fill="#e8dcc6"/><circle cx="177" cy="200" r="6" fill="#ff8fa3"/>'),
 # Kemi: tailored mustard blazer over white top, belted black wide trousers, gold hoops, long braids
 "Kemi":dict(skin="#7a4f36",top="#ffffff",jacket="#e0a43a",lapel="#c98c26",bottom="wide",bottom_c="#2a2734",shoe_c="#2a2734",belt="#2a2734",lashes=True,
   hair_back='<path d="M97 58 q-14 60 -8 128" stroke="#1d1410" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M163 58 q14 60 8 128" stroke="#1d1410" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M104 60 q-8 50 -2 104" stroke="#1d1410" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M156 60 q8 50 2 104" stroke="#1d1410" stroke-width="9" fill="none" stroke-linecap="round"/>',
   extra='<path d="M90 64 q2 -50 40 -50 q38 0 40 50 q-14 -28 -40 -30 q-26 2 -40 30z" fill="#1d1410"/><path d="M130 15 v20" stroke="#3a2a22" stroke-width="2"/>'
         '<circle cx="90" cy="80" r="6" stroke="#ffd166" stroke-width="2.6" fill="none"/><circle cx="170" cy="80" r="6" stroke="#ffd166" stroke-width="2.6" fill="none"/>'),
 # Amara: sage midi dress with a soft pink cardigan, white sneakers, high curly bun, gold necklace
 "Amara":dict(skin="#8a5a3b",top="#9cc9a8",jacket="#f4a6b8",lapel="#e48aa0",bottom="dress",bottom_c="#9cc9a8",shoe_c="#ffffff",lashes=True,
   hair_back='<circle cx="130" cy="14" r="26" fill="#2b1d16"/><circle cx="112" cy="20" r="12" fill="#2b1d16"/><circle cx="148" cy="20" r="12" fill="#2b1d16"/>',
   extra='<path d="M90 66 q2 -52 40 -52 q38 0 40 52 q-14 -26 -40 -28 q-26 2 -40 28z" fill="#2b1d16"/>'
         '<circle cx="91" cy="78" r="3.4" fill="#ffd166"/><circle cx="169" cy="78" r="3.4" fill="#ffd166"/><path d="M118 108 q12 12 24 0" stroke="#ffd166" stroke-width="2" fill="none"/><circle cx="130" cy="114" r="3" fill="#ffd166"/>'),
}
def person_adult(name,m,no_arms=False): return adult(m,no_arms=no_arms,**HAIR[name])
