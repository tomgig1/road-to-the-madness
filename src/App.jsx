import { useState, useEffect } from "react";

/* ─── SVG GRAPHICS ──────────────────────────────────────────────────── */
function BballSVG({ size=48, spin=false, opacity=1 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{opacity,flexShrink:0,animation:spin?"spinBall 8s linear infinite":"none"}}>
      <circle cx="50" cy="50" r="48" fill="#E8651A"/>
      <circle cx="50" cy="50" r="48" fill="none" stroke="#C24E0A" strokeWidth="1.5"/>
      <path d="M50 2 C30 20,30 80,50 98" fill="none" stroke="#C24E0A" strokeWidth="2.5"/>
      <path d="M50 2 C70 20,70 80,50 98" fill="none" stroke="#C24E0A" strokeWidth="2.5"/>
      <path d="M2 50 C20 30,80 30,98 50" fill="none" stroke="#C24E0A" strokeWidth="2.5"/>
      <path d="M2 50 C20 70,80 70,98 50" fill="none" stroke="#C24E0A" strokeWidth="2.5"/>
      <ellipse cx="34" cy="30" rx="9" ry="6" fill="rgba(255,255,255,0.18)" transform="rotate(-30 34 30)"/>
    </svg>
  );
}
function HoopSVG({ width=200 }) {
  return (
    <svg width={width} height={width*0.7} viewBox="0 0 200 140">
      <rect x="78" y="2" width="44" height="30" rx="2" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5"/>
      <rect x="86" y="8" width="28" height="18" rx="1" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5"/>
      <ellipse cx="100" cy="38" rx="22" ry="5" fill="none" stroke="#E8651A" strokeWidth="3.5"/>
      {[0,1,2,3,4,5].map(i=><line key={i} x1={80+i*8} y1="40" x2={84+i*8} y2="68" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2"/>)}
      {[0,1,2,3,4].map(i=><line key={i} x1={84+i*8} y1="68" x2={88+i*8} y2="40" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2"/>)}
      <path d="M83 68 Q100 78 117 68" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
      <line x1="100" y1="32" x2="100" y2="2" stroke="rgba(255,255,255,0.35)" strokeWidth="2"/>
    </svg>
  );
}
function CourtLineSVG({ width=400, height=120 }) {
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{position:"absolute",inset:0,pointerEvents:"none"}}>
      <ellipse cx={width/2} cy={height+20} rx="180" ry="130" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2"/>
      <path d={`M 60 ${height} Q 160 -30 ${width-60} ${height}`} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="2"/>
      <rect x={width/2-60} y={height*0.2} width="120" height={height*0.8} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5"/>
      <ellipse cx={width/2} cy={height*0.2} rx="42" ry="16" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1.5"/>
    </svg>
  );
}

/* ─── DATA ──────────────────────────────────────────────────────────── */
const trending=[
  {id:1,rank:1,label:"🔥 HOT", div:"MEN'S",  headline:"Cooper Flagg clears ankle test — 100% for opener",    time:"12m ago",heat:98},
  {id:2,rank:2,label:"📈 RISE",div:"WOMEN'S",headline:"UCLA surges to #2 after dominant conference run",      time:"34m ago",heat:91},
  {id:3,rank:3,label:"⚡ BUZZ",div:"MEN'S",  headline:"Auburn locks #1 seed after SEC tournament title",      time:"1h ago", heat:87},
  {id:4,rank:4,label:"🔥 HOT", div:"WOMEN'S",headline:"Paige Bueckers: 34-pt eruption sparks UConn run",     time:"2h ago", heat:84},
  {id:5,rank:5,label:"📊 DATA",div:"BOTH",   headline:"Transfer portal: 47 D1 players still uncommitted",    time:"3h ago", heat:79},
  {id:6,rank:6,label:"⚡ BUZZ",div:"MEN'S",  headline:"Michigan St. quietly the hottest team in Big Ten",    time:"4h ago", heat:74},
];
const mensRankings=[
  {rank:1,prev:1,team:"Auburn",      conf:"SEC",    record:"30-4", pts:800},
  {rank:2,prev:3,team:"Duke",        conf:"ACC",    record:"32-3", pts:768},
  {rank:3,prev:2,team:"Kansas",      conf:"Big 12", record:"27-6", pts:741},
  {rank:4,prev:4,team:"Tennessee",   conf:"SEC",    record:"27-8", pts:720},
  {rank:5,prev:7,team:"Michigan St.",conf:"Big Ten",record:"26-9", pts:698},
  {rank:6,prev:6,team:"Florida",     conf:"SEC",    record:"25-10",pts:670},
  {rank:7,prev:5,team:"Houston",     conf:"Big 12", record:"29-6", pts:655},
  {rank:8,prev:10,team:"Texas Tech", conf:"Big 12", record:"24-9", pts:640},
  {rank:9,prev:9,team:"St. John's",  conf:"Big East",record:"26-7",pts:618},
  {rank:10,prev:8,team:"Maryland",   conf:"Big Ten",record:"26-8", pts:599},
];
const womensRankings=[
  {rank:1,prev:1,team:"South Carolina",conf:"SEC",    record:"34-1", pts:800},
  {rank:2,prev:4,team:"UCLA",          conf:"Big Ten",record:"30-4", pts:762},
  {rank:3,prev:5,team:"Notre Dame",    conf:"ACC",    record:"31-3", pts:745},
  {rank:4,prev:2,team:"UConn",         conf:"Big East",record:"29-5",pts:722},
  {rank:5,prev:5,team:"Texas",         conf:"SEC",    record:"28-5", pts:700},
  {rank:6,prev:8,team:"NC State",      conf:"ACC",    record:"27-7", pts:678},
  {rank:7,prev:6,team:"Duke",          conf:"ACC",    record:"26-8", pts:655},
  {rank:8,prev:8,team:"Indiana",       conf:"Big Ten",record:"27-6", pts:640},
  {rank:9,prev:11,team:"Baylor",       conf:"Big 12", record:"25-9", pts:615},
  {rank:10,prev:7,team:"Michigan",     conf:"Big Ten",record:"23-10",pts:597},
];
const podcasts=[
  {id:1,tag:"MEN'S",  tagC:"#1a56a0",dur:"1h 12m",views:"84K", date:"Jun 4",
   title:"Bracket Busters: Who Survives the First Weekend?",
   desc:"We break down the most dangerous 12-5 matchups and predict which top seeds are most vulnerable."},
  {id:2,tag:"WOMEN'S",tagC:"#7b1fa2",dur:"58m",   views:"61K", date:"Jun 3",
   title:"South Carolina's Dynasty: Can Anyone Stop Them?",
   desc:"SC enters March as the overwhelming favorite. Who could realistically pull off an upset?"},
  {id:3,tag:"BOTH",   tagC:"#00695c",dur:"1h 28m",views:"110K",date:"Jun 1",
   title:"Conference Tournament Recap: Cinderellas & Heartbreaks",
   desc:"Every final — who punched their ticket and which auto-bids shocked the nation."},
  {id:4,tag:"BOTH",   tagC:"#00695c",dur:"1h 5m", views:"77K", date:"May 29",
   title:"Transfer Portal Madness: The New Recruiting Landscape",
   desc:"How the portal is reshaping rosters right before the tournament. Winners and losers."},
];
const playerNews=[
  {id:1,player:"Cooper Flagg",  team:"Duke",        div:"MEN'S",  tag:"Injury",   tagBg:"#fff0ee",tagFg:"#b71c1c",
   hl:"Cleared for tournament play after ankle scare",body:"Returned to full practice Thursday. Zero restrictions going forward."},
  {id:2,player:"Paige Bueckers",team:"UConn",       div:"WOMEN'S",tag:"Breakout", tagBg:"#e8f5e9",tagFg:"#1b5e20",
   hl:"34-pt eruption — her best game of the season",body:"Shot 13-of-18, leading all Big East tournament scorers."},
  {id:3,player:"Johni Broome",  team:"Auburn",      div:"MEN'S",  tag:"Award",    tagBg:"#e3f2fd",tagFg:"#0d47a1",
   hl:"Wooden Award frontrunner after historic season",body:"18.5 pts, 11.2 reb per game. Tournament run could seal it."},
  {id:4,player:"Te-Hina Paopao",team:"S. Carolina", div:"WOMEN'S",tag:"Transfer", tagBg:"#fff8e1",tagFg:"#e65100",
   hl:"Returns for senior year, rejects WNBA interest",body:"Turns down early draft eligibility to chase a title."},
  {id:5,player:"Tre Johnson",   team:"Texas",       div:"MEN'S",  tag:"Scouting", tagBg:"#f3e5f5",tagFg:"#4a148c",
   hl:"Projected top-5 pick, Tatum comparisons emerge",body:"43% from three on high volume. Draft stock rising fast."},
  {id:6,player:"Hannah Hidalgo",team:"Notre Dame",  div:"WOMEN'S",tag:"Hot Streak",tagBg:"#e8f5e9",tagFg:"#1b5e20",
   hl:"8th double-double anchors nation's most efficient offense",body:"One of the most complete guards in the country."},
];
const mensRegions={
  East:   [{s:1,t:"Duke",adv:4},{s:2,t:"Tennessee",adv:3},{s:3,t:"Wisconsin",adv:2},{s:4,t:"Purdue",adv:1}],
  West:   [{s:1,t:"Auburn",adv:4},{s:2,t:"Kansas",adv:2},{s:3,t:"Creighton",adv:1},{s:4,t:"Gonzaga",adv:3}],
  South:  [{s:1,t:"Houston",adv:3},{s:2,t:"Michigan St.",adv:4},{s:3,t:"Texas A&M",adv:2},{s:4,t:"Indiana",adv:1}],
  Midwest:[{s:1,t:"Florida",adv:2},{s:2,t:"St. John's",adv:1},{s:3,t:"Maryland",adv:3},{s:4,t:"Illinois",adv:4}],
};
const womensRegions={
  Albany:    [{s:1,t:"South Carolina",adv:4},{s:2,t:"Notre Dame",adv:3},{s:3,t:"Indiana",adv:2},{s:4,t:"NC State",adv:1}],
  Portland:  [{s:1,t:"UCLA",adv:3},{s:2,t:"Texas",adv:4},{s:3,t:"Baylor",adv:2},{s:4,t:"Michigan",adv:1}],
  Bridgeport:[{s:1,t:"UConn",adv:2},{s:2,t:"Duke",adv:4},{s:3,t:"LSU",adv:3},{s:4,t:"Virginia Tech",adv:1}],
  Seattle:   [{s:1,t:"Iowa St.",adv:1},{s:2,t:"Ohio St.",adv:2},{s:3,t:"Tennessee",adv:4},{s:4,t:"Villanova",adv:3}],
};
const advLabel=["","R64","Sweet 16","Elite 8","Final Four"];
const advColor=["","#607d8b","#1565c0","#7b1fa2","#c62828"];

/* ─── PREDICTION MARKET DATA ────────────────────────────────────────── */
const CATEGORIES=[
  {id:"futures",   label:"Season Futures",  icon:"ti-trophy"},
  {id:"awards",    label:"Awards",          icon:"ti-award"},
  {id:"tournament",label:"Tournament",      icon:"ti-tournament"},
  {id:"weekly",    label:"Weekly Markets",  icon:"ti-calendar"},
  {id:"props",     label:"Player Props",    icon:"ti-user-star"},
  {id:"combos",    label:"Combos",          icon:"ti-packages"},
];

const MARKETS=[
  // FUTURES
  {id:1, cat:"futures", div:"MEN'S",   close:"Apr 7, 2026",vol:"$2.4M",
   question:"Will Auburn win the 2026 Men's NCAA Championship?",
   yes:72, desc:"Auburn enters as heavy favorite after SEC title. Top seed in East region.",
   options:null},
  {id:2, cat:"futures", div:"MEN'S",   close:"Apr 7, 2026",vol:"$1.8M",
   question:"Which team wins the 2026 Men's NCAA Championship?",
   yes:null, desc:"Winner-takes-all futures market across all 68 tournament teams.",
   options:[{label:"Auburn",prob:28},{label:"Duke",prob:19},{label:"Michigan St.",prob:14},{label:"Kansas",prob:11},{label:"Other",prob:28}]},
  {id:3, cat:"futures", div:"WOMEN'S", close:"Apr 7, 2026",vol:"$1.2M",
   question:"Will South Carolina win back-to-back titles?",
   yes:81, desc:"Gamecocks are 34-1 and have dominated all season. Historically dominant program.",
   options:null},
  {id:4, cat:"futures", div:"MEN'S",   close:"Mar 31, 2026",vol:"$890K",
   question:"Will a Big 12 team make the Men's Final Four?",
   yes:64, desc:"Big 12 has three top-10 teams: Auburn, Kansas, and Houston all seeded #1 or #2.",
   options:null},
  {id:5, cat:"futures", div:"WOMEN'S", close:"Apr 7, 2026",vol:"$670K",
   question:"Will the Women's title game be an SEC vs. ACC matchup?",
   yes:57, desc:"SEC and ACC dominate the women's top 10. Historical conference tournament strength.",
   options:null},
  // AWARDS
  {id:6, cat:"awards", div:"MEN'S",   close:"Apr 10, 2026",vol:"$560K",
   question:"Will Johni Broome win the 2026 Wooden Award?",
   yes:68, desc:"Broome leads all D1 big men in both scoring and rebounding. Considered the frontrunner.",
   options:null},
  {id:7, cat:"awards", div:"MEN'S",   close:"Apr 10, 2026",vol:"$440K",
   question:"Which player wins 2026 Men's Wooden Award?",
   yes:null, desc:"Nation's top individual honor. Announced the week before the Final Four.",
   options:[{label:"Johni Broome",prob:38},{label:"Cooper Flagg",prob:27},{label:"Tre Johnson",prob:18},{label:"Other",prob:17}]},
  {id:8, cat:"awards", div:"WOMEN'S", close:"Apr 10, 2026",vol:"$390K",
   question:"Will Paige Bueckers win the 2026 Women's Wade Trophy?",
   yes:61, desc:"Bueckers is on pace for the best statistical season of her career at UConn.",
   options:null},
  {id:9, cat:"awards", div:"MEN'S",   close:"Apr 7, 2026",vol:"$310K",
   question:"Will the Men's Final Four Most Outstanding Player come from a #1 seed?",
   yes:74, desc:"Historically, the MOP comes from the champion, and #1 seeds win roughly 60% of titles.",
   options:null},
  {id:10,cat:"awards", div:"WOMEN'S", close:"Apr 10, 2026",vol:"$280K",
   question:"Will a freshman win the Women's AP Player of the Year?",
   yes:22, desc:"Veterans dominate. Only two freshmen have won in the last 10 years.",
   options:null},
  // TOURNAMENT
  {id:11,cat:"tournament",div:"MEN'S",  close:"Mar 22, 2026",vol:"$1.1M",
   question:"Will all four #1 seeds reach the Men's Final Four?",
   yes:18, desc:"Extremely rare. Has happened only once in tournament history (2008).",
   options:null},
  {id:12,cat:"tournament",div:"MEN'S",  close:"Mar 22, 2026",vol:"$920K",
   question:"Will a #12 seed or lower upset a #5 seed in Round 1?",
   yes:88, desc:"12-over-5 upsets happen in nearly every tournament. Historically 35%+ hit rate.",
   options:null},
  {id:13,cat:"tournament",div:"WOMEN'S",close:"Mar 22, 2026",vol:"$750K",
   question:"Will South Carolina go undefeated through the tournament?",
   yes:44, desc:"They are 34-1 overall. A perfect run would be a historic achievement.",
   options:null},
  {id:14,cat:"tournament",div:"MEN'S",  close:"Mar 16, 2026",vol:"$610K",
   question:"Will Duke reach the Men's Elite Eight?",
   yes:67, desc:"Duke is a #2 seed with a favorable bracket draw and tournament-tested roster.",
   options:null},
  {id:15,cat:"tournament",div:"WOMEN'S",close:"Mar 22, 2026",vol:"$480K",
   question:"Will UConn reach the Women's Final Four?",
   yes:62, desc:"UConn is #4 nationally but has an experienced roster and elite coaching staff.",
   options:null},
  // WEEKLY
  {id:16,cat:"weekly",div:"MEN'S",  close:"Jun 8, 2026", vol:"$340K",
   question:"Will Auburn stay #1 in this week's AP Poll?",
   yes:83, desc:"Auburn has been #1 for 4 straight weeks. No credible challenger this week.",
   options:null},
  {id:17,cat:"weekly",div:"WOMEN'S",close:"Jun 8, 2026", vol:"$290K",
   question:"Will South Carolina remain #1 in the Women's AP Poll this week?",
   yes:91, desc:"SC has been #1 since December. Their only loss came against a ranked opponent.",
   options:null},
  {id:18,cat:"weekly",div:"MEN'S",  close:"Jun 8, 2026", vol:"$210K",
   question:"Will Michigan State crack the top 3 by next Monday?",
   yes:51, desc:"MSU on an 8-game win streak. Currently #5. Needs a stumble from Duke or Kansas.",
   options:null},
  // PLAYER PROPS
  {id:19,cat:"props",div:"MEN'S",  close:"Apr 7, 2026",vol:"$720K",
   question:"Will Cooper Flagg average 20+ PPG in the tournament?",
   yes:55, desc:"Flagg averaged 18.2 PPG in the regular season. Tournament competition varies widely.",
   options:null},
  {id:20,cat:"props",div:"WOMEN'S",close:"Apr 7, 2026",vol:"$490K",
   question:"Will Paige Bueckers score 30+ in a single tournament game?",
   yes:71, desc:"She just dropped 34 in the Big East semis. Form suggests another explosion is likely.",
   options:null},
  {id:21,cat:"props",div:"MEN'S",  close:"Apr 7, 2026",vol:"$380K",
   question:"Will Johni Broome record a double-double in every Final Four game he plays?",
   yes:59, desc:"Broome has 18 double-doubles this season. Tournament bigs historically deliver.",
   options:null},
  {id:22,cat:"props",div:"MEN'S",  close:"Apr 7, 2026",vol:"$310K",
   question:"Will Tre Johnson declare for the NBA Draft after the tournament regardless of outcome?",
   yes:87, desc:"Multiple mock drafts have him top-5. Insiders say the decision is essentially made.",
   options:null},
  // COMBOS
  {id:23,cat:"combos",div:"MEN'S",  close:"Apr 7, 2026",vol:"$890K",
   question:"Auburn wins title AND Johni Broome wins Wooden Award",
   yes:24, desc:"Bundle: Auburn championship + Broome individual award. Both must happen.",
   options:null},
  {id:24,cat:"combos",div:"WOMEN'S",close:"Apr 7, 2026",vol:"$670K",
   question:"South Carolina wins title AND Bueckers wins Wade Trophy",
   yes:48, desc:"Bundle: SC back-to-back + Bueckers individual honor. Two separate outcomes.",
   options:null},
  {id:25,cat:"combos",div:"BOTH",   close:"Apr 7, 2026",vol:"$540K",
   question:"An SEC team wins BOTH the Men's and Women's championships",
   yes:38, desc:"SEC has Auburn (Men's #1) and South Carolina (Women's #1). Historic double possible.",
   options:null},
];

/* ─── TICKER ────────────────────────────────────────────────────────── */
function Ticker() {
  const items=["🔥 Auburn #1 · SEC champs","⚡ Cooper Flagg cleared · 100%","📈 UCLA surges to #2","🏆 South Carolina #1 women","💥 Paige Bueckers drops 34","📊 47 players still in portal","🎯 Bracket drops Sunday 6PM ET","🔥 Michigan St. wins 8 straight"];
  const doubled=[...items,...items];
  return (
    <div style={{background:"#f7c521",overflow:"hidden",height:32,display:"flex",alignItems:"center"}}>
      <div style={{background:"#0a0f1e",color:"#f7c521",fontWeight:900,fontSize:10,letterSpacing:"0.15em",padding:"0 14px",height:"100%",display:"flex",alignItems:"center",whiteSpace:"nowrap",flexShrink:0,gap:8}}>
        <BballSVG size={14}/> LIVE
      </div>
      <div style={{overflow:"hidden",flex:1}}>
        <div className="ticker-track" style={{display:"flex",whiteSpace:"nowrap"}}>
          {doubled.map((item,i)=>(
            <span key={i} style={{fontSize:11,fontWeight:700,color:"#0a0f1e",padding:"0 24px",flexShrink:0}}>
              {item}<span style={{marginLeft:24,color:"rgba(0,0,0,0.25)"}}>·</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── SECTIONS (non-market) ─────────────────────────────────────────── */
function TrendingSection({div}) {
  const list=div==="both"?trending:trending.filter(t=>t.div==="BOTH"||t.div===(div==="men"?"MEN'S":"WOMEN'S"));
  return (
    <div>
      <div style={{background:"#0a0f1e",borderRadius:12,padding:"22px 24px",marginBottom:18,position:"relative",overflow:"hidden",minHeight:90}}>
        <CourtLineSVG width={800} height={120}/>
        <div style={{position:"absolute",right:20,top:"50%",transform:"translateY(-50%)",opacity:0.18}}><BballSVG size={90}/></div>
        <div style={{position:"absolute",right:130,top:"50%",transform:"translateY(-50%)",opacity:0.09}}><BballSVG size={60}/></div>
        <div style={{position:"relative",zIndex:1}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
            <BballSVG size={22}/><span style={{fontSize:10,fontWeight:900,color:"#f7c521",letterSpacing:"0.15em"}}>WHAT'S TRENDING NOW</span>
          </div>
          <p style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:20,color:"#fff",margin:0}}>The biggest stories in college hoops right now</p>
        </div>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:0,border:"1px solid #e0e3e8",borderRadius:10,overflow:"hidden"}}>
        {list.map((item,i)=>(
          <div key={item.id} style={{display:"flex",alignItems:"center",gap:0,background:i===0?"#fff9f0":i%2===0?"#fff":"#fafafa",borderBottom:i<list.length-1?"1px solid #e8eaed":"none",cursor:"pointer"}}
            onMouseEnter={e=>e.currentTarget.style.background="#f0f4ff"}
            onMouseLeave={e=>e.currentTarget.style.background=(i===0?"#fff9f0":i%2===0?"#fff":"#fafafa")}>
            <div style={{width:44,textAlign:"center",fontFamily:"'Courier New',monospace",fontWeight:900,fontSize:i===0?22:15,color:i===0?"#e65100":i<3?"#1565c0":"#b0bec5",flexShrink:0}}>{item.rank}</div>
            <div style={{width:3,background:item.heat>90?"#e53935":item.heat>80?"#fb8c00":"#66bb6a",alignSelf:"stretch",flexShrink:0}}/>
            <div style={{padding:"11px 14px",flex:1,minWidth:0}}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:3,flexWrap:"wrap"}}>
                <span style={{fontSize:10,fontWeight:800,letterSpacing:"0.08em",color:item.heat>90?"#c62828":item.heat>80?"#e65100":"#2e7d32"}}>{item.label}</span>
                <span style={{fontSize:10,fontWeight:700,color:item.div==="WOMEN'S"?"#7b1fa2":"#1a56a0",background:item.div==="WOMEN'S"?"#f3e5f5":"#e3f2fd",padding:"1px 7px",borderRadius:20,letterSpacing:"0.06em"}}>{item.div}</span>
                <span style={{fontSize:10,color:"#90a4ae",marginLeft:"auto"}}>{item.time}</span>
              </div>
              <p style={{fontWeight:i===0?700:600,fontSize:i===0?14:13,margin:0,lineHeight:1.35,color:"#1a1a2e",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{item.headline}</p>
            </div>
            <div style={{padding:"0 14px",flexShrink:0,display:"flex",alignItems:"center",gap:6}}>
              <div style={{width:36,height:4,background:"#e8eaed",borderRadius:2,overflow:"hidden"}}>
                <div style={{width:`${item.heat}%`,height:"100%",background:item.heat>90?"#e53935":item.heat>80?"#fb8c00":"#66bb6a",borderRadius:2}}/>
              </div>
              <span style={{fontSize:10,fontWeight:700,color:"#90a4ae",minWidth:20}}>{item.heat}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
function Rankings({div}) {
  const data=div==="men"?mensRankings:womensRankings;
  const ac=div==="men"?"#1a56a0":"#7b1fa2";
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",gap:16,background:"#f5f6fa",borderRadius:10,padding:"14px 18px",marginBottom:16,border:"1px solid #e0e3e8"}}>
        <BballSVG size={44} spin={true}/>
        <div><p style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:16,margin:"0 0 2px",color:"#1a1a2e"}}>AP Top 25 Poll</p>
        <p style={{fontSize:11,color:"#78909c",margin:0}}>Updated weekly · Movement from last week shown</p></div>
      </div>
      <div style={{border:"1px solid #e0e3e8",borderRadius:10,overflow:"hidden"}}>
        <div style={{display:"grid",gridTemplateColumns:"44px 32px 1fr 70px 72px 54px",gap:"0 6px",padding:"8px 12px",background:"#f5f6fa",borderBottom:`2px solid ${ac}`}}>
          {["#","MV","TEAM","CONF","W-L","PTS"].map((h,i)=><span key={i} style={{fontSize:10,fontWeight:800,color:"#78909c",letterSpacing:"0.1em"}}>{h}</span>)}
        </div>
        {data.map((r,i)=>{const mv=r.prev-r.rank;return(
          <div key={r.rank} style={{display:"grid",gridTemplateColumns:"44px 32px 1fr 70px 72px 54px",gap:"0 6px",alignItems:"center",padding:"10px 12px",background:i%2===0?"#fff":"#fafafa",borderBottom:"1px solid #e8eaed",cursor:"pointer"}}
            onMouseEnter={e=>e.currentTarget.style.background="#f0f4ff"}
            onMouseLeave={e=>e.currentTarget.style.background=(i%2===0?"#fff":"#fafafa")}>
            <div style={{display:"flex",alignItems:"center",gap:4}}>
              {r.rank===1&&<BballSVG size={14}/>}
              <span style={{fontFamily:"'Courier New',monospace",fontWeight:900,fontSize:r.rank<=3?17:13,color:r.rank===1?"#c62828":r.rank<=5?ac:"#455a64"}}>{r.rank}</span>
            </div>
            <span style={{fontSize:11,fontWeight:700,color:mv>0?"#2e7d32":mv<0?"#c62828":"#b0bec5"}}>{mv>0?`▲${mv}`:mv<0?`▼${Math.abs(mv)}`:"—"}</span>
            <span style={{fontWeight:600,fontSize:13,color:"#1a1a2e",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.team}</span>
            <span style={{fontSize:10,fontWeight:700,color:"#fff",background:ac,padding:"2px 6px",borderRadius:3,letterSpacing:"0.04em",textAlign:"center",display:"block",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.conf}</span>
            <span style={{fontFamily:"'Courier New',monospace",fontSize:12,color:"#546e7a"}}>{r.record}</span>
            <div style={{height:3,background:"#e8eaed",borderRadius:2}}><div style={{width:`${(r.pts/800)*100}%`,height:"100%",background:r.rank<=3?ac:"#90a4ae",borderRadius:2}}/></div>
          </div>
        );})}
      </div>
    </div>
  );
}
function PodcastGrid({div}) {
  const list=div==="both"?podcasts:podcasts.filter(p=>p.tag==="BOTH"||p.tag===(div==="men"?"MEN'S":"WOMEN'S"));
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(255px,1fr))",gap:14}}>
      {list.map(ep=>(
        <div key={ep.id} style={{border:"1px solid #e0e3e8",borderRadius:10,overflow:"hidden",background:"#fff",display:"flex",flexDirection:"column",cursor:"pointer",transition:"transform 0.15s"}}
          onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px)"}
          onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>
          <div style={{background:"#0a0f1e",padding:"18px 16px 14px",position:"relative",overflow:"hidden"}}>
            <CourtLineSVG width={300} height={90}/>
            <div style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",opacity:0.15}}><BballSVG size={52}/></div>
            <div style={{position:"relative",zIndex:1}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <span style={{fontSize:10,fontWeight:800,color:ep.tagC,background:ep.tagC+"22",padding:"2px 8px",borderRadius:3,letterSpacing:"0.1em"}}>{ep.tag}</span>
                <span style={{fontSize:10,color:"rgba(255,255,255,0.35)"}}>{ep.dur}</span>
              </div>
              <p style={{fontFamily:"Georgia,serif",fontWeight:700,fontSize:14,color:"#eceff1",margin:"0 0 10px",lineHeight:1.35}}>{ep.title}</p>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div style={{width:28,height:28,background:"#f7c521",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:900,color:"#0a0f1e",flexShrink:0}}>▶</div>
                <span style={{fontSize:10,color:"rgba(255,255,255,0.35)"}}>{ep.date} · {ep.views} views</span>
              </div>
            </div>
          </div>
          <div style={{padding:"12px 16px",flex:1}}><p style={{fontSize:12,color:"#546e7a",margin:0,lineHeight:1.6}}>{ep.desc}</p></div>
        </div>
      ))}
    </div>
  );
}
function PlayerNews({div}) {
  const list=div==="both"?playerNews:playerNews.filter(n=>n.div===(div==="men"?"MEN'S":"WOMEN'S"));
  return (
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))",gap:12}}>
      {list.map(n=>(
        <div key={n.id} style={{background:"#fff",border:"1px solid #e0e3e8",borderRadius:10,padding:"14px 16px",display:"flex",gap:12,cursor:"pointer",transition:"background 0.12s"}}
          onMouseEnter={e=>e.currentTarget.style.background="#f8f9ff"}
          onMouseLeave={e=>e.currentTarget.style.background="#fff"}>
          <div style={{flexShrink:0,marginTop:2}}><BballSVG size={28} opacity={n.div==="WOMEN'S"?0.7:1}/></div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5,flexWrap:"wrap"}}>
              <span style={{fontWeight:800,fontSize:13,color:"#1a1a2e"}}>{n.player}</span>
              <span style={{fontSize:11,color:"#90a4ae"}}>· {n.team}</span>
              <span style={{fontSize:9,fontWeight:800,background:n.tagBg,color:n.tagFg,padding:"2px 7px",borderRadius:3,letterSpacing:"0.08em",marginLeft:"auto"}}>{n.tag.toUpperCase()}</span>
            </div>
            <p style={{fontWeight:700,fontSize:12,margin:"0 0 4px",lineHeight:1.35,color:"#1a1a2e"}}>{n.hl}</p>
            <p style={{fontSize:11,color:"#78909c",margin:0,lineHeight:1.5}}>{n.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
function Brackets({div}) {
  const regions=div==="men"?mensRegions:womensRegions;
  const champ=div==="men"?"Michigan St.":"South Carolina";
  const runner=div==="men"?"Duke":"Notre Dame";
  return (
    <div>
      <div style={{background:"#0a0f1e",borderRadius:12,padding:"20px 24px",marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,position:"relative",overflow:"hidden"}}>
        <CourtLineSVG width={800} height={110}/>
        <div style={{position:"absolute",right:20,top:"50%",transform:"translateY(-50%)",opacity:0.35,zIndex:1}}><HoopSVG width={120}/></div>
        <div style={{position:"absolute",right:155,top:"8px",opacity:0.2,zIndex:1}}><BballSVG size={36} spin={true}/></div>
        <div style={{position:"relative",zIndex:2}}>
          <p style={{fontSize:9,fontWeight:900,color:"#f7c521",letterSpacing:"0.15em",margin:"0 0 4px"}}>PREDICTED CHAMPION</p>
          <p style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:28,color:"#fff",margin:0,letterSpacing:"-0.5px"}}>{champ}</p>
        </div>
        <div style={{textAlign:"right",position:"relative",zIndex:2}}>
          <p style={{fontSize:9,fontWeight:700,color:"#546e7a",letterSpacing:"0.1em",margin:"0 0 6px"}}>TITLE GAME</p>
          <p style={{fontSize:14,fontWeight:600,color:"#90a4ae",margin:"0 0 8px"}}>{champ} vs. {runner}</p>
          <div style={{display:"flex",gap:6,justifyContent:"flex-end"}}>
            {["Final Four","Elite 8","Sweet 16","R64"].map((l,i)=>(
              <span key={l} style={{fontSize:9,fontWeight:800,background:advColor[4-i]+"30",color:advColor[4-i],padding:"3px 8px",borderRadius:20}}>{l}</span>
            ))}
          </div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:10}}>
        {Object.entries(regions).map(([name,teams])=>(
          <div key={name} style={{border:"1px solid #e0e3e8",borderRadius:10,overflow:"hidden",background:"#fff"}}>
            <div style={{background:"#0a0f1e",padding:"8px 14px",display:"flex",alignItems:"center",gap:8}}>
              <BballSVG size={14}/><p style={{fontSize:10,fontWeight:800,color:"#90a4ae",letterSpacing:"0.12em",margin:0}}>{name.toUpperCase()} REGION</p>
            </div>
            {teams.map(t=>(
              <div key={t.s} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 14px",borderBottom:"1px solid #e8eaed"}}>
                <span style={{width:18,height:18,background:"#f5f6fa",borderRadius:3,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10,fontWeight:800,color:"#78909c",flexShrink:0}}>{t.s}</span>
                <span style={{fontSize:12,fontWeight:t.adv>=3?700:400,flex:1,color:t.adv>=3?"#1a1a2e":"#90a4ae",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.t}</span>
                <span style={{fontSize:9,fontWeight:800,background:advColor[t.adv]+"18",color:advColor[t.adv],padding:"2px 6px",borderRadius:20,flexShrink:0}}>{advLabel[t.adv]}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── PREDICTION MARKET ─────────────────────────────────────────────── */
function SignUpModal({onClose,onSignUp}) {
  const [step,setStep]=useState(1);
  const [form,setForm]=useState({name:"",email:"",password:"",dob:"",agreed:false});
  const [deposit,setDeposit]=useState(50);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  if(step===1) return (
    <div style={{position:"fixed",inset:0,background:"rgba(10,15,30,0.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}}>
      <div style={{background:"#fff",borderRadius:16,width:420,maxWidth:"94vw",overflow:"hidden"}}>
        <div style={{background:"#0a0f1e",padding:"22px 24px",position:"relative",overflow:"hidden"}}>
          <CourtLineSVG width={420} height={100}/>
          <div style={{position:"absolute",right:16,top:"50%",transform:"translateY(-50%)",opacity:0.2}}><BballSVG size={70}/></div>
          <div style={{position:"relative",zIndex:1}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
              <BballSVG size={24}/><span style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:18,color:"#f7c521"}}>Road to the Madness</span>
            </div>
            <p style={{fontSize:13,color:"rgba(255,255,255,0.6)",margin:0}}>Prediction Markets · Create your account</p>
          </div>
        </div>
        <div style={{padding:"24px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <div><label style={{fontSize:11,fontWeight:700,color:"#546e7a",letterSpacing:"0.06em",display:"block",marginBottom:4}}>FULL NAME</label>
              <input placeholder="Jane Smith" value={form.name} onChange={e=>set("name",e.target.value)} style={{width:"100%",padding:"9px 12px",border:"1px solid #dde1e7",borderRadius:8,fontSize:13,boxSizing:"border-box"}}/></div>
            <div><label style={{fontSize:11,fontWeight:700,color:"#546e7a",letterSpacing:"0.06em",display:"block",marginBottom:4}}>DATE OF BIRTH</label>
              <input type="date" value={form.dob} onChange={e=>set("dob",e.target.value)} style={{width:"100%",padding:"9px 12px",border:"1px solid #dde1e7",borderRadius:8,fontSize:13,boxSizing:"border-box"}}/></div>
          </div>
          <div style={{marginBottom:12}}><label style={{fontSize:11,fontWeight:700,color:"#546e7a",letterSpacing:"0.06em",display:"block",marginBottom:4}}>EMAIL</label>
            <input type="email" placeholder="you@example.com" value={form.email} onChange={e=>set("email",e.target.value)} style={{width:"100%",padding:"9px 12px",border:"1px solid #dde1e7",borderRadius:8,fontSize:13,boxSizing:"border-box"}}/></div>
          <div style={{marginBottom:16}}><label style={{fontSize:11,fontWeight:700,color:"#546e7a",letterSpacing:"0.06em",display:"block",marginBottom:4}}>PASSWORD</label>
            <input type="password" placeholder="Min 8 characters" value={form.password} onChange={e=>set("password",e.target.value)} style={{width:"100%",padding:"9px 12px",border:"1px solid #dde1e7",borderRadius:8,fontSize:13,boxSizing:"border-box"}}/></div>
          <label style={{display:"flex",alignItems:"flex-start",gap:8,marginBottom:20,cursor:"pointer"}}>
            <input type="checkbox" checked={form.agreed} onChange={e=>set("agreed",e.target.checked)} style={{marginTop:2}}/>
            <span style={{fontSize:11,color:"#78909c",lineHeight:1.5}}>I am 18+ years old, agree to the Terms of Service, understand that prediction markets involve financial risk, and confirm I am eligible to participate in my jurisdiction.</span>
          </label>
          <button onClick={()=>{if(form.name&&form.email&&form.agreed)setStep(2);}} style={{width:"100%",padding:"12px",background:form.name&&form.email&&form.agreed?"#0a0f1e":"#e0e3e8",color:form.name&&form.email&&form.agreed?"#fff":"#90a4ae",border:"none",borderRadius:8,fontSize:14,fontWeight:700,cursor:"pointer",letterSpacing:"0.04em"}}>
            Continue to Deposit →
          </button>
          <button onClick={onClose} style={{width:"100%",padding:"8px",background:"transparent",border:"none",fontSize:12,color:"#90a4ae",cursor:"pointer",marginTop:8}}>Cancel</button>
        </div>
      </div>
    </div>
  );
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(10,15,30,0.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}}>
      <div style={{background:"#fff",borderRadius:16,width:380,maxWidth:"94vw",padding:"28px 24px"}}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <BballSVG size={40} spin={true}/>
          <p style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:18,margin:"12px 0 4px",color:"#1a1a2e"}}>Fund Your Account</p>
          <p style={{fontSize:12,color:"#78909c",margin:0}}>Start with as little as $10 · Withdraw anytime</p>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginBottom:16}}>
          {[10,25,50,100].map(amt=>(
            <button key={amt} onClick={()=>setDeposit(amt)} style={{padding:"10px 0",border:`2px solid ${deposit===amt?"#1a56a0":"#e0e3e8"}`,borderRadius:8,background:deposit===amt?"#e3f2fd":"#fff",fontSize:13,fontWeight:700,color:deposit===amt?"#1a56a0":"#546e7a",cursor:"pointer"}}>${amt}</button>
          ))}
        </div>
        <div style={{background:"#f5f6fa",borderRadius:8,padding:"12px 14px",marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{fontSize:12,color:"#78909c"}}>Deposit amount</span>
            <span style={{fontSize:12,fontWeight:700,color:"#1a1a2e"}}>${deposit}.00</span>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
            <span style={{fontSize:12,color:"#78909c"}}>Welcome bonus (100%)</span>
            <span style={{fontSize:12,fontWeight:700,color:"#2e7d32"}}>+${deposit}.00</span>
          </div>
          <div style={{borderTop:"1px solid #e0e3e8",paddingTop:6,display:"flex",justifyContent:"space-between"}}>
            <span style={{fontSize:13,fontWeight:700,color:"#1a1a2e"}}>Starting balance</span>
            <span style={{fontSize:14,fontWeight:900,color:"#1a56a0"}}>${deposit*2}.00</span>
          </div>
        </div>
        <button onClick={()=>onSignUp(deposit*2)} style={{width:"100%",padding:"12px",background:"#1a56a0",color:"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:700,cursor:"pointer",letterSpacing:"0.04em"}}>
          🏀 Launch My Account — ${deposit*2} Balance
        </button>
        <button onClick={()=>setStep(1)} style={{width:"100%",padding:"8px",background:"transparent",border:"none",fontSize:12,color:"#90a4ae",cursor:"pointer",marginTop:8}}>← Back</button>
      </div>
    </div>
  );
}

function TradeModal({market,balance,onClose,onTrade}) {
  const [side,setSide]=useState("yes");
  const [shares,setShares]=useState(10);
  const prob=side==="yes"?market.yes:100-market.yes;
  const price=(prob/100).toFixed(2);
  const cost=(shares*price).toFixed(2);
  const payout=shares.toFixed(2);
  const profit=(payout-cost).toFixed(2);
  return (
    <div style={{position:"fixed",inset:0,background:"rgba(10,15,30,0.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}}>
      <div style={{background:"#fff",borderRadius:16,width:400,maxWidth:"94vw",overflow:"hidden"}}>
        <div style={{background:"#0a0f1e",padding:"16px 20px"}}>
          <p style={{fontSize:9,fontWeight:700,color:"#f7c521",letterSpacing:"0.12em",margin:"0 0 4px"}}>{market.cat.toUpperCase()} · {market.div}</p>
          <p style={{fontWeight:700,fontSize:14,color:"#fff",margin:0,lineHeight:1.4}}>{market.question}</p>
        </div>
        <div style={{padding:"20px"}}>
          {/* Side selector */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:16}}>
            {["yes","no"].map(s=>{
              const p=s==="yes"?market.yes:100-market.yes;
              const col=s==="yes"?"#2e7d32":"#c62828";
              return (
                <button key={s} onClick={()=>setSide(s)} style={{padding:"12px",border:`2px solid ${side===s?col:"#e0e3e8"}`,borderRadius:10,background:side===s?(s==="yes"?"#e8f5e9":"#ffebee"):"#fff",cursor:"pointer"}}>
                  <p style={{fontWeight:900,fontSize:18,color:col,margin:"0 0 2px"}}>{p}¢</p>
                  <p style={{fontSize:11,fontWeight:700,color:col,margin:0,letterSpacing:"0.05em"}}>{s==="yes"?"YES":"NO"}</p>
                </button>
              );
            })}
          </div>
          {/* Shares */}
          <div style={{marginBottom:14}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <label style={{fontSize:11,fontWeight:700,color:"#546e7a",letterSpacing:"0.06em"}}>SHARES</label>
              <span style={{fontSize:11,color:"#90a4ae"}}>Balance: ${balance.toFixed(2)}</span>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center"}}>
              <button onClick={()=>setShares(Math.max(1,shares-5))} style={{width:32,height:32,border:"1px solid #e0e3e8",borderRadius:8,background:"#f5f6fa",fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
              <input type="number" value={shares} min={1} max={500} onChange={e=>setShares(Math.max(1,Number(e.target.value)))} style={{flex:1,padding:"8px 12px",border:"1px solid #dde1e7",borderRadius:8,fontSize:14,fontWeight:700,textAlign:"center"}}/>
              <button onClick={()=>setShares(shares+5)} style={{width:32,height:32,border:"1px solid #e0e3e8",borderRadius:8,background:"#f5f6fa",fontSize:16,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
            </div>
            <input type="range" min={1} max={200} value={shares} onChange={e=>setShares(Number(e.target.value))} style={{width:"100%",marginTop:8}}/>
          </div>
          {/* Summary */}
          <div style={{background:"#f5f6fa",borderRadius:10,padding:"12px 14px",marginBottom:16}}>
            {[["Price per share",`$${price}`],["Cost",`$${cost}`],["Max payout",`$${payout}`],["Max profit",`$${profit}`]].map(([l,v])=>(
              <div key={l} style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{fontSize:12,color:"#78909c"}}>{l}</span>
                <span style={{fontSize:12,fontWeight:700,color:l==="Max profit"?"#2e7d32":"#1a1a2e"}}>{v}</span>
              </div>
            ))}
          </div>
          <button onClick={()=>onTrade(market,side,shares,Number(cost))} disabled={Number(cost)>balance} style={{width:"100%",padding:"12px",background:Number(cost)>balance?"#e0e3e8":side==="yes"?"#2e7d32":"#c62828",color:Number(cost)>balance?"#90a4ae":"#fff",border:"none",borderRadius:8,fontSize:14,fontWeight:700,cursor:Number(cost)>balance?"not-allowed":"pointer"}}>
            {Number(cost)>balance?"Insufficient Balance":`Buy ${shares} ${side.toUpperCase()} shares · $${cost}`}
          </button>
          <button onClick={onClose} style={{width:"100%",padding:"8px",background:"transparent",border:"none",fontSize:12,color:"#90a4ae",cursor:"pointer",marginTop:8}}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function PredictionMarket({div,user,balance,onSignUp,onTrade,portfolio}) {
  const [cat,setCat]=useState("futures");
  const [activeMkt,setActiveMkt]=useState(null);
  const filteredCat=MARKETS.filter(m=>(div==="both"||m.div==="BOTH"||m.div===(div==="men"?"MEN'S":"WOMEN'S"))&&m.cat===cat);

  return (
    <div>
      {/* Market hero banner */}
      <div style={{background:"#0a0f1e",borderRadius:12,padding:"18px 22px",marginBottom:18,position:"relative",overflow:"hidden"}}>
        <CourtLineSVG width={800} height={110}/>
        <div style={{position:"absolute",right:16,top:"50%",transform:"translateY(-50%)",opacity:0.25,zIndex:1}}><HoopSVG width={110}/></div>
        <div style={{position:"relative",zIndex:2,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12}}>
          <div>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
              <BballSVG size={22}/><span style={{fontSize:10,fontWeight:900,color:"#f7c521",letterSpacing:"0.15em"}}>PREDICTION MARKETS</span>
            </div>
            <p style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:20,color:"#fff",margin:"0 0 4px"}}>Trade on College Basketball outcomes</p>
            <p style={{fontSize:12,color:"rgba(255,255,255,0.5)",margin:0}}>Binary contracts · Yes/No resolution · Real-money wagering</p>
          </div>
          <div style={{display:"flex",alignItems:"center",flexWrap:"wrap",gap:12}}>
            {user ? (
              <div style={{background:"rgba(255,255,255,0.08)",borderRadius:10,padding:"10px 16px",textAlign:"center"}}>
                <p style={{fontSize:9,fontWeight:700,color:"#90a4ae",letterSpacing:"0.1em",margin:"0 0 2px"}}>YOUR BALANCE</p>
                <p style={{fontSize:20,fontWeight:900,color:"#f7c521",margin:0,fontFamily:"'Courier New',monospace"}}>${balance.toFixed(2)}</p>
              </div>
            ) : (
              <button onClick={onSignUp} style={{background:"#f7c521",color:"#0a0f1e",border:"none",borderRadius:8,padding:"12px 22px",fontSize:13,fontWeight:900,cursor:"pointer",letterSpacing:"0.06em"}}>
                🏀 Sign Up & Trade
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))",gap:10,marginBottom:18}}>
        {[{l:"Active Markets",v:"25"},{l:"Total Volume",v:"$14.2M"},{l:"Open Contracts",v:"8,400+"},{l:"Avg YES Price",v:"61¢"}].map(s=>(
          <div key={s.l} style={{background:"#fff",border:"1px solid #e0e3e8",borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
            <p style={{fontSize:9,fontWeight:800,color:"#90a4ae",letterSpacing:"0.1em",margin:"0 0 4px"}}>{s.l}</p>
            <p style={{fontFamily:"'Courier New',monospace",fontWeight:900,fontSize:18,color:"#1a1a2e",margin:0}}>{s.v}</p>
          </div>
        ))}
      </div>

      {/* Category tabs */}
      <div style={{display:"flex",gap:6,marginBottom:16,flexWrap:"wrap"}}>
        {CATEGORIES.map(c=>(
          <button key={c.id} onClick={()=>setCat(c.id)} style={{display:"flex",alignItems:"center",gap:6,padding:"7px 14px",border:`1.5px solid ${cat===c.id?"#1a56a0":"#e0e3e8"}`,borderRadius:20,background:cat===c.id?"#e3f2fd":"#fff",fontSize:12,fontWeight:cat===c.id?700:500,color:cat===c.id?"#1a56a0":"#546e7a",cursor:"pointer"}}>
            <i className={`ti ${c.icon}`} style={{fontSize:13}} aria-hidden="true"/>
            {c.label}
          </button>
        ))}
      </div>

      {/* Market cards */}
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {filteredCat.map(m=>{
          const pos=portfolio.find(p=>p.mktId===m.id);
          return (
            <div key={m.id} style={{background:"#fff",border:"1px solid #e0e3e8",borderRadius:12,padding:"16px 18px",cursor:"pointer",transition:"all 0.12s"}}
              onMouseEnter={e=>e.currentTarget.style.borderColor="#1a56a0"}
              onMouseLeave={e=>e.currentTarget.style.borderColor="#e0e3e8"}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,marginBottom:10,flexWrap:"wrap"}}>
                <div style={{flex:1,minWidth:200}}>
                  <div style={{display:"flex",gap:7,marginBottom:6,flexWrap:"wrap"}}>
                    <span style={{fontSize:10,fontWeight:800,color:m.div==="WOMEN'S"?"#7b1fa2":"#1a56a0",background:m.div==="WOMEN'S"?"#f3e5f5":m.div==="BOTH"?"#e0f2f1":"#e3f2fd",padding:"2px 8px",borderRadius:20,letterSpacing:"0.06em"}}>{m.div}</span>
                    <span style={{fontSize:10,fontWeight:700,color:"#546e7a",background:"#f5f6fa",padding:"2px 8px",borderRadius:20}}>Closes {m.close}</span>
                    <span style={{fontSize:10,fontWeight:700,color:"#2e7d32",background:"#e8f5e9",padding:"2px 8px",borderRadius:20}}>Vol {m.vol}</span>
                    {pos&&<span style={{fontSize:10,fontWeight:800,color:"#e65100",background:"#fff3e0",padding:"2px 8px",borderRadius:20}}>📌 In Portfolio</span>}
                  </div>
                  <p style={{fontWeight:700,fontSize:14,margin:"0 0 4px",color:"#1a1a2e",lineHeight:1.4}}>{m.question}</p>
                  <p style={{fontSize:12,color:"#78909c",margin:0,lineHeight:1.5}}>{m.desc}</p>
                </div>
                {/* Probability display */}
                {m.yes!==null ? (
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:8,minWidth:140}}>
                    {/* Prob bar */}
                    <div style={{width:"100%",height:6,background:"#e8eaed",borderRadius:3,overflow:"hidden"}}>
                      <div style={{width:`${m.yes}%`,height:"100%",background:m.yes>65?"#2e7d32":m.yes>40?"#1a56a0":"#c62828",borderRadius:3}}/>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",width:"100%"}}>
                      <div style={{textAlign:"center",flex:1}}>
                        <p style={{fontFamily:"'Courier New',monospace",fontWeight:900,fontSize:22,color:"#2e7d32",margin:0,lineHeight:1}}>{m.yes}¢</p>
                        <p style={{fontSize:10,fontWeight:700,color:"#2e7d32",margin:"2px 0 0",letterSpacing:"0.05em"}}>YES</p>
                      </div>
                      <div style={{width:1,background:"#e0e3e8",margin:"0 8px"}}/>
                      <div style={{textAlign:"center",flex:1}}>
                        <p style={{fontFamily:"'Courier New',monospace",fontWeight:900,fontSize:22,color:"#c62828",margin:0,lineHeight:1}}>{100-m.yes}¢</p>
                        <p style={{fontSize:10,fontWeight:700,color:"#c62828",margin:"2px 0 0",letterSpacing:"0.05em"}}>NO</p>
                      </div>
                    </div>
                    {user ? (
                      <button onClick={()=>setActiveMkt(m)} style={{width:"100%",padding:"8px",background:"#1a56a0",color:"#fff",border:"none",borderRadius:8,fontSize:12,fontWeight:700,cursor:"pointer"}}>
                        Trade →
                      </button>
                    ) : (
                      <button onClick={onSignUp} style={{width:"100%",padding:"8px",background:"#f0f4ff",color:"#1a56a0",border:"1.5px solid #1a56a0",borderRadius:8,fontSize:12,fontWeight:700,cursor:"pointer"}}>
                        Sign up to trade
                      </button>
                    )}
                  </div>
                ) : (
                  <div style={{minWidth:140}}>
                    {m.options.map(o=>(
                      <div key={o.label} style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                        <span style={{fontSize:11,fontWeight:600,color:"#1a1a2e",minWidth:80,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{o.label}</span>
                        <div style={{flex:1,height:5,background:"#e8eaed",borderRadius:3,overflow:"hidden"}}>
                          <div style={{width:`${o.prob}%`,height:"100%",background:"#1a56a0",borderRadius:3}}/>
                        </div>
                        <span style={{fontFamily:"'Courier New',monospace",fontSize:12,fontWeight:700,color:"#1a56a0",minWidth:28}}>{o.prob}¢</span>
                      </div>
                    ))}
                    {user ? (
                      <button onClick={()=>setActiveMkt(m)} style={{width:"100%",padding:"7px",background:"#1a56a0",color:"#fff",border:"none",borderRadius:8,fontSize:12,fontWeight:700,cursor:"pointer",marginTop:4}}>
                        Trade →
                      </button>
                    ) : (
                      <button onClick={onSignUp} style={{width:"100%",padding:"7px",background:"#f0f4ff",color:"#1a56a0",border:"1.5px solid #1a56a0",borderRadius:8,fontSize:12,fontWeight:700,cursor:"pointer",marginTop:4}}>
                        Sign up to trade
                      </button>
                    )}
                  </div>
                )}
              </div>
              {pos&&(
                <div style={{background:"#fff8e1",borderRadius:8,padding:"8px 12px",display:"flex",gap:16,flexWrap:"wrap"}}>
                  <span style={{fontSize:11,fontWeight:700,color:"#e65100"}}>Your position:</span>
                  <span style={{fontSize:11,color:"#546e7a"}}>{pos.shares} {pos.side.toUpperCase()} shares @ {pos.price}¢</span>
                  <span style={{fontSize:11,color:"#546e7a"}}>Cost: ${pos.cost.toFixed(2)}</span>
                  <span style={{fontSize:11,fontWeight:700,color:"#2e7d32"}}>Potential: ${pos.shares.toFixed(2)}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {activeMkt&&user&&(
        <TradeModal market={activeMkt} balance={balance}
          onClose={()=>setActiveMkt(null)}
          onTrade={(mkt,side,shares,cost)=>{onTrade(mkt,side,shares,cost);setActiveMkt(null);}}/>
      )}
    </div>
  );
}

function Portfolio({portfolio,balance}) {
  if(!portfolio.length) return (
    <div style={{textAlign:"center",padding:"60px 20px"}}>
      <BballSVG size={64} spin={true}/>
      <p style={{fontFamily:"Georgia,serif",fontWeight:700,fontSize:18,color:"#1a1a2e",margin:"16px 0 8px"}}>No positions yet</p>
      <p style={{fontSize:13,color:"#78909c"}}>Head over to Prediction Markets and make your first trade.</p>
    </div>
  );
  const totalCost=portfolio.reduce((s,p)=>s+p.cost,0);
  const totalPotential=portfolio.reduce((s,p)=>s+p.shares,0);
  return (
    <div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:10,marginBottom:20}}>
        {[{l:"Cash Balance",v:`$${balance.toFixed(2)}`},{l:"Amount Wagered",v:`$${totalCost.toFixed(2)}`},{l:"Max Payout",v:`$${totalPotential.toFixed(2)}`},{l:"Open Positions",v:portfolio.length}].map(s=>(
          <div key={s.l} style={{background:"#fff",border:"1px solid #e0e3e8",borderRadius:10,padding:"12px 14px",textAlign:"center"}}>
            <p style={{fontSize:9,fontWeight:800,color:"#90a4ae",letterSpacing:"0.1em",margin:"0 0 4px"}}>{s.l}</p>
            <p style={{fontFamily:"'Courier New',monospace",fontWeight:900,fontSize:18,color:"#1a1a2e",margin:0}}>{s.v}</p>
          </div>
        ))}
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {portfolio.map((pos,i)=>{
          const mkt=MARKETS.find(m=>m.id===pos.mktId);
          if(!mkt)return null;
          const curProb=pos.side==="yes"?mkt.yes:100-mkt.yes;
          const curVal=(pos.shares*(curProb/100)).toFixed(2);
          const pnl=(curVal-pos.cost).toFixed(2);
          return (
            <div key={i} style={{background:"#fff",border:"1px solid #e0e3e8",borderRadius:12,padding:"14px 16px"}}>
              <div style={{display:"flex",gap:8,marginBottom:8,flexWrap:"wrap"}}>
                <span style={{fontSize:10,fontWeight:800,color:pos.side==="yes"?"#2e7d32":"#c62828",background:pos.side==="yes"?"#e8f5e9":"#ffebee",padding:"2px 8px",borderRadius:20,letterSpacing:"0.08em"}}>{pos.side.toUpperCase()}</span>
                <span style={{fontSize:10,fontWeight:700,color:"#546e7a",background:"#f5f6fa",padding:"2px 8px",borderRadius:20}}>{mkt.cat}</span>
              </div>
              <p style={{fontWeight:700,fontSize:13,margin:"0 0 10px",color:"#1a1a2e",lineHeight:1.4}}>{mkt.question}</p>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(100px,1fr))",gap:10}}>
                {[{l:"Shares",v:pos.shares},{l:"Bought at",v:`${pos.price}¢`},{l:"Cost basis",v:`$${pos.cost.toFixed(2)}`},{l:"Current value",v:`$${curVal}`},{l:"P&L",v:`${pnl>0?"+":""}$${pnl}`}].map(f=>(
                  <div key={f.l} style={{background:"#f5f6fa",borderRadius:8,padding:"8px 10px"}}>
                    <p style={{fontSize:9,fontWeight:700,color:"#90a4ae",letterSpacing:"0.08em",margin:"0 0 2px"}}>{f.l.toUpperCase()}</p>
                    <p style={{fontSize:13,fontWeight:700,color:f.l==="P&L"?(pnl>=0?"#2e7d32":"#c62828"):"#1a1a2e",margin:0,fontFamily:"'Courier New',monospace"}}>{f.v}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── MAIN APP ──────────────────────────────────────────────────────── */
const NAV=[
  {id:"trending", icon:"ti-flame",        label:"Trending"},
  {id:"markets",  icon:"ti-chart-candle", label:"Markets"},
  {id:"portfolio",icon:"ti-wallet",       label:"Portfolio"},
  {id:"rankings", icon:"ti-list-numbers", label:"Rankings"},
  {id:"podcast",  icon:"ti-player-play",  label:"Podcast"},
  {id:"news",     icon:"ti-news",         label:"Player News"},
  {id:"brackets", icon:"ti-tournament",   label:"Brackets"},
];

export default function App() {
  const [section,setSection]=useState("trending");
  const [div,setDiv]=useState("both");
  const [showSignUp,setShowSignUp]=useState(false);
  const [user,setUser]=useState(null);
  const [balance,setBalance]=useState(0);
  const [portfolio,setPortfolio]=useState([]);

  const accent=div==="men"?"#1a56a0":div==="women"?"#7b1fa2":"#c62828";
  const titles={trending:"What's Trending",markets:"Prediction Markets",portfolio:"My Portfolio",rankings:"AP Top 25",podcast:"Video Podcast",news:"Player News",brackets:"Bracket Outlook"};

  const handleSignUp=(startBalance)=>{
    setUser({name:"You"});setBalance(startBalance);setShowSignUp(false);setSection("markets");
  };
  const handleTrade=(mkt,side,shares,cost)=>{
    if(cost>balance)return;
    setBalance(b=>parseFloat((b-cost).toFixed(2)));
    const price=side==="yes"?mkt.yes:100-mkt.yes;
    setPortfolio(p=>[...p,{mktId:mkt.id,side,shares,price,cost}]);
  };

  return (
    <div style={{fontFamily:"'Trebuchet MS','Segoe UI',sans-serif",minHeight:"100vh",background:"#f0f2f5"}}>
      <style>{`
        @keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes spinBall{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        .ticker-track{animation:ticker 30s linear infinite}
        .ticker-track:hover{animation-play-state:paused}
      `}</style>

      {/* MASTHEAD */}
      <div style={{background:"#0a0f1e"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 20px"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 0 12px",borderBottom:"1px solid rgba(255,255,255,0.07)",gap:12,flexWrap:"wrap"}}>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <BballSVG size={36} spin={true}/>
              <div style={{display:"flex",alignItems:"baseline",gap:8}}>
                <span style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:24,color:"#f7c521",letterSpacing:"-1px"}}>ROAD</span>
                <span style={{fontSize:13,color:"rgba(255,255,255,0.25)",fontWeight:300}}>TO THE</span>
                <span style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:24,color:"#ef6c00",letterSpacing:"-1px"}}>MADNESS</span>
                <span style={{fontSize:9,fontWeight:700,color:"rgba(255,255,255,0.2)",letterSpacing:"0.12em",marginLeft:4}}>NCAA BASKETBALL</span>
              </div>
            </div>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              {user?(
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{textAlign:"right"}}>
                    <p style={{fontSize:9,fontWeight:700,color:"#90a4ae",letterSpacing:"0.08em",margin:0}}>BALANCE</p>
                    <p style={{fontSize:15,fontWeight:900,color:"#f7c521",margin:0,fontFamily:"'Courier New',monospace"}}>${balance.toFixed(2)}</p>
                  </div>
                  <button onClick={()=>setSection("portfolio")} style={{background:"rgba(247,197,33,0.15)",border:"1px solid rgba(247,197,33,0.3)",color:"#f7c521",borderRadius:8,padding:"7px 14px",fontSize:12,fontWeight:700,cursor:"pointer"}}>My Portfolio →</button>
                </div>
              ):(
                <button onClick={()=>setShowSignUp(true)} style={{background:"#f7c521",color:"#0a0f1e",border:"none",borderRadius:8,padding:"9px 18px",fontSize:12,fontWeight:900,cursor:"pointer",letterSpacing:"0.05em"}}>🏀 Sign Up & Trade</button>
              )}
              <div style={{display:"flex",alignItems:"center",gap:6}}>
                <span style={{width:7,height:7,borderRadius:"50%",background:"#f44336",display:"inline-block"}}/>
                <span style={{fontSize:10,fontWeight:700,color:"#f44336",letterSpacing:"0.1em"}}>LIVE</span>
              </div>
            </div>
          </div>
        </div>
        <Ticker/>
      </div>

      <div style={{maxWidth:1100,margin:"0 auto",padding:"0 20px"}}>
        <div style={{display:"grid",gridTemplateColumns:"196px 1fr",gap:0,minHeight:"calc(100vh - 90px)"}}>

          {/* SIDEBAR */}
          <div style={{borderRight:"1px solid #e0e3e8",padding:"18px 0",background:"#fff",display:"flex",flexDirection:"column",gap:2}}>
            <div style={{padding:"0 16px 14px",textAlign:"center",borderBottom:"1px solid #e0e3e8",marginBottom:8}}>
              <BballSVG size={38} spin={true}/>
              <p style={{fontSize:9,fontWeight:700,color:"#b0bec5",letterSpacing:"0.1em",margin:"6px 0 0"}}>MARCH MADNESS PORTAL</p>
            </div>
            <div style={{padding:"0 12px 12px",borderBottom:"1px solid #e0e3e8",marginBottom:8}}>
              <p style={{fontSize:9,fontWeight:800,color:"#90a4ae",letterSpacing:"0.12em",margin:"0 0 8px"}}>DIVISION</p>
              {[{id:"both",label:"All Divisions"},{id:"men",label:"Men's D1"},{id:"women",label:"Women's D1"}].map(d=>(
                <button key={d.id} onClick={()=>setDiv(d.id)} style={{display:"flex",alignItems:"center",gap:8,width:"100%",textAlign:"left",background:div===d.id?(d.id==="men"?"#e3f2fd":d.id==="women"?"#f3e5f5":"#fce4ec"):"transparent",border:"none",borderRadius:6,padding:"7px 10px",fontSize:12,fontWeight:div===d.id?700:500,color:div===d.id?(d.id==="men"?"#1a56a0":d.id==="women"?"#7b1fa2":"#c62828"):"#546e7a",cursor:"pointer",marginBottom:2}}>
                  {div===d.id&&<BballSVG size={11}/>}{d.label}
                </button>
              ))}
            </div>
            <div style={{padding:"0 12px",flex:1}}>
              <p style={{fontSize:9,fontWeight:800,color:"#90a4ae",letterSpacing:"0.12em",margin:"0 0 6px"}}>SECTIONS</p>
              {NAV.map(n=>(
                <button key={n.id} onClick={()=>setSection(n.id)} style={{display:"flex",alignItems:"center",gap:10,width:"100%",textAlign:"left",background:section===n.id?"#f0f4ff":"transparent",border:"none",borderLeft:section===n.id?`3px solid ${accent}`:"3px solid transparent",borderRadius:"0 6px 6px 0",padding:"9px 10px 9px 9px",fontSize:13,fontWeight:section===n.id?700:500,color:section===n.id?accent:"#546e7a",cursor:"pointer",marginBottom:2}}>
                  <i className={`ti ${n.icon}`} style={{fontSize:15,flexShrink:0}} aria-hidden="true"/>
                  {n.label}
                  {n.id==="trending"&&<span style={{marginLeft:"auto",fontSize:9,fontWeight:800,background:"#f44336",color:"#fff",padding:"1px 6px",borderRadius:20}}>NEW</span>}
                  {n.id==="markets"&&<span style={{marginLeft:"auto",fontSize:9,fontWeight:800,background:"#2e7d32",color:"#fff",padding:"1px 6px",borderRadius:20}}>25</span>}
                  {n.id==="portfolio"&&portfolio.length>0&&<span style={{marginLeft:"auto",fontSize:9,fontWeight:800,background:"#e65100",color:"#fff",padding:"1px 6px",borderRadius:20}}>{portfolio.length}</span>}
                </button>
              ))}
            </div>
            <div style={{margin:"14px 12px 0",padding:"12px",background:"#f5f6fa",borderRadius:8,border:"1px solid #e0e3e8"}}>
              <p style={{fontSize:9,fontWeight:800,color:"#90a4ae",letterSpacing:"0.1em",margin:"0 0 8px"}}>FAST STATS</p>
              {[{l:"Days to Selection",v:"3"},{l:"Teams in field",v:"68"},{l:"Players in portal",v:"47"},{l:"Active markets",v:"25"}].map(s=>(
                <div key={s.l} style={{display:"flex",justifyContent:"space-between",alignItems:"baseline",marginBottom:5}}>
                  <span style={{fontSize:11,color:"#78909c",lineHeight:1.3,paddingRight:6}}>{s.l}</span>
                  <span style={{fontFamily:"'Courier New',monospace",fontWeight:900,fontSize:15,color:"#1a1a2e",flexShrink:0}}>{s.v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* MAIN */}
          <div style={{background:"#f0f2f5",padding:"22px"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:18,flexWrap:"wrap",gap:8}}>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <BballSVG size={26}/>
                <div>
                  <h2 style={{fontFamily:"Georgia,serif",fontWeight:900,fontSize:20,margin:0,color:"#1a1a2e",letterSpacing:"-0.3px",lineHeight:1}}>{titles[section]}</h2>
                  <p style={{fontSize:11,color:"#90a4ae",margin:"2px 0 0"}}>{div==="both"?"All Divisions":div==="men"?"Men's D1":"Women's D1"} · NCAA 2025–26</p>
                </div>
              </div>
              <span style={{fontSize:10,color:"#b0bec5"}}>Updated {new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})}</span>
            </div>

            {section==="trending"  && <TrendingSection div={div}/>}
            {section==="markets"   && <PredictionMarket div={div} user={user} balance={balance} onSignUp={()=>setShowSignUp(true)} onTrade={handleTrade} portfolio={portfolio}/>}
            {section==="portfolio" && <Portfolio portfolio={portfolio} balance={balance}/>}
            {section==="rankings"  && <Rankings div={div==="both"?"men":div}/>}
            {section==="podcast"   && <PodcastGrid div={div}/>}
            {section==="news"      && <PlayerNews div={div}/>}
            {section==="brackets"  && <Brackets div={div==="both"?"men":div}/>}
          </div>
        </div>
      </div>

      {showSignUp&&<SignUpModal onClose={()=>setShowSignUp(false)} onSignUp={handleSignUp}/>}
    </div>
  );
}
