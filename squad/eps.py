import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from fmt import *
EPS={}
def ep(n,slug,title,caption,tags):
    def deco(f): EPS[n]=dict(slug=slug,title=title,caption=caption,tags=tags,make=f); return f
    return deco

@ep(2,"ep02-milo-at-3am","Milo's Brain at 3AM 😵‍💫 #shorts",
 "3am and your brain says \"remember this?\" 😵‍💫 who else?? 🙋\n\n#thesoftsquad #relatable #overthinking #3am #animation #shorts",
 ["overthinking","3am thoughts","relatable","the soft squad","animation"])
def _():
    return build([
     hook("3:07 AM.<br>Milo's brain:",card("<small>brain · just now</small>hey. you awake? 👀",40),mood="sad"),
     who("Milo","“Remember when you waved back…”",sub="…and they were waving at the person behind you",moods=[[0,"sad"]],dur=4.6),
     who("Milo","“…and the waiter said ‘enjoy your meal’”",sub="and you said “you too” 💀",moods=[[0,"sad"]],dur=4.4),
     who("Kemi","“Milo. That was 2019.”",sub="*goes back to sleep*",dur=3.8),
     who("Juno","“I remember it too.”",sub="(not helping, Juno)",moods=[[0,"sad"]],dur=3.6),
     who("Toffee","*sleeps directly on Milo's face*",sub="problem solved 😌",moods=[[0,"spark"],[1.6,"happy"]],dur=3.8,size=70),
     endcard("Who else does<br>this at 3am?","Comment 🙋 if it's you"),
    ])

@ep(3,"ep03-plans-cancelled","When the Plans Get Cancelled 🫠 #shorts",
 "\"hey… can we reschedule?\" 🫠 which one are you? 👇\n\n#thesoftsquad #relatable #introvert #friends #animation #shorts",
 ["plans cancelled","introvert","relatable","the soft squad","animation"])
def _():
    return build([
     hook("When the plans<br>get cancelled",phone("Bestie","hey… can we reschedule? 🥺"),mood="spark"),
     who("Kemi","*already dressed*",sub="*already left the house*",moods=[[0,"happy"],[1.6,"sad"]],size=84),
     who("Milo","“Oh no… anyway 🥳”",sub="*throws a tiny party*",moods=[[0,"spark"]]),
     who("Juno","*secretly relieved*",sub="“It's totally fine!!” (it's a gift)",moods=[[0,"happy"]]),
     who("Amara","“No worries at all!! 💗”",sub="(was looking forward to it all week)",moods=[[0,"happy"],[1.6,"sad"]],dur=4.4),
     who("Toffee","*was never going anyway*",sub="*already in pyjamas since 2pm*",moods=[[0,"happy"]],size=74),
     endcard(),
    ])

@ep(4,"ep04-toffee-judges-routine","Toffee Judges Kemi's Morning Routine 🐱 #shorts",
 "the 5am morning routine vs. Toffee 😂 who wins? 👇\n\n#thesoftsquad #morningroutine #relatable #funny #animation #shorts",
 ["morning routine","5am","funny","the soft squad","animation"])
def _():
    return build([
     hook("Kemi's 5AM<br>morning routine",card("<small>alarm · 5:00 AM</small>⏰ RISE AND GRIND",40),mood="spark"),
     who("Kemi","Step 1: cold shower 🥶","",moods=[[0,"spark"]],dur=3.2),
     who("Toffee","*judging*","",moods=[[0,"sad"]],dur=2.6,size=96),
     who("Kemi","Step 2: journal<br>3 gratitudes ✍️",moods=[[0,"happy"]],dur=3.4),
     who("Toffee","*still judging*",moods=[[0,"sad"]],dur=2.6,size=96),
     who("Kemi","Step 3: green smoothie 🥬",sub="*it's 5:12 AM*",moods=[[0,"spark"]],dur=3.6),
     who("Toffee","Toffee's routine:",sub="sleep → snack → sleep → zoomies → sleep",moods=[[0,"happy"]],dur=4.4,size=84),
     group("Who's actually<br>winning? 😴",card("🐱 Toffee: 14 hours of sleep<br>💪 Kemi: 3 hours of sleep",40),dur=4.0),
     endcard("Team Kemi or<br>Team Toffee?","Comment 💪 or 😴",numbers=False),
    ])

@ep(5,"ep05-soft-reminders","Soft Reminders From the Squad 💗 #shorts",
 "a few soft reminders for whoever needs them today 💗 send this to someone\n\n#thesoftsquad #selfcare #softlife #reminder #mentalhealth #shorts",
 ["soft reminders","self care","kindness","the soft squad","animation"])
def _():
    return build([
     hook("A few soft<br>reminders 💗",None,mood="happy",dur=3.0),
     quote("Amara","“You don't have to have it all figured out today.”"),
     quote("Milo","“Rest is productive too.”","even your phone needs charging 🔋"),
     quote("Juno","“Feeling things deeply is not a weakness.”"),
     quote("Kemi","“Small steps still count.”","slow progress is still progress"),
     quote("Toffee","“Drink some water.”","(and maybe take a nap)",mood="spark"),
     endcard("Send this to<br>someone 💗","who needs it today",numbers=False),
    ])

@ep(6,"ep06-texting-styles","Texting Styles of Your Friends 📱 #shorts",
 "every group chat has these 5 😂 which one are you? 👇\n\n#thesoftsquad #groupchat #texting #relatable #animation #shorts",
 ["texting styles","group chat","relatable","the soft squad","animation"])
def _():
    return build([
     hook("Texting styles<br>of your friends",phone("Group chat","5 new messages"),mood="spark"),
     who("Amara","The emoji queen",prop=phone("Amara","omg yesss 😭💗✨🥹🫶🎉🌸"),moods=[[0,"spark"]],dur=4.2),
     who("Kemi","Short and scary",prop=phone("Kemi","k."),moods=[[0,"happy"]],dur=3.6),
     who("Milo","Types for 10 minutes…",prop=phone("Milo","lol"),sub="*sends “lol”*",moods=[[0,"sad"],[1.6,"happy"]],dur=4.4),
     who("Juno","The voice note",prop=phone("Juno","🎤 ▶ ━━━━━━━━ 9:47"),moods=[[0,"happy"]],dur=4.0),
     who("Toffee","*leaves everyone on read*",prop=phone("Toffee","Seen ✓✓"),moods=[[0,"spark"]],dur=4.0,size=72),
     endcard(),
    ])

@ep(7,"ep07-at-a-party","Your Friends at a Party 🎉 #shorts",
 "every friend group at a party 😂 which one are you? 👇\n\n#thesoftsquad #party #introvert #relatable #animation #shorts",
 ["party","introvert","friends","the soft squad","animation"])
def _():
    return build([
     hook("Your friends<br>at a party 🎉",None,mood="spark",dur=3.0),
     who("Amara","Hosting everyone",sub="“Have you eaten? Do you need water? 💗”",moods=[[0,"happy"]]),
     who("Kemi","Networking",sub="*hands out 14 business cards*",moods=[[0,"spark"]]),
     who("Milo","Stays near the snacks",sub="*has eaten 40 chips*",moods=[[0,"happy"]]),
     who("Juno","Found the host's cat",sub="*spends the whole party with the cat*",moods=[[0,"spark"]]),
     who("Toffee","Is the cat",sub="*best night of his life*",moods=[[0,"spark"]],size=84),
     endcard("Which one are<br>you at a party?"),
    ])

@ep(8,"ep08-payday","The Squad on Payday 💸 #shorts",
 "payday hits different 💸 which one are you? 👇\n\n#thesoftsquad #payday #money #relatable #animation #shorts",
 ["payday","money","budgeting","the soft squad","animation"])
def _():
    return build([
     hook("When payday<br>finally hits 💸",phone("Bank","💰 Payment received"),mood="spark"),
     who("Kemi","*opens the budget spreadsheet*",sub="every cent has a job 📊",moods=[[0,"spark"]],size=70),
     who("Milo","“I deserve a treat.”",sub="*the treat is 6 treats*",moods=[[0,"happy"]]),
     who("Juno","“Saving for emergencies.”",sub="(the emergency is concert tickets)",moods=[[0,"happy"]]),
     who("Amara","*buys gifts for everyone else*",sub="has $3 left for herself",moods=[[0,"happy"],[1.6,"sad"]],size=70),
     who("Toffee","*receives one (1) fish treat*",sub="richest cat alive 🐟",moods=[[0,"spark"]],size=74),
     endcard("Which one are<br>you on payday?"),
    ])

@ep(9,"ep09-things-that-are-okay","Things That Are Actually Okay 🌱 #shorts",
 "gentle permission slips from the squad 🌱 which one did you need today?\n\n#thesoftsquad #selfcare #softlife #reminder #mentalhealth #shorts",
 ["self care","its okay","soft life","the soft squad","animation"])
def _():
    return build([
     hook("Things that are<br>actually okay 🌱",None,mood="happy",dur=3.0),
     quote("Juno","It's okay to leave early.","your social battery is real 🔋"),
     quote("Kemi","It's okay to say no.","“no” is a full sentence"),
     quote("Milo","It's okay to start over.","as many times as you need"),
     quote("Amara","It's okay to ask for help.","you'd help them too 💗"),
     quote("Toffee","It's okay to nap.","Toffee approves 🐾",mood="spark"),
     endcard("Which did you<br>need today?","Tell us in the comments 💬",numbers=False),
    ])

@ep(10,"ep10-sunday-night","Sunday Night Feelings 🌙 #shorts",
 "sunday night before monday 🌙 which one are you? 👇 (you've got this week 💪)\n\n#thesoftsquad #sundayscaries #monday #relatable #animation #shorts",
 ["sunday scaries","monday","relatable","the soft squad","animation"])
def _():
    return build([
     hook("Sunday night<br>before Monday 🌙",card("<small>calendar · tomorrow</small>📅 MONDAY",40),mood="sad"),
     who("Milo","*remembers every task at once*",sub="😵‍💫😵‍💫😵‍💫",moods=[[0,"sad"]],size=70),
     who("Kemi","*colour-codes the whole week*",sub="Monday: ready. 📒",moods=[[0,"spark"]],size=70),
     who("Juno","“Where did the weekend go?”",sub="*stares out the window*",moods=[[0,"sad"]]),
     who("Amara","*texts everyone*",prop=phone("Amara","you've got this week!! 💗"),moods=[[0,"happy"]]),
     who("Toffee","“What's a Monday?”",sub="*every day is Saturday*",moods=[[0,"spark"]]),
     endcard("You've got<br>this week 💪","Which one are you? 👇"),
    ])


# ---------- "What if you could see..." series ----------
def meter(label,val,color,pct=None,size=84):
    bar=f'<div style="height:22px;background:#eee8f2;border-radius:11px;margin-top:10px;overflow:hidden"><div style="width:{pct}%;height:100%;background:{color};border-radius:11px"></div></div>' if pct is not None else ''
    return (f'<div style="background:#fff;border-radius:36px;padding:18px 30px 22px;box-shadow:0 10px 30px rgba(0,0,0,.12);font-family:Poppins,sans-serif;text-align:center">'
            f'<div style="font-size:30px;color:#8a8399;font-weight:500">{label}</div>'
            f'<div style="font-size:{size}px;font-weight:700;color:{color};line-height:1.1">{val}</div>{bar}</div>')
def chip(val,color):
    return f'<div style="background:#fff;border-radius:24px;padding:6px 0;box-shadow:0 6px 16px rgba(0,0,0,.12);font:700 34px Poppins,sans-serif;color:{color};text-align:center">{val}</div>'
def wif_hook(title,chips,prop=None,prop_w=520,tchip=(0,0)):  # tchip: nudge Toffee's chip (dx,dy) off a raised hand
    b=hook(title,prop,mood="spark",dur=3.2,size=74,prop_x=(1080-prop_w)//2,prop_w=prop_w)
    for i,(n,x,y,w) in enumerate(SQ):
        v,c=chips[n]; cw=150; cx=x+w//2-cw//2
        b["els"].append(H(chip(v,c),cx+(tchip[0] if n=="Toffee" else 0),y-80 if n!="Toffee" else y-70+tchip[1],cw,t0=0.35+0.12*i))
    b["sfx"]+= [(0.35+0.12*i,"pop") for i in range(5)]
    return b
def reveal(name,line,label,val,color,pct=None,sub=None,moods=None,dur=4.2,size=76,swap=None,msize=84):
    b=who(name,line,sub=sub,prop=meter(label,val,color,pct,size=msize),moods=moods,dur=dur,size=size,prop_w=560,prop_y=400)
    if swap:  # (time, val, color, pct): meter changes mid-beat
        t,v2,c2,p2=swap; m=b["els"][2]
        m["kf"]=m["kf"]+[[t-0.05,{"o":1}],[t,{"o":0}]]
        x=(1080-560)//2
        b["els"].insert(3,H(meter(label,v2,c2,p2,size=msize),x,400,560,kf=[[t-0.01,{"x":x,"y":400,"s":1.25,"o":0}],[t,{"x":x,"y":400,"s":1.25,"o":1}],[t+0.35,{"x":x,"y":400,"s":1,"o":1},"back"]]))
        b["sfx"].append((t,"buzz"))
    return b

RED,AMB,GRN,PUR="#e0475b","#e39b2d","#3aa46a","#7a5fc0"
TOF="#b06a2c"

@ep(11,"ep11-what-if-social-battery","What If You Could See Everyone's Social Battery? 🔋 #shorts",
 "what if you could see everyone's social battery? 🔋 which one are you? 👇\n\nwhat's your battery at right now? drop a % 💬\n\n#thesoftsquad #socialbattery #introvert #relatable #animation #shorts",
 ["social battery","introvert","what if","the soft squad","animation"])
def _():
    return build([
     wif_hook("What if you could see<br>everyone's social battery? 🔋",
        {"Milo":("47%",AMB),"Kemi":("100%",GRN),"Juno":("2%",RED),"Amara":("100%",GRN),"Toffee":("∞",PUR)}),
     reveal("Kemi","Kemi: fully charged","🔋 social battery","100%",GRN,100,sub="*hosting a brunch for 30 people*",moods=[[0,"spark"]]),
     reveal("Milo","Milo: 47%","🔋 social battery","47%",AMB,47,sub="drops 10% every time someone says “quick call?”",moods=[[0,"happy"],[1.6,"sad"]]),
     reveal("Juno","Juno: 2%","🔋 social battery","2%",RED,2,sub="*has been at the party for 4 minutes*",moods=[[0,"sad"]]),
     reveal("Amara","Amara: 100%… right?","🔋 social battery","100%",GRN,100,sub="(she was hiding it the whole time)",moods=[[0,"happy"],[2.0,"sad"]],swap=(2.0,"0%",RED,0),dur=4.6),
     reveal("Toffee","Toffee: ∞","🔋 social battery","∞",PUR,None,sub="has never been charged. never needed it.",moods=[[0,"spark"]]),
     endcard("What's your<br>battery at? 🔋","Drop your % in the comments 👇",numbers=False),
    ])

@ep(12,"ep12-what-if-overthinking","What If You Could See Everyone's Overthinking Level? 🧠 #shorts",
 "what if you could see everyone's overthinking level? 🧠 which one are you? 👇\n\nrate your overthinking 1-10 in the comments 💬\n\n#thesoftsquad #overthinking #relatable #anxiety #animation #shorts",
 ["overthinking","what if","relatable","the soft squad","animation"])
def _():
    return build([
     wif_hook("What if you could see<br>everyone's overthinking level? 🧠",
        {"Milo":("???",RED),"Kemi":("3",GRN),"Juno":("88",AMB),"Amara":("64",AMB),"Toffee":("0",PUR)}),
     reveal("Kemi","Kemi: 3","🧠 overthinking level","3",GRN,3,sub="already decided. moving on.",moods=[[0,"spark"]]),
     reveal("Amara","Amara: 64","🧠 overthinking level","64",AMB,64,sub="*rewrote “ok” 9 times before sending*",moods=[[0,"happy"],[1.6,"sad"]]),
     reveal("Juno","Juno: 88","🧠 overthinking level","88",AMB,88,sub="*still thinking about a dream from 2021*",moods=[[0,"sad"]]),
     reveal("Milo","Milo: …","🧠 overthinking level","99",RED,99,sub="⚠️ brain overheating ⚠️",moods=[[0,"sad"]],swap=(1.6,"9,999+",RED,100),dur=4.6),
     reveal("Toffee","Toffee: 0","🧠 overthinking level","0",PUR,0,sub="thinks about nothing. pure peace. 🐾",moods=[[0,"happy"]]),
     endcard("What's your<br>level? 🧠","Rate yourself 1–10 in the comments 👇",numbers=False),
    ])

@ep(13,"ep13-what-if-sleep","What If You Could See How Much Sleep Everyone Got? 😴 #shorts",
 "what if you could see how much sleep everyone actually got? 😴 which one are you? 👇\n\nhow many hours did YOU get last night? 💬\n\n#thesoftsquad #sleep #tired #relatable #animation #shorts",
 ["sleep","tired","what if","the soft squad","animation"])
def _():
    return build([
     wif_hook("What if you could see<br>how much sleep everyone got? 😴",
        {"Milo":("2h",RED),"Kemi":("4h",AMB),"Juno":("11h",GRN),"Amara":("6h",AMB),"Toffee":("19h",PUR)}),
     reveal("Kemi","Kemi: 4 hours","😴 sleep last night","4h",AMB,33,sub="“sleep is for people without goals” 💪",moods=[[0,"spark"]]),
     reveal("Milo","Milo: 2 hours","😴 sleep last night","2h",RED,16,sub="brain replayed 2019 again 😵‍💫",moods=[[0,"sad"]]),
     reveal("Amara","Amara: 6 hours","😴 sleep last night","6h",AMB,50,sub="woke up to answer everyone's texts 💗",moods=[[0,"happy"]]),
     reveal("Juno","Juno: 11 hours","😴 sleep last night","11h",GRN,92,sub="…still tired",moods=[[0,"happy"],[1.6,"sad"]]),
     reveal("Toffee","Toffee: 19 hours","😴 sleep last night","19h",PUR,100,sub="and a nap after this 🐾",moods=[[0,"spark"]]),
     endcard("How much did<br>you sleep? 😴","Tell us in the comments 👇",numbers=False),
    ])

@ep(14,"ep14-what-if-love-language","What If You Could See Everyone's Love Language? 💗 #shorts",
 "what if you could see everyone's love language? 💗 which one are you? 👇\n\nwhat's YOUR love language? tell us in the comments 💬\n\n#thesoftsquad #lovelanguage #relatable #friendship #animation #shorts",
 ["love language","what if","relatable","the soft squad","animation"])
def _():
    L="💗 love language"
    return build([
     wif_hook("What if you could see<br>everyone's love language? 💗",
        {"Milo":("words",GRN),"Kemi":("acts",AMB),"Juno":("time",PUR),"Amara":("gifts?",RED),"Toffee":("touch",TOF)},
        prop=card("<small>the 5 love languages</small>words · acts · time<br>gifts · touch",46),prop_w=640),
     reveal("Kemi","Kemi's love language:",L,"acts of service",AMB,None,sub="*already fixed your CV*",moods=[[0,"spark"]],msize=58),
     reveal("Milo","Milo's love language:",L,"words of affirmation",GRN,None,sub="*3 drafts later: “hey”*",moods=[[0,"happy"],[1.6,"sad"]],msize=46),
     reveal("Juno","Juno's love language:",L,"quality time",PUR,None,sub="*sits with you in silence*",moods=[[0,"calm"]],msize=58),
     reveal("Amara","Amara's love language:",L,"gifts 🎁",RED,None,sub="*knows your dog's birthday*",moods=[[0,"happy"],[2.0,"spark"]],swap=(2.0,"all five 💗",RED,None),dur=4.6,msize=58),
     reveal("Toffee","Toffee's love language:",L,"physical touch",TOF,None,sub="*4-second cuddles only*",moods=[[0,"spark"]],msize=58),
     endcard("What's your<br>love language?","Tell us in the comments 👇",numbers=False),
    ])

@ep(15,"ep15-what-if-friendsgiving","What If You Could See What Everyone Brings to Friendsgiving? 🦃 #shorts",
 "what if you could see what everyone's bringing to friendsgiving? 🦃 which one are you? 👇\n\nwhat are YOU bringing this year? tell us in the comments 💬\n\n#thesoftsquad #friendsgiving #thanksgiving #relatable #friends #animation #shorts",
 ["friendsgiving","thanksgiving","what if","the soft squad","animation"])
def _():
    L="🦃 Friendsgiving"
    return build([
     wif_hook("What if you could see<br>what everyone brings<br>to Friendsgiving? 🦃",
        {"Milo":("chips",AMB),"Kemi":("menu",GRN),"Juno":("ice",PUR),"Amara":("pies",RED),"Toffee":("none",TOF)}),
     reveal("Kemi","Kemi is bringing:",L,"3-course menu",GRN,None,sub="*with printed name cards*",moods=[[0,"spark"]],msize=58),
     reveal("Milo","Milo is bringing:",L,"1 bag of chips",AMB,None,sub="*half-eaten in the car*",moods=[[0,"happy"],[1.6,"sad"]],msize=58),
     reveal("Juno","Juno is bringing:",L,"a bag of ice 🧊",PUR,None,sub="*arrives 2 hours late*",moods=[[0,"calm"]],msize=58),
     reveal("Amara","Amara is bringing:",L,"4 pies 🥧",RED,None,sub="*+ tupperware for all*",moods=[[0,"happy"],[2.0,"spark"]],swap=(2.0,"everything 💗",RED,None),dur=4.6,msize=58),
     reveal("Toffee","Toffee is bringing:",L,"none 🐾",TOF,None,sub="*arms open. for the turkey.*",moods=[[0,"spark"]],msize=58),
     endcard("What are you<br>bringing? 🦃","Tell us in the comments 👇",numbers=False),
    ])

@ep(16,"ep16-what-if-sunday-scaries","What If You Could See Everyone's Sunday Scaries? 😰 #shorts",
 "what if you could see everyone's sunday scaries? 😰 which one are you? 👇\n\nwhat % are your sunday scaries at right now? drop it below 💬\n\n#thesoftsquad #sundayscaries #sundaynight #relatable #adulting #animation #shorts",
 ["sunday scaries","sunday night","what if","the soft squad","animation"])
def _():
    L="😰 Sunday scaries"
    return build([
     wif_hook("What if you could see<br>everyone's Sunday scaries? 😰",
        {"Milo":("73%",AMB),"Kemi":("0%",GRN),"Juno":("100%",RED),"Amara":("40%",AMB),"Toffee":("0%",PUR)}),
     reveal("Juno","Juno: 100%",L,"100%",RED,100,sub="*it started at breakfast*",moods=[[0,"sad"]]),
     reveal("Amara","Amara: 40%",L,"40%",AMB,40,sub="*remembered Friday's email*",moods=[[0,"happy"],[1.6,"calm"]]),
     reveal("Milo","Milo: 73%",L,"73%",AMB,73,sub="*opened his laptop “just to check”… 3 hours ago*",moods=[[0,"sad"]]),
     reveal("Kemi","Kemi: totally calm?",L,"0%",GRN,0,sub="*just remembered the 9am presentation*",moods=[[0,"spark"],[2.0,"sad"]],swap=(2.0,"97%",RED,97),dur=4.6),
     reveal("Toffee","Toffee: 0%",L,"0%",PUR,0,sub="*has never had a Monday*",moods=[[0,"happy"]]),
     endcard("What's your<br>% today? 😰","Drop your % below 👇",numbers=False),
    ])

# browser-style "tabs open in your head" prop
def tabs(label,count,color,titles,sound=None,size=84):
    strip="".join(f'<div style="flex:1;min-width:0;background:{"#fff" if i==0 else "#ece6f1"};border-radius:14px 14px 0 0;padding:8px 12px;font-size:26px;color:#5a536a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:left">{"🔊 " if sound==i else ""}{t}</div>' for i,t in enumerate(titles))
    return (f'<div style="background:#fff;border-radius:30px;box-shadow:0 10px 30px rgba(0,0,0,.12);font-family:Poppins,sans-serif;overflow:hidden">'
            f'<div style="display:flex;gap:6px;background:#d9d1e2;padding:12px 14px 0">{strip}</div>'
            f'<div style="padding:14px 24px 20px;text-align:center"><div style="font-size:30px;color:#8a8399;font-weight:500">{label}</div>'
            f'<div style="font-size:{size}px;font-weight:700;color:{color};line-height:1.1">{count}</div></div></div>')
def treveal(name,line,count,color,titles,sub=None,moods=None,dur=4.2,sound=None,swap=None,msize=84):
    L="🗂️ tabs open in their head"
    b=who(name,line,sub=sub,prop=tabs(L,count,color,titles,sound,msize),moods=moods,dur=dur,size=76,prop_w=600,prop_y=400)
    if swap:
        t,c2,col2,ti2,snd2=swap; m=b["els"][2]
        m["kf"]=m["kf"]+[[t-0.05,{"o":1}],[t,{"o":0}]]
        x=(1080-600)//2
        b["els"].insert(3,H(tabs(L,c2,col2,ti2,snd2,msize),x,400,600,kf=[[t-0.01,{"x":x,"y":400,"s":1.25,"o":0}],[t,{"x":x,"y":400,"s":1.25,"o":1}],[t+0.35,{"x":x,"y":400,"s":1,"o":1},"back"]]))
        b["sfx"].append((t,"buzz"))
    return b

@ep(17,"ep17-what-if-tabs","What If You Could See How Many Tabs Are Open in Everyone's Head? 🗂️ #shorts",
 "what if you could see how many tabs are open in everyone's head? 🗂️ which one are you? 👇\n\nhow many tabs are open in YOUR head right now? drop the number 💬\n\n#thesoftsquad #overthinking #mentalload #relatable #adulting #animation #shorts",
 ["tabs open in my head","mental load","what if","relatable","the soft squad","animation"])
def _():
    return build([
     wif_hook("What if you could see<br>how many tabs are open<br>in everyone's head? 🗂️",
        {"Milo":("64",AMB),"Kemi":("3",GRN),"Juno":("213",RED),"Amara":("12",GRN),"Toffee":("1",PUR)}),
     treveal("Kemi","Kemi: 3 tabs","3",GRN,["to-do list","gym 6am","calendar"],sub="*closes each one the second it's done*",moods=[[0,"spark"]]),
     treveal("Milo","Milo: 64 tabs","64",AMB,["emails","2019 😬","…"],sub="*music is playing in one. can't find which* 🎵",moods=[[0,"happy"],[1.6,"listen"]]),
     treveal("Juno","Juno: 213 tabs","213",RED,["read later","read later","read later"],sub="*all “read later”. none read.*",moods=[[0,"calm"]]),
     treveal("Amara","Amara: just a few?","12",GRN,["my plans","groceries","…"],sub="*+ everyone else's problems*",moods=[[0,"happy"],[2.0,"sad"]],swap=(2.0,"146",RED,["kemi's cv","milo's crush","…"],None),dur=4.8),
     treveal("Toffee","Toffee: 1 tab","1",PUR,["🐟 snacks"],sub="*open since 2022.<br>no regrets.*",moods=[[0,"happy"]]),
     endcard("Tabs open in<br>your head? 🗂️","Drop your number below 👇",numbers=False),
    ])

@ep(18,"ep18-what-if-family-dinner","What If You Could See Everyone's Stress Level at Family Dinner? 🦃 #shorts",
 "what if you could see everyone's stress level at family dinner? 🦃 which one are you? 👇\n\nwhat's the one question you're dreading at the table this year? 💬\n\n#thesoftsquad #thanksgiving #familydinner #holidays #relatable #animation #shorts",
 ["family dinner","thanksgiving","holiday stress","what if","the soft squad","animation"])
def _():
    L="🦃 family-dinner stress"
    return build([
     wif_hook("What if you could see<br>everyone's stress level<br>at family dinner? 🦃",
        {"Milo":("88%",RED),"Kemi":("12%",GRN),"Juno":("61%",AMB),"Amara":("30%",GRN),"Toffee":("0%",PUR)},
        prop=card("<small>family group chat · now</small>dinner at 4. don't be late!",40),prop_w=680),
     reveal("Milo","Milo: 88%",L,"88%",RED,88,sub="*rehearsed “work's great!”<br>the whole drive*",moods=[[0,"forced"]]),
     reveal("Juno","Juno: 61%",L,"61%",AMB,61,sub="*seated at the kids'<br>table. again.*",moods=[[0,"deadpan"]]),
     reveal("Amara","Amara: 30%",L,"30%",GRN,30,sub="*volunteered to wash up.<br>2 hours, zero questions*",moods=[[0,"happy"]]),
     reveal("Kemi","Kemi: totally calm?",L,"12%",GRN,12,sub="*then auntie asked:<br>“so… seeing anyone?”*",moods=[[0,"spark"],[2.0,"sad"]],swap=(2.0,"100%",RED,100),dur=4.8),
     reveal("Toffee","Toffee: 0%",L,"0%",PUR,0,sub="*will hug anyone<br>holding turkey*",moods=[[0,"spark"]]),
     endcard("What's your<br>stress level? 🦃","Drop your % below 👇",numbers=False),
    ])


@ep(19,"ep19-what-if-travel-patience","What If You Could See Everyone's Holiday Travel Patience? ✈️ #shorts",
 "what if you could see everyone's holiday travel patience? ✈️ which one are you? 👇\n\nwhat's the worst travel delay you've ever survived? 💬\n\n#thesoftsquad #holidaytravel #thanksgiving #airport #relatable #animation #shorts",
 ["holiday travel","airport delay","thanksgiving travel","what if","relatable","the soft squad","animation"])
def _():
    L="✈️ travel patience"
    return build([
     wif_hook("What if you could see<br>everyone's patience<br>at the airport? ✈️",
        {"Milo":("9%",RED),"Kemi":("100%",GRN),"Juno":("54%",AMB),"Amara":("95%",GRN),"Toffee":("0%",RED)},
        prop=card("<small>gate B12 · now</small>flight 214: DELAYED ⏳",40),prop_w=680),
     reveal("Juno","Juno: 54%",L,"54%",AMB,54,sub="*headphones on.<br>pretending it's a spa*",moods=[[0,"calm"]]),
     reveal("Milo","Milo: 9%",L,"9%",RED,9,sub="*4th gate change.<br>stopped running at 2*",moods=[[0,"deadpan"]]),
     reveal("Amara","Amara: 95%",L,"95%",GRN,95,sub="*made friends with<br>the whole gate*",moods=[[0,"happy"]]),
     reveal("Kemi","Kemi: totally calm?",L,"100%",GRN,100,sub="*then they said:<br>“the flight's overbooked”*",moods=[[0,"spark"],[2.0,"forced"]],swap=(2.0,"3%",RED,3),dur=4.8),
     reveal("Toffee","Toffee: 0%",L,"0%",RED,0,sub="*has meowed since<br>security. 2 hours.*",moods=[[0,"yowl"]]),
     endcard("What's your<br>patience at? ✈️","Drop your % below 👇",numbers=False),
    ])


@ep(20,"ep20-what-if-food-coma","What If You Could See How Full Everyone Is After Thanksgiving Dinner? 🥧 #shorts",
 "what if you could see how full everyone is after thanksgiving dinner? 🥧 which one are you? 👇\n\nbe honest: how many plates did you have? 💬\n\n#thesoftsquad #thanksgiving #foodcoma #thanksgivingdinner #relatable #animation #shorts",
 ["thanksgiving","food coma","thanksgiving dinner","what if","relatable","the soft squad","animation"])
def _():
    L="🥧 how full"
    return build([
     wif_hook("What if you could see<br>how full everyone is<br>after Thanksgiving? 🥧",
        {"Milo":("140%",RED),"Kemi":("60%",GRN),"Juno":("97%",AMB),"Amara":("85%",AMB),"Toffee":("300%",PUR)},
        prop=card("<small>family group chat · now</small>pie in 10 mins! 🥧",40),prop_w=680),
     reveal("Juno","Juno: 97%",L,"97%",AMB,97,sub="*food coma. eyes closed<br>mid-conversation*",moods=[[0,"doze"]]),
     reveal("Amara","Amara: 85%",L,"85%",AMB,85,sub="*heard “pie’s ready!”<br>and suddenly found room*",moods=[[0,"happy"]]),
     reveal("Milo","Milo: 140%",L,"140%",RED,100,sub="*went back for thirds.<br>regrets nothing (yet)*",moods=[[0,"stuffed"]]),
     reveal("Kemi","Kemi: pacing herself?",L,"60%",GRN,60,sub="*then grandma brought<br>out a second pie*",moods=[[0,"spark"],[2.0,"deadpan"]],swap=(2.0,"150%",RED,100),dur=4.8),
     reveal("Toffee","Toffee: 300%",L,"300%",PUR,100,sub="*one bite of turkey.<br>asleep for 6 hours*",moods=[[0,"coma"]]),
     endcard("How full<br>are you? 🥧","Drop your % below 👇",numbers=False),
    ])


@ep(21,"ep21-what-if-black-friday","What If You Could See Everyone's Willpower on Black Friday? 🛍️ #shorts",
 "what if you could see everyone's willpower on black friday? 🛍️ which one are you? 👇\n\nbe honest: what's in your cart right now? 💬\n\n#thesoftsquad #blackfriday #shopping #relatable #animation #shorts",
 ["black friday","shopping","willpower","what if","relatable","the soft squad","animation"])
def _():
    L="🛍️ willpower"
    return build([
     wif_hook("What if you could see<br>everyone's willpower<br>on Black Friday? 🛍️",
        {"Milo":("4%",RED),"Kemi":("100%",GRN),"Juno":("92%",GRN),"Amara":("35%",AMB),"Toffee":("0%",RED)},
        prop=card("<small>inbox · now</small>⚡ 70% OFF. 2 hours only.",40),prop_w=680),
     reveal("Juno","Juno: 92%",L,"92%",GRN,92,sub="*hasn't opened one email.<br>unread: 4,012*",moods=[[0,"calm"]]),
     reveal("Milo","Milo: 4%",L,"4%",RED,4,sub="*“just browsing.”<br>cart: 47 items*",moods=[[0,"forced"]]),
     reveal("Amara","Amara: 35%",L,"35%",AMB,35,sub="*bought a gift for everyone.<br>still nothing for herself*",moods=[[0,"gifts"]]),
     reveal("Kemi","Kemi: only the list?",L,"100%",GRN,100,sub="*then her wishlist item<br>went 70% off*",moods=[[0,"spark"],[2.0,"gasp"]],swap=(2.0,"0%",RED,0),dur=4.8),
     reveal("Toffee","Toffee: 0%",L,"0%",RED,0,sub="*the new cat bed arrived.<br>sleeps in the box*",moods=[[0,"box"]]),
     endcard("How's your<br>willpower? 🛍️","Drop your % below 👇",numbers=False),
    ])

def snowy(b,t0):  # soft first-snow flakes drifting in over the beat from t0
    import random; R=random.Random(7)
    dots="".join(f'<circle cx="{R.uniform(20,1060):.0f}" cy="{R.uniform(30,1880):.0f}" r="{R.uniform(4,11):.1f}" fill="#a9c6ec" opacity="{R.uniform(.6,.95):.2f}"/>' for _ in range(70))
    svg=f'<svg viewBox="0 0 1080 1920" width="1080" height="1920" style="filter:drop-shadow(0 0 3px rgba(120,140,190,.55))">{dots}</svg>'
    b["els"].insert(0,H(svg,0,0,1080,kf=[[t0,{"x":0,"y":-60,"o":0}],[t0+0.5,{"x":0,"y":-30,"o":1}],[t0+2.8,{"x":0,"y":40,"o":1},"lin"]]))
    return b

@ep(22,"ep22-what-if-christmas-spirit","What If You Could See Everyone's Christmas Spirit? 🎄 #shorts",
 "what if you could see everyone's christmas spirit? 🎄 which one are you? 👇\n\nbe honest: is your tree already up? 💬\n\n#thesoftsquad #christmas #christmasspirit #christmastree #relatable #animation #shorts",
 ["christmas spirit","christmas tree","holiday season","what if","relatable","the soft squad","animation"])
def _():
    L="🎄 christmas spirit"
    return build([
     wif_hook("What if you could see<br>everyone's Christmas<br>spirit? 🎄",
        {"Milo":("2%",RED),"Kemi":("40%",AMB),"Juno":("70%",GRN),"Amara":("999%",GRN),"Toffee":("500%",PUR)},
        prop=card("<small>squad chat · now</small>tree goes up tonight?? 🎄",40),prop_w=680),
     reveal("Milo","Milo: 2%",L,"2%",RED,2,sub="*“it's still November.”<br>refuses to hum along*",moods=[[0,"deadpan"]]),
     reveal("Juno","Juno: 70%",L,"70%",GRN,70,sub="*hums carols quietly.<br>denies it if asked*",moods=[[0,"calm"]]),
     reveal("Amara","Amara: 999%",L,"999%",GRN,100,sub="*tree up since Nov 1.<br>every gift wrapped*",moods=[[0,"gifts"]]),
     snowy(reveal("Kemi","Kemi: playing it cool?",L,"40%",AMB,40,sub="*then she saw the<br>first snow fall ❄️*",moods=[[0,"spark"],[2.0,"gasp"]],swap=(2.0,"100%",GRN,100),dur=4.8),2.0),
     reveal("Toffee","Toffee: 500%",L,"500%",PUR,100,sub="*found the fairy lights.<br>is now wearing them*",moods=[[0,"lights"]]),
     endcard("How festive<br>are you? 🎄","Drop your % below 👇",numbers=False),
    ])

@ep(24,"ep24-what-if-paycheck","What If You Could See How Much of Everyone's Paycheck Survived Black Friday? 💸 #shorts",
 "what if you could see how much of everyone's paycheck survived black friday? 💸 which one are you? 👇\n\nbe honest: what % is left? 💬\n\n#thesoftsquad #blackfriday #cybermonday #payday #relatable #animation #shorts",
 ["black friday","cyber monday","paycheck","budget","what if","relatable","the soft squad","animation"])
def _():
    L="💸 paycheck left"
    return build([
     wif_hook("What if you could see<br>what's left of<br>everyone's paycheck? 💸",
        {"Milo":("3%",RED),"Kemi":("80%",GRN),"Juno":("96%",GRN),"Amara":("41%",AMB),"Toffee":("100%",PUR)},
        prop=card("<small>bank app · now</small>Black Friday recap:<br>14 purchases 😬",40),prop_w=680),
     reveal("Juno","Juno: 96%",L,"96%",GRN,96,sub="*bought one candle.<br>it smells like “cosy cabin”*",moods=[[0,"candle"]]),
     reveal("Milo","Milo: 3%",L,"3%",RED,3,sub="*“but look how much<br>I SAVED!”*",moods=[[0,"receipt"]]),
     reveal("Amara","Amara: 41%",L,"41%",AMB,41,sub="*every gift bought by noon.<br>broke, but proud*",moods=[[0,"gifts"]]),
     reveal("Kemi","Kemi: on budget?",L,"80%",GRN,80,sub="*then the “final hours”<br>email arrived*",moods=[[0,"calm"],[2.0,"forced"]],swap=(2.0,"22%",RED,22),dur=4.8),
     reveal("Toffee","Toffee: 100%",L,"100%",PUR,100,sub="*has no paycheck.<br>bought nothing. won.*",moods=[[0,"happy"]]),
     endcard("How much<br>survived? 💸","Drop your % below 👇",numbers=False),
    ])

@ep(25,"ep25-okay-this-december","Things That Are Okay to Do This December 🎄 #shorts",
 "things that are okay to do this december 🎄 which one do you need to hear? 👇\n\nwhat's one thing you're giving yourself permission for this month? 💬\n\n#thesoftsquad #december #itsokay #softlife #holidayseason #animation #shorts",
 ["december","its okay","self care","holiday season","soft life","the soft squad","animation"])
def _():
    return build([
     hook("Things that are okay<br>to do in December 🎄",None,mood="happy",dur=3.0,size=84),
     quote("Juno","It's okay to skip<br>the party.","staying in is a plan too 🛋️",mood="mug"),
     quote("Kemi","It's okay if this year<br>didn't go to plan.","you still made it to December 💛",mood=[[0,"sad"],[1.4,"calm"]]),
     quote("Milo","It's okay to rewatch<br>the same film.","for the 6th year in a row 🍿",mood="popcorn"),
     quote("Amara","It's okay to give<br>a little less.","you being there is the gift 💗",mood="onegift"),
     quote("Toffee","It's okay to rest.","Toffee will see you in January 🐾",mood="coma"),
     endcard("What's okay<br>for you? 🎄","Tell us below 👇",numbers=False),
    ])

def noise(b,x=90,y=1060,t0=0.0):  # t0: delay the notes (e.g. to a meter swap)
    T=lambda t:t+t0  # loud-party music notes + sound waves on the far side of the character (x,y = where the svg sits)
    svg=('<svg viewBox="0 0 300 260" width="300" height="260" fill="#8a7fb0">'
         '<path d="M40 60 v70" stroke="#8a7fb0" stroke-width="7"/><ellipse cx="28" cy="132" rx="16" ry="12"/><path d="M40 60 q20 6 30 24" stroke="#8a7fb0" stroke-width="7" fill="none"/>'
         '<path d="M120 20 v66 M168 8 v66 M120 20 l48 -12" stroke="#8a7fb0" stroke-width="7" fill="none"/><ellipse cx="108" cy="88" rx="15" ry="11"/><ellipse cx="156" cy="76" rx="15" ry="11"/>'
         '<path d="M220 140 q20 30 0 60 M245 125 q30 45 0 90 M270 110 q40 60 0 120" stroke="#b4a8d6" stroke-width="7" fill="none" stroke-linecap="round"/></svg>')
    b["els"].insert(len(b["els"])-1,H(svg,x,y,300,kf=[[T(0.3),{"x":x,"y":y+30,"s":1,"o":0}],[T(0.7),{"x":x,"y":y,"s":1,"o":1}],[T(1.6),{"x":x,"y":y-15,"s":1.06,"o":1}],[T(2.6),{"x":x,"y":y,"s":1,"o":1}]]))
    return b

def advent(b):  # an emptied advent calendar standing beside Toffee: every numbered door open, every mould empty, foil wrappers on the floor
    import random; R=random.Random(24)
    cells=""; n=0; nums=list(range(1,25)); R.shuffle(nums)
    for r in range(6):
        for c in range(4):
            w=R.choice([24,27,30]); h=R.choice([28,32]); x=40+c*40+R.uniform(-2,2); y=62+r*40+R.uniform(-2,2)
            cells+=(f'<rect x="{x:.0f}" y="{y:.0f}" width="{w}" height="{h}" rx="4" fill="#6b3524"/>'
                    f'<rect x="{x+3:.0f}" y="{y+3:.0f}" width="{w-6}" height="{h-6}" rx="5" fill="#3a1b12"/>'
                    f'<path d="M{x:.0f} {y:.0f} l-13 5 l0 {h} l13 -5z" fill="#fbf0d8" stroke="#d9bd8c" stroke-width="1"/>'
                    f'<text x="{x-6.5:.0f}" y="{y+h/2+6:.0f}" font-family="Poppins,sans-serif" font-size="11" font-weight="700" fill="#c8323c" text-anchor="middle">{nums[n]}</text>')
            n+=1
    foil=lambda x,y,r: f'<path transform="translate({x} {y}) rotate({r})" d="M-11 -7 l7 -3 l6 4 l8 -2 l2 8 l-5 6 l-8 -1 l-7 4 l-4 -7z" fill="#e8c35a" stroke="#b8902e" stroke-width="1.2"/><path transform="translate({x} {y}) rotate({r})" d="M-5 -3 l6 2 l4 -2" stroke="#fff3c4" stroke-width="2" fill="none"/>'
    svg=(f'<svg viewBox="0 0 470 330" width="470" height="330">'
         f'<ellipse cx="112" cy="316" rx="104" ry="9" fill="rgba(60,40,30,.2)"/>'
         f'<rect x="8" y="12" width="196" height="300" rx="10" fill="#c8323c"/>'
         f'<rect x="8" y="12" width="196" height="300" rx="10" fill="none" stroke="#9e2430" stroke-width="3"/>'
         f'<rect x="8" y="12" width="196" height="40" rx="10" fill="#2f7d55"/><rect x="8" y="38" width="196" height="14" fill="#2f7d55"/>'
         f'<path d="M106 19 l5 10 l11 1 l-8 7 l3 11 l-11 -6 l-11 6 l3 -11 l-8 -7 l11 -1z" fill="#f2c94c"/>'
         f'{cells}{foil(250,312,-10)}{foil(300,318,25)}</svg>')
    b["els"].insert(len(b["els"])-1,H(svg,70,1150,470,kf=[[0.3,{"x":70,"y":1180,"s":1,"o":0}],[0.7,{"x":70,"y":1150,"s":1,"o":1}]]))
    return b

@ep(26,"ep26-what-if-december-ready","What If You Could See How Ready Everyone Is for December? 🎄 #shorts",
 "what if you could see how ready everyone is for december? 🎄 which one are you? 👇\n\nbe honest: how ready are you for tomorrow? 💬\n\n#thesoftsquad #december #christmas #holidayseason #relatable #animation #shorts",
 ["december","holiday season","christmas","what if","relatable","the soft squad","animation"])
def _():
    L="❄️ December-ready"
    return build([
     wif_hook("What if you could see<br>how ready everyone<br>is for December? 🎄",
        {"Milo":("1%",RED),"Kemi":("100%",GRN),"Juno":("60%",AMB),"Amara":("100%",GRN),"Toffee":("1000%",PUR)},
        prop=card("<small>calendar · tomorrow</small>❄️ December 1st",40),prop_w=680),
     reveal("Kemi","Kemi: 100%",L,"100%",GRN,100,sub="*every weekend booked.<br>since August*",moods=[[0,"deadpan"]]),
     reveal("Milo","Milo: 1%",L,"1%",RED,1,sub="*just found out December<br>starts tomorrow*",moods=[[0,"forced"]]),
     reveal("Juno","Juno: 60%",L,"60%",AMB,60,sub="*one plan: hot chocolate<br>till January*",moods=[[0,"mug"]]),
     reveal("Amara","Amara: all organised?",L,"100%",GRN,100,sub="*then the gift receipts<br>reached the floor*",moods=[[0,"happy"],[2.0,"receipt"]],swap=(2.0,"12%",RED,12),dur=4.8),
     advent(reveal("Toffee","Toffee: 1000%",L,"1000%",PUR,100,sub="*found the advent calendar.<br>ate all 24 days*",moods=[[0,"coma"]])),
     endcard("Are you<br>ready? 🎄","Drop your % below 👇",numbers=False),
    ])

@ep(27,"ep27-what-if-december-battery","What If You Could See Everyone's Social Battery in Party Season? 🔋 #shorts",
 "what if you could see everyone's social battery in december? 🔋 which one are you? 👇\n\nhow many parties until you're at 0%? 💬\n\n#thesoftsquad #socialbattery #december #holidayseason #introvert #relatable #animation #shorts",
 ["social battery","december","holiday parties","introvert","what if","relatable","the soft squad","animation"])
def _():
    L="🔋 social battery"
    return build([
     wif_hook("What if you could see<br>everyone's social battery<br>in party season? 🔋",
        {"Milo":("31%",AMB),"Kemi":("100%",GRN),"Juno":("4%",RED),"Amara":("72%",AMB),"Toffee":("0%",PUR)},
        prop=card("<small>calendar · December</small>🎉 9 parties<br>3 secret santas",40),prop_w=680),
     reveal("Amara","Amara: 72%",L,"72%",AMB,72,sub="*hosting by candlelight.<br>remembered every name*",moods=[[0,"candle"]]),
     noise(reveal("Milo","Milo: 31%",L,"31%",AMB,31,sub="*can't hear a word.<br>nods at everything*",moods=[[0,"listen"]])),
     reveal("Juno","Juno: 4%",L,"4%",RED,4,sub="*left at 8:40.<br>already 3 chapters in*",moods=[[0,"read"]]),
     reveal("Kemi","Kemi: unstoppable?",L,"100%",GRN,100,sub="*then came party<br>number 6 this week*",moods=[[0,"spark"],[2.0,"deadpan"]],swap=(2.0,"9%",RED,9),dur=4.8),
     reveal("Toffee","Toffee: 0%",L,"0%",PUR,0,sub="*the doorbell rang once.<br>now lives in this box*",moods=[[0,"box"]]),
     endcard("What's your<br>battery at? 🔋","Drop your % below 👇",numbers=False),
    ])

def raincloud(b):  # a little rain cloud drifting beside her head: what's in her headphones is rain
    drops="".join(f'<path d="M{x} {y} q-12 18 0 25 q12 -7 0 -25z" fill="#8fb4e0" opacity="{o}"/>' for x,y,o in ((70,118,.9),(104,140,.75),(138,120,.9),(88,172,.55),(124,188,.5)))
    svg=('<svg viewBox="0 0 220 230" width="220" height="230">'
         '<g fill="#d9d2ee"><ellipse cx="104" cy="80" rx="74" ry="30"/><circle cx="78" cy="66" r="30"/><circle cx="122" cy="56" r="38"/><circle cx="156" cy="76" r="24"/></g>'
         '<ellipse cx="104" cy="92" rx="70" ry="16" fill="#c9c0e4"/>'+drops+'</svg>')
    b["els"].insert(len(b["els"])-1,H(svg,740,960,220,kf=[[0.3,{"x":740,"y":990,"s":1,"o":0}],[0.8,{"x":740,"y":960,"s":1,"o":1}],[2.2,{"x":746,"y":950,"s":1.03,"o":1}],[3.6,{"x":740,"y":960,"s":1,"o":1}]]))
    return b

@ep(28,"ep28-what-if-year-wrapped","What If You Could See Everyone's Year, Wrapped? 🎧 #shorts",
 "what if you could see everyone's year, wrapped? 🎧 which one are you? 👇\n\nwhat was your most-played song this year? be honest 💬\n\n#thesoftsquad #wrapped #yearinreview #music #relatable #whatif #animation #shorts",
 ["wrapped","year in review","music","what if","relatable","the soft squad","animation"])
def _():
    L="🎧 2026, wrapped"
    return build([
     wif_hook("What if you could see<br>everyone's year,<br>wrapped? 🎧",
        {"Milo":("312",RED),"Kemi":("900",AMB),"Juno":("61k",PUR),"Amara":("14",GRN),"Toffee":("365",TOF)},
        prop=card("<small>notification · now</small>🎁 your year<br>is ready",40),prop_w=620),
     raincloud(reveal("Juno","Juno: top artist?",L,"61,204 min",PUR,None,sub="*rain sounds.<br>5th year running*",moods=[[0,"vibe"]],msize=76)),
     reveal("Milo","Milo: one song, 312×",L,"312 plays",RED,None,sub="*the song Kemi mentioned.<br>once. in March*",moods=[[0,"gasp"]]),
     reveal("Kemi","Kemi: gym playlist",L,"900 plays",AMB,None,sub="*actual gym visits: 2*",moods=[[0,"spark"],[2.0,"deadpan"]]),
     reveal("Amara","Amara: 14 playlists?",L,"14 made",GRN,None,sub="*all for her friends.<br>none for herself*",moods=[[0,"calm"],[2.0,"forced"]],swap=(2.0,"0 for her",RED,None),dur=4.8),
     reveal("Toffee","Toffee: top song?",L,"365 plays",TOF,None,sub="*the can opener.<br>6am daily, loudly*",moods=[[0,"happy"]]),
     endcard("What was your<br>🎧 top song?","Drop it below 👇",numbers=False),
    ])

@ep(29,"ep29-small-december-joys","Small December Joys Nobody Talks About ❄️ #shorts",
 "small december joys nobody talks about ❄️ which one is yours? 👇\n\nwhat's a tiny december thing that makes you happy? 💬\n\n#thesoftsquad #december #smalljoys #cozy #holidayseason #softlife #animation #shorts",
 ["december","small joys","cozy","holiday season","soft life","the soft squad","animation"])
def _():
    return build([
     hook("Small December joys<br>nobody talks about ❄️",None,mood="happy",dur=3.0,size=84),
     quote("Juno","A candle lit<br>at 4pm.","it's dark anyway ✨",mood="candle"),
     quote("Milo","Hot chocolate you<br>didn't have to make.","someone just made it for you ☕",mood="mug"),
     quote("Kemi","Plans cancelled<br>on a cold night.","and nobody's upset 🛋️",mood="calm"),
     quote("Amara","Finding the gift you<br>hid in October.","past you was so organised 🎁",mood="gifts"),
     quote("Toffee","A nap that lasts<br>all evening.","no regrets 🐾",mood="coma"),
     endcard("Your December<br>joy? ❄️","Tell us below 👇",numbers=False),
    ])

@ep(30,"ep30-what-if-unread-messages","What If You Could See Everyone's Unread Messages? 💬 #shorts",
 "what if you could see everyone's unread messages? 💬 which one are you? 👇\n\nbe honest: how many unread do you have right now? 💬\n\n#thesoftsquad #groupchat #unread #secretsanta #december #relatable #whatif #animation #shorts",
 ["unread messages","group chat","secret santa","december","what if","relatable","the soft squad","animation"])
def _():
    L="💬 unread messages"
    return build([
     wif_hook("What if you could see<br>everyone's unread<br>messages? 💬",
        {"Milo":("0",RED),"Kemi":("0",GRN),"Juno":("2,847",PUR),"Amara":("1",AMB),"Toffee":("1",TOF)},
        prop=card("<small>group chat · now</small>🎁 Secret Santa<br>999+ new",40),prop_w=620),
     reveal("Juno","Juno: 2,847 unread",L,"2,847",PUR,None,sub="*muted the family chat.<br>peace achieved*",moods=[[0,"mug"]]),
     reveal("Milo","Milo: 0 unread",L,"0",RED,None,sub="*replied to Kemi in 0.4s.<br>she hasn't opened it*",moods=[[0,"scroll"]]),
     reveal("Kemi","Kemi: inbox zero?",L,"0",GRN,None,sub="*then the Secret Santa<br>chat woke up*",moods=[[0,"spark"],[2.0,"gasp"]],swap=(2.0,"999+",RED,None),dur=4.8),
     reveal("Amara","Amara: 1 unread",L,"1",AMB,None,sub="*from herself: “drink water.”<br>sent Monday*",moods=[[0,"calm"],[2.0,"forced"]]),
     reveal("Toffee","Toffee: 1 unread",L,"1",TOF,None,sub="*from the vet.<br>suddenly very asleep*",moods=[[0,"box"]]),
     endcard("Your unread<br>count? 💬","Drop your number 👇",numbers=False),
    ])

@ep(31,"ep31-friends-at-secret-santa","Your Friends at Secret Santa 🎁 #shorts",
 "every friend group has these 5 at secret santa 🎁 which one are you? 👇\n\ntag the friend who always breaks the budget 💬\n\n#thesoftsquad #secretsanta #christmas #friends #december #relatable #animation #shorts",
 ["secret santa","christmas","friends","december","relatable","the soft squad","animation"])
def _():
    return build([
     hook("Your friends at<br>Secret Santa 🎁",card("<small>group chat · now</small>🎁 names drawn!<br>budget: $20",44),mood="spark",prop_x=230,prop_w=620),
     who("Kemi","Made the group chat,",sub="the spreadsheet<br>AND the rules 📋",moods=[[0,"spark"]],dur=4.0),
     who("Milo","Drew Kemi's name.",sub="*has panicked for 3 weeks*",moods=[[0,"forced"]],dur=4.0),
     who("Juno","Gives a book.<br>Every year.",sub="it's always the right book 📖",moods=[[0,"read"]],dur=4.2),
     who("Amara","“I got everyone<br>a little something 💗”",sub="*the budget was<br>for ONE person*",moods=[[0,"gifts"]],dur=4.6),
     who("Toffee","Helped decorate.",sub="*is now also decorated*",moods=[[0,"lights"]],dur=4.0,size=84),
     endcard("Which one<br>are you? 🎁"),
    ])

@ep(32,"ep32-what-if-christmas-shopping","What If You Could See How Much Christmas Shopping Everyone's Done? 🎁 #shorts",
 "what if you could see how much christmas shopping everyone's done? 🎁 which one are you? 👇\n\nbe honest: what % are you at with 17 days to go? 💬\n\n#thesoftsquad #christmasshopping #christmas #december #giftideas #relatable #whatif #animation #shorts",
 ["christmas shopping","christmas","december","gifts","what if","relatable","the soft squad","animation"])
def _():
    L="🎁 christmas shopping"
    return build([
     wif_hook("What if you could see<br>how much Christmas<br>shopping everyone's done? 🎁",
        {"Milo":("0%",RED),"Kemi":("100%",GRN),"Juno":("5%",PUR),"Amara":("200%",AMB),"Toffee":("1 box",TOF)},
        prop=card("<small>calendar · today</small>🎄 17 days<br>to Christmas",40),prop_w=620),
     reveal("Milo","Milo: started yet?",L,"0%",RED,0,sub="*14 gift tabs open.<br>0 things bought*",moods=[[0,"scroll"]]),
     reveal("Kemi","Kemi: done already?",L,"100%",GRN,100,sub="*done in October.<br>wrapped AND labelled*",moods=[[0,"deadpan"]]),
     reveal("Juno","Juno: on track?",L,"5%",PUR,5,sub="*bought one book.<br>for herself*",moods=[[0,"read"]]),
     reveal("Amara","Amara: a bit extra?",L,"200%",AMB,100,sub="*two gifts for everyone.<br>“just in case”*",moods=[[0,"gifts"]]),
     reveal("Toffee","Toffee: helping?",L,"1 box",TOF,None,sub="*Kemi's gift came in it.<br>the box is his now*",moods=[[0,"box"]]),
     endcard("Gifts done<br>so far? 🎁","Drop your % 👇",numbers=False),
    ])

@ep(33,"ep33-what-if-screen-time","What If You Could See Everyone's Screen Time? 📱 #shorts",
 "what if you could see everyone's screen time? 📱 which one are you? 👇\n\nbe honest: what does your screen time say today? 💬\n\n#thesoftsquad #screentime #phone #december #relatable #whatif #animation #shorts",
 ["screen time","phone addiction","december","what if","relatable","the soft squad","animation"])
def _():
    L="📱 daily screen time"
    return build([
     wif_hook("What if you could see<br>everyone's screen time<br>today? 📱",
        {"Milo":("11h",RED),"Kemi":("2h",GRN),"Juno":("1h",PUR),"Amara":("6h",AMB),"Toffee":("14h",TOF)},
        prop=card("<small>screen time · today</small>📱 up 38%<br>since yesterday",40),prop_w=620),
     reveal("Milo","Milo: 11 hours?",L,"11h 04m",RED,None,sub="*re-reading Kemi's text.<br>it just says “ok”*",moods=[[0,"scroll"]]),
     reveal("Kemi","Kemi: totally offline?",L,"2h",GRN,None,sub="*“just checking one email”<br>at 11pm*",moods=[[0,"spark"],[2.0,"scroll"]],swap=(2.0,"7h 30m",RED,None),dur=4.8),
     reveal("Juno","Juno: just 1 hour?",L,"1h",PUR,None,sub="*phone's in a drawer.<br>she's on chapter 30*",moods=[[0,"read"]]),
     reveal("Amara","Amara: 6 hours?",L,"6h",AMB,None,sub="*a whole season.<br>“just one more episode”*",moods=[[0,"popcorn"]]),
     reveal("Toffee","Toffee: 14 hours?",L,"14h",TOF,None,sub="*doesn't own a phone.<br>that's just his nap time*",moods=[[0,"coma"]]),
     endcard("Your screen<br>time today? 📱","Drop your hours 👇",numbers=False),
    ])

@ep(34,"ep34-what-if-christmas-music","What If You Could See Everyone's Christmas Music Tolerance? 🎶 #shorts",
 "what if you could see everyone's christmas music tolerance? 🎶 which one are you? 👇\n\nbe honest: how many more christmas songs can you take this year? 💬\n\n#thesoftsquad #christmasmusic #christmas #december #relatable #whatif #animation #shorts",
 ["christmas music","christmas songs","december","what if","relatable","the soft squad","animation"])
def _():
    L="🎶 christmas music tolerance"
    return build([
     wif_hook("What if you could see<br>everyone's Christmas<br>music tolerance? 🎶",
        {"Milo":("50%",RED),"Kemi":("80%",GRN),"Juno":("100%",PUR),"Amara":("200%",AMB),"Toffee":("0%",TOF)},
        prop=card("<small>radio · now</small>🎶 Christmas songs<br>24/7 till the 26th",40),prop_w=620),
     reveal("Milo","Milo: a fan?",L,"50%",RED,50,sub="*only the slow sad ones.<br>by candlelight*",moods=[[0,"candle"]]),
     reveal("Kemi","Kemi: festive enough?",L,"80%",GRN,80,sub="*the shop played the<br>same song 6 times*",moods=[[0,"spark"],[2.0,"deadpan"]],swap=(2.0,"3%",RED,3),dur=4.8),
     reveal("Juno","Juno: too festive?",L,"100%",PUR,100,sub="*her playlist started<br>on November 1st*",moods=[[0,"vibe"]]),
     noise(reveal("Amara","Amara: just humming?",L,"200%",AMB,100,sub="*sings every harmony.<br>knows none of the words*",moods=[[0,"happy"]]),x=150,y=880),
     reveal("Toffee","Toffee: joining in?",L,"0%",TOF,0,sub="*heard jingle bells once.<br>never recovered*",moods=[[0,"yowl"]]),
     endcard("Your Christmas<br>song limit? 🎶","Drop your % 👇",numbers=False),
    ])

@ep(35,"ep35-what-if-holiday-mode","What If You Could See How Close Everyone Is to Holiday Mode? 🎄 #shorts",
 "what if you could see how close everyone is to holiday mode? 🎄 which one are you? 👇\n\nbe honest: what % holiday mode are you at today? 💬\n\n#thesoftsquad #holidaymode #christmas #december #friday #relatable #whatif #animation #shorts",
 ["holiday mode","christmas","december","out of office","what if","relatable","the soft squad","animation"])
def _():
    L="🎄 holiday mode"
    return build([
     wif_hook("What if you could see<br>how close everyone is<br>to holiday mode? 🎄",
        {"Milo":("95%",RED),"Kemi":("10%",GRN),"Juno":("100%",PUR),"Amara":("200%",AMB),"Toffee":("24/7",TOF)},
        prop=card("<small>calendar · today</small>🎄 Friday. 14 days<br>to Christmas",40),prop_w=620),
     reveal("Milo","Milo: still working?",L,"95%",RED,95,sub="*signed an email<br>“kind reindeers”. sent it*",moods=[[0,"forced"]]),
     reveal("Kemi","Kemi: fully focused?",L,"10%",GRN,10,sub="*someone just said<br>“we can leave early”*",moods=[[0,"scroll"],[2.0,"gasp"]],swap=(2.0,"110%",GRN,100),dur=4.8),
     reveal("Juno","Juno: out of office?",L,"100%",PUR,100,sub="*auto-reply on since Tuesday.<br>cocoa in hand*",moods=[[0,"mug"]]),
     reveal("Amara","Amara: too early?",L,"200%",AMB,100,sub="*four Christmas films<br>before lunch*",moods=[[0,"popcorn"]]),
     reveal("Toffee","Toffee: on holiday?",L,"24/7",TOF,100,sub="*has been on holiday<br>since the day he was born*",moods=[[0,"coma"]]),
     endcard("How close<br>are you? 🎄","Drop your % 👇",numbers=False),
    ])

def wrapped_box(b,x=440,y=1300):  # Toffee's box turned into a present: ribbon over the tape + round the front, a bow under his paws, a gift tag "to: Kemi"
    svg=('<svg viewBox="0 0 360 200" width="360" height="200">'
         '<rect x="36" y="124" width="294" height="22" fill="#d23a48"/><rect x="36" y="124" width="294" height="6" fill="#f06a76"/>'
         '<rect x="172" y="24" width="26" height="136" fill="#d23a48"/><rect x="172" y="24" width="7" height="136" fill="#f06a76"/>'
         '<path d="M185 40 C 140 6, 108 30, 140 56 C 156 66, 176 54, 185 40z" fill="#d23a48" stroke="#a52633" stroke-width="3"/>'
         '<path d="M185 40 C 230 6, 262 30, 230 56 C 214 66, 194 54, 185 40z" fill="#d23a48" stroke="#a52633" stroke-width="3"/>'
         '<path d="M180 46 l-24 40 l13 -3 l6 12 l13 -46z M190 46 l24 40 l-13 -3 l-6 12 l-13 -46z" fill="#c02f3d"/>'
         '<ellipse cx="185" cy="42" rx="14" ry="12" fill="#e8505d" stroke="#a52633" stroke-width="3"/>'
         '<path d="M166 60 q-50 4 -80 20" stroke="#a52633" stroke-width="2" fill="none"/>'
         '<g transform="translate(26 70) rotate(-6)"><path d="M0 0 h70 v38 h-70z" fill="#fbf3df" stroke="#c9b48a" stroke-width="2.5"/><circle cx="62" cy="8" r="3.5" fill="#c9b48a"/>'
         '<text x="33" y="25" font-family="Poppins,sans-serif" font-size="15" font-weight="700" fill="#c8323c" text-anchor="middle">to: Kemi</text></g></svg>')
    b["els"].append(H(svg,x,y,360,kf=[[0.0,{"x":x,"y":y,"s":1,"o":1}]]))
    return b

@ep(36,"ep36-what-if-gift-wrapping","What If You Could See How Many Gifts Everyone's Wrapped? 🎁 #shorts",
 "what if you could see how many gifts everyone's wrapped? 🎁 which one are you? 👇\n\nbe honest: what % of your gifts are wrapped so far? 💬\n\n#thesoftsquad #giftwrapping #christmas #december #saturday #relatable #whatif #animation #shorts",
 ["gift wrapping","christmas","december","christmas gifts","what if","relatable","the soft squad","animation"])
def _():
    L="🎁 gifts wrapped"
    return build([
     wif_hook("What if you could see<br>how many gifts everyone<br>has wrapped? 🎁",
        {"Milo":("12%",RED),"Kemi":("100%",GRN),"Juno":("30%",PUR),"Amara":("200%",AMB),"Toffee":("1 cat",TOF)},
        prop=card("<small>calendar · Saturday</small>🎁 wrapping day.<br>13 days to go",40),prop_w=620,tchip=(50,30)),
     reveal("Milo","Milo: how's it going?",L,"12%",RED,12,sub="*one gift. 40 minutes.<br>he is SO proud of it*",moods=[[0,"onegift"]]),
     reveal("Kemi","Kemi: all done?",L,"100%",GRN,100,sub="*every gift wrapped.<br>a week ago*",moods=[[0,"gifts"]]),
     reveal("Juno","Juno: wrapping yet?",L,"30%",PUR,30,sub="*bought a book to give.<br>reading it first*",moods=[[0,"read"]]),
     reveal("Amara","Amara: going all out?",L,"200%",AMB,100,sub="*did everyone's wrapping.<br>this is the paper bill*",moods=[[0,"receipt"]]),
     wrapped_box(reveal("Toffee","Toffee: helping?",L,"1 cat",TOF,None,sub="*got wrapped<br>along with the gift*",moods=[[0,"box"]])),
     endcard("Started<br>wrapping? 🎁","Drop your % 👇",numbers=False),
    ])

@ep(37,"ep37-what-if-sleep-debt","What If You Could See Everyone's Sleep Debt? 😴 #shorts",
 "what if you could see everyone's sleep debt this week? 😴 which one are you? 👇\n\nbe honest: how many hours of sleep do you owe this week? 💬\n\n#thesoftsquad #sleep #sleepdebt #tired #december #sunday #relatable #whatif #animation #shorts",
 ["sleep debt","sleep","tired","december","what if","relatable","the soft squad","animation"])
def _():
    L="😴 sleep debt this week"
    return build([
     wif_hook("What if you could see<br>everyone's sleep debt<br>this week? 😴",
        {"Milo":("-14h",RED),"Kemi":("0h",GRN),"Juno":("-6h",PUR),"Amara":("-9h",AMB),"Toffee":("0h",TOF)},
        prop=card("<small>sleep tracker · Sunday</small>😴 sleep debt:<br>who's winning?",40),prop_w=620,tchip=(10,70)),
     reveal("Milo","Milo: sleeping okay?",L,"-14h",RED,None,sub="*3am. re-reading Kemi's<br>“night 🙂” text*",moods=[[0,"scroll"]]),
     noise(reveal("Kemi","Kemi: early to bed?",L,"0h",GRN,None,sub="*in bed by 9pm.<br>the party next door wasn't*",moods=[[0,"calm"],[2.0,"deadpan"]],swap=(2.0,"-3h",GRN,None),dur=4.8),x=150,y=880,t0=1.6),
     reveal("Juno","Juno: an early night?",L,"-6h",PUR,None,sub="*“one more chapter.”<br>it's chapter 31*",moods=[[0,"read"]]),
     reveal("Amara","Amara: up late again?",L,"-9h",AMB,None,sub="*wrapped everyone's gifts.<br>finished at 2am*",moods=[[0,"gifts"]]),
     reveal("Toffee","Toffee: in debt too?",L,"0h",TOF,None,sub="*naps 20 hours a day.<br>owes nobody anything*",moods=[[0,"coma"]]),
     endcard("How tired<br>are you? 😴","Drop your hours 👇",numbers=False),
    ])

def empty_bowl(b,x=225,y=1382):  # an empty food bowl licked clean beside Toffee, on his floor line
    svg=('<svg viewBox="0 0 170 80" width="170" height="80">'
         '<ellipse cx="85" cy="72" rx="78" ry="7" fill="#000" opacity=".08"/>'
         '<path d="M14 30 h142 l-14 38 q-57 8 -114 0z" fill="#6aa7c9"/><path d="M14 30 h142 l-3 8 h-136z" fill="#8cc0dc"/>'
         '<ellipse cx="85" cy="30" rx="71" ry="11" fill="#4f88a8"/><ellipse cx="85" cy="32" rx="60" ry="7.5" fill="#f3ece2"/>'
         '<circle cx="70" cy="32" r="2.2" fill="#b98a5a"/><circle cx="98" cy="33" r="1.8" fill="#b98a5a"/>'
         '<path d="M60 52 q4 -6 8 0 q4 -6 8 0 l-8 8z" fill="#ffffff" opacity=".85"/></svg>')
    b["els"].append(H(svg,x,y,200,kf=[[0.0,{"x":x,"y":y,"s":1,"o":1}]]))
    return b

@ep(38,"ep38-what-if-monday-energy","What If You Could See Everyone's Energy This Week? ☕ #shorts",
 "what if you could see everyone's energy this week? ☕ which one are you? 👇\n\nbe honest: what % is your energy at this week? 💬\n\n#thesoftsquad #tuesday #mood #christmascountdown #december #relatable #whatif #animation #shorts",
 ["energy","mood","this week","december","what if","relatable","the soft squad","animation"])
def _():
    L="☕ energy this week"
    return build([
     wif_hook("What if you could see<br>everyone's energy<br>this week? ☕",
        {"Milo":("3%",RED),"Kemi":("100%",GRN),"Juno":("40%",PUR),"Amara":("150%",AMB),"Toffee":("0%",TOF)},
        prop=card("<small>calendar · Tuesday</small>☕ 9am. 10 days<br>to Christmas",40),prop_w=620,tchip=(20,30)),
     reveal("Milo","Milo: awake yet?",L,"3%",RED,3,sub="*snoozed six times.<br>still not awake*",moods=[[0,"doze"]]),
     reveal("Juno","Juno: running on?",L,"40%",PUR,40,sub="*fourth coffee.<br>it's only 9:15*",moods=[[0,"mug"]]),
     reveal("Amara","Amara: up early?",L,"150%",AMB,100,sub="*up since 5am.<br>10 days to Christmas!*",moods=[[0,"gasp"]]),
     reveal("Kemi","Kemi: all set?",L,"100%",GRN,100,sub="*the office wi-fi<br>just went down*",moods=[[0,"spark"],[2.0,"forced"]],swap=(2.0,"4%",GRN,4),dur=4.8),
     empty_bowl(reveal("Toffee","Toffee: up for today?",L,"0%",TOF,0,sub="*breakfast was<br>three minutes late*",moods=[[0,"yowl"]])),
     endcard("How's your<br>week going? ☕","Drop your % 👇",numbers=False),
    ])

def shiver(b,t0=0.3,cy=1010):  # cold: blue shiver marks either side of the head + a little breath cloud by the mouth
    lines="".join(f'<path d="M{x} {y} q{d*10} 10 0 20 q{-d*10} 10 0 20" stroke="#7fa7d9" stroke-width="6" fill="none" stroke-linecap="round"/>' for x,y,d in [(70,30,-1),(48,70,-1),(330,30,1),(352,70,1)])
    puff='<g fill="#dce8f6" stroke="#a9c3e3" stroke-width="3"><circle cx="300" cy="150" r="17"/><circle cx="324" cy="140" r="21"/><circle cx="350" cy="152" r="15"/></g>'
    svg=f'<svg viewBox="0 0 420 200" width="420" height="200">{lines}{puff}</svg>'
    x,y=540-210,cy-90
    kf=[[t0,{"x":x,"y":y,"o":0}],[t0+0.3,{"x":x,"y":y,"o":1}]]
    for k in range(12): kf.append([t0+0.4+k*0.25,{"x":x+(4 if k%2 else -4),"y":y,"o":1}])
    b["els"].append(H(svg,x,y,420,kf=kf))
    return b

@ep(39,"ep39-what-if-cold","What If You Could See How Cold Everyone Is? 🥶 #shorts",
 "what if you could see how cold everyone is today? 🥶 which one are you? 👇\n\nbe honest: how many layers are you wearing right now? 💬\n\n#thesoftsquad #winter #cold #december #relatable #whatif #animation #shorts",
 ["cold","winter","december","what if","relatable","the soft squad","animation"])
def _():
    L="🥶 how cold"
    return build([
     wif_hook("What if you could see<br>how cold everyone<br>is today? 🥶",
        {"Milo":("95%",RED),"Kemi":("10%",GRN),"Juno":("60%",AMB),"Amara":("0%",GRN),"Toffee":("50%",PUR)},
        prop=card("<small>weather · today</small>🥶 -3°C. feels<br>like -8°C",40),prop_w=560,tchip=(20,30)),
     shiver(reveal("Milo","Milo: warm yet?",L,"95%",RED,95,sub="*the heating broke.<br>again*",moods=[[0,"deadpan"]])),
     reveal("Juno","Juno: warming up?",L,"60%",AMB,60,sub="*warming her hands<br>on one tiny candle*",moods=[[0,"candle"]]),
     reveal("Kemi","Kemi: cosy?",L,"10%",GRN,10,sub="*third hot chocolate.<br>it's only noon*",moods=[[0,"mug"]]),
     shiver(snowy(reveal("Amara","Amara: not cold at all?",L,"0%",GRN,0,sub="*she said it wasn't that cold.<br>then the snow started*",moods=[[0,"spark"],[2.0,"forced"]],swap=(2.0,"100%",RED,100),dur=4.8),2.0),t0=2.1),
     reveal("Toffee","Toffee: comfy?",L,"50%",PUR,50,sub="*new cosy bed: ignored.<br>chose the cold box*",moods=[[0,"box"]]),
     endcard("How cold<br>are you? 🥶","Drop your % 👇",numbers=False),
    ])

@ep(40,"ep40-what-if-xmas-movies","What If You Could See How Many Christmas Movies Everyone's Watched? 🎬 #shorts",
 "what if you could see how many christmas movies everyone's watched this week? 🎬 which one are you? 👇\n\nbe honest: how many have you watched so far? and which one is your comfort movie? 💬\n\n#thesoftsquad #christmasmovies #movienight #december #relatable #whatif #animation #shorts",
 ["christmas movies","movie night","december","what if","relatable","the soft squad","animation"])
def _():
    L="🎬 christmas movies this week"
    return build([
     wif_hook("What if you could see<br>everyone's Christmas<br>movie count? 🎬",
        {"Milo":("23",GRN),"Kemi":("0",AMB),"Juno":("½",PUR),"Amara":("0",RED),"Toffee":("💤",TOF)},
        prop=card("<small>this week</small>🎬 8 days<br>to Christmas",40),prop_w=600,tchip=(20,30)),
     reveal("Milo","Milo: just one more?",L,"23",GRN,None,sub="*“just one more movie.”<br>that was 22 movies ago*",moods=[[0,"popcorn"]]),
     reveal("Amara","Amara: picked one yet?",L,"0",RED,None,sub="*asked the group chat<br>what to watch. 40 min ago*",moods=[[0,"scroll"]]),
     reveal("Juno","Juno: movie night?",L,"½",PUR,None,sub="*fell asleep halfway.<br>every single night*",moods=[[0,"doze"]]),
     reveal("Kemi","Kemi: not a fan?",L,"0",AMB,None,sub="*says they're all the same.<br>has seen 9 this week*",moods=[[0,"deadpan"],[2.0,"forced"]],swap=(2.0,"9",AMB,None),dur=4.8),
     reveal("Toffee","Toffee: watching too?",L,"💤",TOF,None,sub="*slept through all 23<br>of Milo's movies*",moods=[[0,"coma"]]),
     endcard("Your movie<br>count? 🎬","Drop your number 👇",numbers=False),
    ])

@ep(41,"ep41-what-if-catch-ups","What If You Could See Everyone's “Let's Catch Up Before Christmas” Count? ☕ #shorts",
 "what if you could see how many “let's catch up before christmas!” plans actually happened? ☕ which one are you? 👇\n\nbe honest: how many of yours actually happened? tag the friend you still owe a coffee 💬\n\n#thesoftsquad #christmas #friends #december #relatable #whatif #animation #shorts",
 ["catch up","friends","christmas","december","what if","relatable","the soft squad","animation"])
def _():
    L="☕ catch-ups that happened"
    return build([
     wif_hook("What if you could see<br>how many catch-ups<br>actually happened? ☕",
        {"Milo":("0/14",GRN),"Kemi":("5/5",AMB),"Juno":("1/1",PUR),"Amara":("11/11",RED),"Toffee":("0/0",TOF)},
        prop=card("<small>group chat · Friday</small>☕ “let's catch up<br>before Christmas!”",40),prop_w=620,tchip=(20,30)),
     reveal("Milo","Milo: catching up?",L,"0/14",GRN,0,sub="*said “we should catch up!”<br>14 times. booked 0*",moods=[[0,"forced"]]),
     reveal("Kemi","Kemi: all booked?",L,"5/5",AMB,100,sub="*booked all five in October.<br>every one happened*",moods=[[0,"happy"]]),
     reveal("Juno","Juno: keeping it small?",L,"1/1",PUR,100,sub="*one catch-up. at home,<br>with cocoa. perfect*",moods=[[0,"mug"]]),
     reveal("Amara","Amara: too busy?",L,"11/11",RED,100,sub="*said yes to every catch-up.<br>this is the coffee bill*",moods=[[0,"receipt"]]),
     reveal("Toffee","Toffee: free this week?",L,"0/0",TOF,0,sub="*made zero plans.<br>napped all week instead*",moods=[[0,"coma"]]),
     endcard("Did yours<br>happen? ☕","Drop your number 👇",numbers=False),
    ])

@ep(42,"ep42-what-if-family-questions","What If You Could See Everyone's Family-Questions Dread? 😬 #shorts",
 "what if you could see how much everyone is dreading the family questions this christmas? 😬 which one are you? 👇\n\nbe honest: which question are you dreading most? drop it below 💬\n\n#thesoftsquad #christmas #family #christmasdinner #relatable #whatif #animation #shorts",
 ["family questions","christmas dinner","christmas","family","what if","relatable","the soft squad","animation"])
def _():
    L="😬 family-questions dread"
    return build([
     wif_hook("What if you could see<br>everyone's dread of the<br>family questions? 😬",
        {"Milo":("90%",GRN),"Kemi":("0%",AMB),"Juno":("20%",PUR),"Amara":("60%",RED),"Toffee":("0%",TOF)},
        prop=card("<small>Christmas dinner</small>😬 “so... are you<br>seeing anyone?”",40),prop_w=600,tchip=(20,30)),
     reveal("Milo","Milo: ready for it?",L,"90%",GRN,90,sub="*his aunt already texted:<br>“bringing anyone this year?”*",moods=[[0,"scroll"]]),
     reveal("Amara","Amara: prepared?",L,"60%",RED,60,sub="*bought gifts for everyone.<br>a distraction plan*",moods=[[0,"gifts"]]),
     reveal("Juno","Juno: any plan?",L,"20%",PUR,20,sub="*the plan: one good book<br>and a quiet corner*",moods=[[0,"read"]]),
     reveal("Kemi","Kemi: nothing to dodge?",L,"0%",AMB,0,sub="*new job, new flat... then:<br>“so... anyone special?”*",moods=[[0,"spark"],[2.0,"forced"]],swap=(2.0,"100%",AMB,100),dur=4.8),
     reveal("Toffee","Toffee: worried?",L,"0%",TOF,0,sub="*nobody ever asks<br>the cat anything*",moods=[[0,"coma"]]),
     endcard("Your dread<br>level? 😬","Drop your % 👇",numbers=False),
    ])

@ep(43,"ep43-what-if-work-motivation","What If You Could See Everyone's Last-Week-Before-Christmas Motivation? 💻 #shorts",
 "what if you could see everyone's work motivation in the last week before christmas? 💻 which one are you? 👇\n\nhow many days until YOUR break? drop the number below 💬\n\n#thesoftsquad #christmas #outofoffice #workmotivation #relatable #whatif #animation #shorts",
 ["work motivation","last week before christmas","out of office","christmas break","what if","relatable","the soft squad","animation"])
def _():
    L="💻 work motivation"
    return build([
     wif_hook("What if you could see<br>everyone's motivation<br>this last work week? 💻",
        {"Milo":("3%",GRN),"Kemi":("100%",AMB),"Juno":("15%",PUR),"Amara":("25%",RED),"Toffee":("0%",TOF)},
        prop=card("<small>work calendar · this week</small>💻 4 days until<br>the Christmas break",40),prop_w=600,tchip=(20,30)),
     reveal("Milo","Milo: ready for Monday?",L,"3%",GRN,3,sub="*his brain clocked off Friday.<br>the rest of him agrees*",moods=[[0,"doze"]]),
     reveal("Amara","Amara: winding down?",L,"25%",RED,25,sub="*38 messages in the team chat.<br>replying “noted!” to all*",moods=[[0,"scroll"]]),
     reveal("Juno","Juno: still working?",L,"15%",PUR,15,sub="*already in holiday mode.<br>one good book, zero emails*",moods=[[0,"read"]]),
     reveal("Kemi","Kemi: holding up?",L,"50%",AMB,50,sub="*dreading the week... then:<br>“Thursday is a half day!”*",moods=[[0,"forced"],[2.0,"gasp"]],swap=(2.0,"100%",AMB,100),dur=4.8),
     reveal("Toffee","Toffee: any deadlines?",L,"0%",TOF,0,sub="*hasn't worked a single day<br>all year. found a box*",moods=[[0,"box"]]),
     endcard("Your work<br>motivation? 💻","Drop your % 👇",numbers=False),
    ])

@ep(44,"ep44-what-if-going-home","What If You Could See How Ready Everyone Is to Go Home for Christmas? 🧳 #shorts",
 "what if you could see how ready everyone is to go home for christmas? 🧳 which one are you? 👇\n\nbe honest: have you started packing yet? drop your % below 💬\n\n#thesoftsquad #christmas #goinghome #holidaytravel #relatable #whatif #animation #shorts",
 ["going home for christmas","holiday travel","packing","christmas","what if","relatable","the soft squad","animation"])
def _():
    L="🧳 ready to go home"
    return build([
     wif_hook("What if you could see<br>how ready everyone is<br>to go home? 🧳",
        {"Milo":("5%",GRN),"Kemi":("100%",AMB),"Juno":("60%",PUR),"Amara":("120%",RED),"Toffee":("0%",TOF)},
        prop=card("<small>this week</small>🧳 4 days<br>to Christmas",40),prop_w=560,tchip=(-20,30)),
     reveal("Milo","Milo: all packed?",L,"5%",GRN,5,sub="*flies home tomorrow.<br>hasn't started packing*",moods=[[0,"forced"]]),
     reveal("Amara","Amara: over-prepared?",L,"120%",RED,100,sub="*gifts for the whole family,<br>wrapped since November*",moods=[[0,"gifts"]]),
     reveal("Juno","Juno: nearly there?",L,"60%",PUR,60,sub="*packing break:<br>“just one more chapter”*",moods=[[0,"read"]]),
     reveal("Kemi","Kemi: staying put?",L,"0%",AMB,0,sub="*staying in this year... then:<br>“mum booked your flight!”*",moods=[[0,"mug"],[2.0,"gasp"]],swap=(2.0,"100%",AMB,100),dur=4.8),
     reveal("Toffee","Toffee: travelling too?",L,"0%",TOF,0,sub="*not going anywhere.<br>napping until New Year*",moods=[[0,"coma"]]),
     endcard("Going home<br>this year? 🧳","Drop your % 👇",numbers=False),
    ])

@ep(45,"ep45-what-if-budget-left","What If You Could See How Much Christmas Budget Everyone Has Left? 💸 #shorts",
 "what if you could see how much christmas budget everyone has left? 💸 which one are you? 👇\n\nbe honest: how much of yours is left with 3 days to go? drop your % below 💬\n\n#thesoftsquad #christmas #christmasshopping #budget #relatable #whatif #animation #shorts",
 ["christmas budget","christmas shopping","budget","christmas","what if","relatable","the soft squad","animation"])
def _():
    L="💸 budget left"
    return build([
     wif_hook("What if you could see<br>how much Christmas<br>budget is left? 💸",
        {"Milo":("2%",GRN),"Kemi":("90%",AMB),"Juno":("70%",PUR),"Amara":("10%",RED),"Toffee":("100%",TOF)},
        prop=card("<small>this week</small>💸 3 days<br>to Christmas",40),prop_w=560,tchip=(20,30)),
     reveal("Milo","Milo: sticking to it?",L,"2%",GRN,2,sub="*“just small gifts this year.”<br>the receipt disagrees*",moods=[[0,"receipt"]]),
     reveal("Amara","Amara: done shopping?",L,"10%",RED,10,sub="*a gift for everyone.<br>and two for herself*",moods=[[0,"gifts"]]),
     reveal("Juno","Juno: going big?",L,"70%",PUR,70,sub="*one small gift each.<br>wrapped with love*",moods=[[0,"onegift"]]),
     reveal("Kemi","Kemi: broke already?",L,"15%",AMB,15,sub="*nearly broke... then:<br>“Christmas bonus is in!”*",moods=[[0,"forced"],[2.0,"gasp"]],swap=(2.0,"90%",AMB,90),dur=4.8),
     reveal("Toffee","Toffee: spent anything?",L,"100%",TOF,100,sub="*hasn't spent a thing.<br>the box was free*",moods=[[0,"box"]]),
     endcard("Your budget<br>left? 💸","Drop your % 👇",numbers=False),
    ])

@ep(46,"ep46-what-if-last-minute-panic","What If You Could See Everyone's Last-Minute Christmas Panic? 😱 #shorts",
 "what if you could see everyone's last-minute christmas panic? 😱 which one are you? 👇\n\nbe honest: how many gifts do you still need to buy? drop the number below 💬\n\n#thesoftsquad #christmas #lastminute #christmasshopping #relatable #whatif #animation #shorts",
 ["last minute christmas","christmas shopping","christmas eve","christmas","what if","relatable","the soft squad","animation"])
def _():
    L="😱 last-minute panic"
    return build([
     wif_hook("What if you could see<br>everyone's last-minute<br>Christmas panic? 😱",
        {"Milo":("95%",GRN),"Kemi":("100%",AMB),"Juno":("20%",PUR),"Amara":("5%",RED),"Toffee":("0%",TOF)},
        prop=card("<small>tomorrow</small>😱 Christmas Eve.<br>shops close at 4",40),prop_w=580,tchip=(20,30)),
     reveal("Milo","Milo: gifts sorted?",L,"95%",GRN,95,sub="*asked the group chat:<br>“what do dads even want??”*",moods=[[0,"scroll"]]),
     reveal("Amara","Amara: cutting it close?",L,"5%",RED,5,sub="*everything wrapped since<br>November. smug about it*",moods=[[0,"gifts"]]),
     reveal("Juno","Juno: still shopping?",L,"20%",PUR,20,sub="*last gift on her list:<br>cocoa. for herself*",moods=[[0,"mug"]]),
     reveal("Kemi","Kemi: all done?",L,"10%",AMB,10,sub="*all done... then:<br>“wait, Secret Santa?!”*",moods=[[0,"happy"],[2.0,"forced"]],swap=(2.0,"100%",AMB,100),dur=4.8),
     reveal("Toffee","Toffee: panicking?",L,"0%",TOF,0,sub="*not panicking at all.<br>busy decorating himself*",moods=[[0,"lights"]]),
     endcard("How many gifts<br>still to buy? 😱","Drop your number 👇",numbers=False),
    ])

@ep(47,"ep47-what-if-christmas-eve","What If You Could See How Excited Everyone Is for Christmas Morning? 🎄 #shorts",
 "what if you could see how excited everyone is for christmas morning? 🎄 which one are you? 👇\n\nbe honest: how excited are YOU right now? drop your % below 💬\n\n#thesoftsquad #christmas #christmaseve #christmasmorning #relatable #whatif #animation #shorts",
 ["christmas eve","christmas morning","christmas","excited","what if","relatable","the soft squad","animation"])
def _():
    L="🎄 Christmas morning hype"
    return build([
     wif_hook("What if you could see<br>how excited everyone is<br>for tomorrow? 🎄",
        {"Milo":("95%",GRN),"Kemi":("110%",AMB),"Juno":("40%",PUR),"Amara":("80%",RED),"Toffee":("100%",TOF)},
        prop=card("<small>tonight</small>🎄 Christmas Eve.<br>one more sleep",40),prop_w=580,tchip=(20,30)),
     reveal("Milo","Milo: too cool for this?",L,"95%",GRN,95,sub="*“too old to get excited.”<br>alarm set for 5am*",moods=[[0,"happy"]]),
     reveal("Amara","Amara: settling in?",L,"80%",RED,80,sub="*Christmas film marathon.<br>film number four*",moods=[[0,"popcorn"]]),
     reveal("Juno","Juno: counting down?",L,"40%",PUR,40,sub="*lo-fi on, eyes closed.<br>calmest one here*",moods=[[0,"vibe"]]),
     snowy(reveal("Kemi","Kemi: staying calm?",L,"30%",AMB,30,sub="*very calm... then:<br>“it's SNOWING!!” ❄️*",moods=[[0,"deadpan"],[2.0,"gasp"]],swap=(2.0,"110%",AMB,100),dur=4.8),2.0),
     reveal("Toffee","Toffee: excited too?",L,"100%",TOF,100,sub="*tomorrow = so much<br>wrapping paper to attack*",moods=[[0,"spark"]]),
     endcard("How excited<br>are you? 🎄","Drop your % 👇",numbers=False),
    ])

@ep(48,"ep48-what-if-gift-score","What If You Could See How Much Everyone Actually Liked Their Gift? 🎁 #shorts",
 "what if you could see how much everyone actually liked their christmas gift? 🎁 which one are you? 👇\n\nbe honest: loved it or faked it? drop your % below 💬\n\n#thesoftsquad #christmas #christmasday #christmasgifts #relatable #whatif #animation #shorts",
 ["christmas day","christmas gifts","presents","christmas","what if","relatable","the soft squad","animation"])
def _():
    L="🎁 actually liked the gift"
    return build([
     wif_hook("What if you could see<br>how much everyone<br>liked their gift? 🎁",
        {"Milo":("30%",GRN),"Kemi":("110%",AMB),"Juno":("90%",PUR),"Amara":("80%",RED),"Toffee":("100%",TOF)},
        prop=card("<small>today</small>🎄 Christmas Day.<br>gifts opened",40),prop_w=580,tchip=(20,30)),
     reveal("Milo","Milo: loves it?",L,"30%",GRN,30,sub="*“I LOVE it!” he said.<br>very convincingly*",moods=[[0,"forced"]]),
     reveal("Amara","Amara: happy with hers?",L,"80%",RED,80,sub="*liked hers a lot.<br>loved giving even more*",moods=[[0,"gifts"]]),
     reveal("Juno","Juno: secretly let down?",L,"90%",PUR,90,sub="*a new mug.<br>first cocoa already in it*",moods=[[0,"mug"]]),
     reveal("Kemi","Kemi: disappointed?",L,"15%",AMB,15,sub="*no gift from Milo?... then:<br>“merry christmas, Kemi” 💗*",moods=[[0,"scroll"],[2.0,"gasp"]],swap=(2.0,"110%",AMB,100),dur=4.8),
     reveal("Toffee","Toffee: likes the gift?",L,"100%",TOF,100,sub="*the gift: ignored.<br>the box: perfect*",moods=[[0,"box"]]),
     endcard("Loved it or<br>faked it? 🎁","Drop your % 👇",numbers=False),
    ])

@ep(49,"ep49-what-if-boxing-day-battery","What If You Could See Everyone's Battery the Day After Christmas? 🔋 #shorts",
 "what if you could see everyone's battery the day after christmas? 🔋 which one are you? 👇\n\nbe honest: how much energy do YOU have left today? drop your % below 💬\n\n#thesoftsquad #boxingday #christmas #afterchristmas #socialbattery #relatable #whatif #animation #shorts",
 ["boxing day","day after christmas","social battery","christmas","what if","relatable","the soft squad","animation"])
def _():
    L="🔋 battery left"; LL="🪫 battery left"
    return build([
     wif_hook("What if you could see<br>everyone's battery the<br>day after Christmas? 🔋",
        {"Milo":("5%",GRN),"Kemi":("100%",AMB),"Juno":("60%",PUR),"Amara":("10%",RED),"Toffee":("0%",TOF)},
        prop=card("<small>today</small>🛋️ Boxing Day.<br>everyone recovering",40),prop_w=580,tchip=(20,30)),
     reveal("Milo","Milo: up and about?",LL,"5%",GRN,5,sub="*barely moved since noon.<br>still full from yesterday*",moods=[[0,"stuffed"]]),
     reveal("Amara","Amara: still hosting?",LL,"10%",RED,10,sub="*hosted twelve people.<br>today: tea, zero words*",moods=[[0,"mug"]]),
     reveal("Juno","Juno: winding down?",L,"60%",PUR,60,sub="*new book from Christmas.<br>chapter one, then a nap*",moods=[[0,"read"]]),
     reveal("Kemi","Kemi: totally drained?",L,"3%",AMB,3,sub="*running on empty... then:<br>“Boxing Day sales!!”*",moods=[[0,"deadpan"],[2.0,"gasp"]],swap=(2.0,"100%",AMB,100),dur=4.8),
     reveal("Toffee","Toffee: recharging?",LL,"0%",TOF,0,sub="*full of leftovers.<br>do not disturb*",moods=[[0,"coma"]]),
     endcard("Your battery<br>today? 🔋","Drop your % 👇",numbers=False),
    ])

@ep(50,"ep50-what-if-what-day","What If You Could See Who Actually Knows What Day It Is? 🤷 #shorts",
 "what if you could see who actually knows what day it is this week? 🤷 which one are you? 👇\n\nbe honest: did you know it's Sunday without checking? drop your % below 💬\n\n#thesoftsquad #christmas #newyear #betweenchristmasandnewyear #whatdayisit #relatable #whatif #animation #shorts",
 ["what day is it","between christmas and new year","christmas","new year","what if","relatable","the soft squad","animation"])
def _():
    L="🤷 knows what day it is"
    return build([
     wif_hook("What if you could see<br>who actually knows<br>what day it is? 🤷",
        {"Milo":("20%",GRN),"Kemi":("0%",AMB),"Juno":("5%",PUR),"Amara":("50%",RED),"Toffee":("100%",TOF)},
        prop=card("<small>this week</small>🌀 Christmas is over.<br>New Year isn't yet",40),prop_w=580,tchip=(20,30)),
     reveal("Milo","Milo: knows the date?",L,"20%",GRN,20,sub="*thought it was Friday.<br>asked the group chat*",moods=[[0,"scroll"]]),
     reveal("Amara","Amara: on top of it?",L,"50%",RED,50,sub="*reading since breakfast.<br>“Saturday? Sunday? either”*",moods=[[0,"read"]]),
     reveal("Juno","Juno: keeping track?",L,"5%",PUR,5,sub="*film number six.<br>days stopped existing*",moods=[[0,"popcorn"]]),
     reveal("Kemi","Kemi: totally sure?",L,"100%",AMB,100,sub="*so sure it was Saturday...<br>then: it's Sunday*",moods=[[0,"happy"],[2.0,"forced"]],swap=(2.0,"0%",AMB,0),dur=4.8),
     empty_bowl(reveal("Toffee","Toffee: no clue either?",L,"100%",TOF,100,sub="*knows exactly what day:<br>dinner day. every day*",moods=[[0,"spark"]])),
     endcard("Do YOU know<br>the day? 🤷","No checking 👇",numbers=False),
    ])

@ep(51,"ep51-what-if-back-to-work","What If You Could See How Ready Everyone Is to Go Back to Work? 💼 #shorts",
 "what if you could see how ready everyone is to go back to work after christmas? 💼 which one are you? 👇\n\nbe honest: are YOU back at work this week? drop your % below 💬\n\n#thesoftsquad #backtowork #afterchristmas #mondaymood #newyear #relatable #whatif #animation #shorts",
 ["back to work","after christmas","monday","new year","what if","relatable","the soft squad","animation"])
def _():
    L="💼 ready for work"
    return build([
     wif_hook("What if you could see<br>how ready everyone is<br>to go back to work? 💼",
        {"Milo":("10%",GRN),"Kemi":("0%",AMB),"Juno":("15%",PUR),"Amara":("70%",RED),"Toffee":("100%",TOF)},
        prop=card("<small>today</small>💼 first Monday back.<br>(for some of us)",40),prop_w=580,tchip=(20,30)),
     reveal("Milo","Milo: up and ready?",L,"10%",GRN,10,sub="*snoozed the alarm 4 times.<br>not a morning person*",moods=[[0,"deadpan"]]),
     reveal("Amara","Amara: easing back in?",L,"70%",RED,70,sub="*coffee number two.<br>easing in slowly*",moods=[[0,"mug"]]),
     reveal("Juno","Juno: back this week?",L,"15%",PUR,15,sub="*off until the 4th.<br>new book, no alarm*",moods=[[0,"read"]]),
     reveal("Kemi","Kemi: raring to go?",L,"100%",AMB,100,sub="*outfit ironed, alarm set...<br>then: “bank holiday?!”*",moods=[[0,"happy"],[2.0,"gasp"]],swap=(2.0,"0%",AMB,0),dur=4.8),
     reveal("Toffee","Toffee: clocking in?",L,"100%",TOF,100,sub="*chief nap officer.<br>never takes a day off*",moods=[[0,"coma"]]),
     endcard("Back at work<br>today? 💼","Drop your % 👇",numbers=False),
    ])

if __name__=="__main__":
    n=int(sys.argv[1]); e=EPS[n]
    sys.argv=[sys.argv[0]]+sys.argv[2:]
    main(e["make"](),e["slug"])
