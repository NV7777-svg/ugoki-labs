(()=>{
const setup=`UGOKI Sample =
DATATABLE("Region",STRING,"Day",INTEGER,"Actual",INTEGER,"Prior",INTEGER,"Target",INTEGER,
{
{"North",1,120,100,160},{"North",2,145,130,160},{"North",3,132,140,160},{"North",4,160,150,160},{"North",5,180,150,160},{"North",6,153,160,160},{"North",7,190,170,160},
{"West",1,90,95,130},{"West",2,100,95,130},{"West",3,105,100,130},{"West",4,95,115,130},{"West",5,130,125,130},{"West",6,150,120,130},{"West",7,140,130,130}
})`;
const base=`UGOKI Actual = SUM('UGOKI Sample'[Actual])

UGOKI Prior = SUM('UGOKI Sample'[Prior])

UGOKI Target = SUM('UGOKI Sample'[Target])

UGOKI Change % =
IF(NOT ISBLANK([UGOKI Actual]),DIVIDE([UGOKI Actual]-[UGOKI Prior],[UGOKI Prior]))

UGOKI Attainment % = DIVIDE([UGOKI Actual],[UGOKI Target])`;
const refs={measure:{name:'Create measures',url:'https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-tutorial-create-measures'},data:{name:'DATATABLE',url:'https://learn.microsoft.com/en-us/dax/datatable-function-dax'},div:{name:'Safe division',url:'https://learn.microsoft.com/en-us/dax/best-practices/dax-divide-function-operator'},fmt:{name:'Conditional formatting',url:'https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-conditional-formatting'},book:{name:'Report bookmarks',url:'https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-bookmarks'},nav:{name:'Bookmark navigators',url:'https://learn.microsoft.com/en-us/power-bi/create-reports/button-navigators'},concat:{name:'CONCATENATEX',url:'https://learn.microsoft.com/en-us/dax/concatenatex-function-dax'},secure:{name:'HTML Content sanitization',url:'https://html-content.com/docs/sanitization'},ed:{name:'HTML Content editions',url:'https://html-content.com/docs/visual-editions'},example:{name:'HTML Content example',url:'https://html-content.com/docs/simple-example'},limit:{name:'Visual limitations',url:'https://html-content.com/docs/limitations'}};
const common=['In a local Power BI Desktop report, select Modeling > New table and paste the shared UGOKI Sample statement.','Create each of the five shared measures separately using New measure.','Add Region and Day slicers to exercise filter context.'];
const htmlSteps=['Use a dark background (#20242A). Under Content formatting, set On data update to Preserve unchanged content to avoid two plays on first visit.','Use DAX for slicers. HTML and SVG previews contain sample values.','Add HTML Content Secure (formerly Lite) from AppSource only if approved in your organization. Check your exact installed edition.','Create the example measure and add it to the visual Values data role. Use a single measure with no grouping initially.','Keep native numeric Card or table alongside for accessible fallback.'];
const checks=['Compare output against native measures with all regions, North, West, Day filters, empty/blank and zero denominators.','Test in Power BI Desktop and Service, including zoom, keyboard, reduced motion, export and mobile.','If styles are removed or motion is unavailable, use static numeric values. Do not switch editions silently.'];
const cardCSS='<style>.ul-card{box-sizing:border-box;background:#192027;color:#f5f2ed;padding:14px 16px;border:1px solid #414d5d;border-radius:3px;font:14px Segoe UI,Arial,sans-serif;max-width:420px;margin:4px auto}.ul-label{font-size:12px;color:#b5c0c8;font-weight:600}.ul-value{font-size:34px;font-weight:700;line-height:1.15;margin:5px 0;color:#fff}.ul-muted{font-size:12px;color:#c0c9cf}.ul-pos{color:#9de0c7}.ul-neg{color:#ff8c7c}@media(prefers-reduced-motion:reduce){.ul-motion{animation:none!important;transition:none!important}}</style>';
const revealCSS='<style>@keyframes ul-reveal{from{opacity:.25;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.ul-motion{animation:ul-reveal 420ms ease-out both}@media(prefers-reduced-motion:reduce){.ul-motion{animation:none!important}}</style>';
const railCSS='<style>.ul-rail{height:14px;background:#424f5c;border-radius:2px;overflow:hidden;position:relative;margin:10px 0}.ul-fill{display:block;height:100%;background:#ff513d;transform-origin:left}@keyframes ul-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}.ul-motion{animation:ul-fill 650ms ease-out both}@media(prefers-reduced-motion:reduce){.ul-motion{animation:none!important}}</style>';
const daxString=s=>'"'+s.replace(/"/g,'""')+'"';
const card=(name,v,sub)=>cardCSS+'<div class="ul-card"><div class="ul-label">'+name+'</div><div class="ul-value">'+v+'</div><div class="ul-muted">'+sub+'</div></div>';
const svgWrap=(inner,label)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 104" role="img" aria-label="'+label+'" width="100%" style="max-width:420px;display:block;margin:auto;background:#192027;font-family:Segoe UI,Arial,sans-serif">'+inner+'</svg>';
const lab=(id,title,category,renderer,description,dax,html,svg,steps,verify,sources)=>({id,title,category,renderer,status:id.startsWith("native-") ? (id==="native-navigation" ? "Desktop verified · Bookmarks, no Morph" : "Desktop verified · Native") : (id.startsWith("svg-") ? "Desktop verified · Static SVG" : "Desktop motion verified") + " · Secure 2.0.0.0",description,dax,html,svg,steps,checks:verify,sources});
const arr=[];
arr.push(lab('native-kpi','Native KPI baseline','Executive reporting','Native Power BI','Use a native card for an independently auditable KPI before adding effects.',setup+'\n\n'+base,card('Actual orders','1,890','Prior: 1,780 / Change +6.2%'),'', [...common,'Set Actual, Prior and Target to whole numbers; Change and Attainment to percentages. Add native Cards for Actual and Change.'],['Total 1,890 vs 1,780 (+6.18%). North 1,080 vs 1,000 (8%). West 810 vs 780 (3.85%). Zero prior should give BLANK.'],[refs.measure,refs.data,refs.div]));
const kpiDax=`UGOKI KPI Reveal =
VAR A=[UGOKI Actual]
VAR D=IF(ISBLANK(A)||ISBLANK([UGOKI Change %]),BLANK(),ROUND([UGOKI Change %],3))
VAR L=IF(ISBLANK(A),"No data",FORMAT(A,"#,0","en-US"))
VAR Delta=IF(ISBLANK(A),"No comparison",IF(ISBLANK(D),"Prior unavailable",FORMAT(D,"+0.0%;-0.0%;0.0%","en-US") & " vs prior"))
VAR C=IF(ISBLANK(D)||D=0,"ul-muted",IF(D<0,"ul-neg","ul-pos"))
RETURN "<style>.ul-card{box-sizing:border-box;background:#192027;color:#f5f2ed;padding:14px 16px;border:1px solid #414d5d;border-radius:3px;font:14px Segoe UI,Arial,sans-serif;max-width:420px;margin:4px auto}.ul-label{font-size:12px;color:#b5c0c8;font-weight:600}.ul-value{font-size:34px;font-weight:700;line-height:1.15;margin:5px 0;color:#fff}.ul-muted{font-size:12px;color:#c0c9cf}.ul-pos{color:#9de0c7}.ul-neg{color:#ff8c7c}@media(prefers-reduced-motion:reduce){.ul-motion{animation:none!important;transition:none!important}}</style><style>@keyframes ul-reveal{from{opacity:.25;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}.ul-motion{animation:ul-reveal 420ms ease-out both}@media(prefers-reduced-motion:reduce){.ul-motion{animation:none!important}}</style>" &
"<div class='ul-card'><div class='ul-label'>Actual orders</div><div class='ul-value ul-motion'>" & L &
"</div><div class='ul-muted " & C & "'>" & Delta & "</div></div>"`;
arr.push(lab('html-kpi','KPI soft reveal','KPI cards','HTML Content Secure','Reveal the real calculated value over 420ms without inventing intermediate results.',kpiDax,cardCSS+revealCSS+'<div class="ul-card"><div class="ul-label">Actual orders</div><div class="ul-value ul-motion">1,890</div><div class="ul-muted ul-pos">+6.2% vs prior</div></div>','',[...common,...htmlSteps],['All regions 1,890/+6.2%; North 1,080/+8.0%; West 810/+3.8%.',...checks],[refs.measure,refs.secure,refs.ed,refs.example,refs.limit]));
const railDax=`UGOKI Target Rail =
VAR R=[UGOKI Attainment %]
VAR W=FORMAT(100*MIN(1,MAX(0,COALESCE(R,0))),"0.0","en-US")
VAR L=IF(ISBLANK([UGOKI Target])||[UGOKI Target]=0,"Target unavailable",IF(ISBLANK([UGOKI Actual]),"No data",FORMAT(R,"0.0%","en-US")))
RETURN "<style>.ul-card{box-sizing:border-box;background:#192027;color:#f5f2ed;padding:14px 16px;border:1px solid #414d5d;border-radius:3px;font:14px Segoe UI,Arial,sans-serif;max-width:420px;margin:4px auto}.ul-label{font-size:12px;color:#b5c0c8;font-weight:600}.ul-value{font-size:34px;font-weight:700;line-height:1.15;margin:5px 0;color:#fff}.ul-muted{font-size:12px;color:#c0c9cf}.ul-pos{color:#9de0c7}.ul-neg{color:#ff8c7c}@media(prefers-reduced-motion:reduce){.ul-motion{animation:none!important;transition:none!important}}</style><style>.ul-rail{height:14px;background:#424f5c;border-radius:2px;overflow:hidden;position:relative;margin:10px 0}.ul-fill{display:block;height:100%;background:#ff513d;transform-origin:left}@keyframes ul-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}.ul-motion{animation:ul-fill 650ms ease-out both}@media(prefers-reduced-motion:reduce){.ul-motion{animation:none!important}}</style>" &
"<div class='ul-card'><div class='ul-label'>Target attainment</div><div class='ul-value'>" & L &
"</div><div class='ul-rail'><span class='ul-fill ul-motion' style='width:" & W & "%'></span></div><div class='ul-muted'>" &
IF(ISBLANK([UGOKI Actual]),"No",FORMAT([UGOKI Actual],"#,0","en-US")) & " actual / " & FORMAT([UGOKI Target],"#,0","en-US") & " target</div></div>"`;
arr.push(lab('html-target','Target attainment rail','KPI cards','HTML Content Secure','Animate the bar to its calculated value; cap the rail at 100% while retaining above-target numeric labels.',railDax,cardCSS+railCSS+'<div class="ul-card"><div class="ul-label">Target attainment</div><div class="ul-value">93.1%</div><div class="ul-rail"><span class="ul-fill ul-motion" style="width:93.1%"></span></div><div class="ul-muted">1,890 / 2,030 target</div></div>','',[...common,...htmlSteps,'Allow more than 200 px height at 350 px wide to avoid scrolling.'],['Expected 93.1%; North 96.4%; West 89.0%. Check 0, 100%, over target, blank.',...checks],[refs.div,refs.secure,refs.ed,refs.example]));
const vals=[210,245,237,255,310,303,330],points=vals.map((v,i)=>(16+i*48)+','+(84-v*.15)).join(' ');
const spark=svgWrap('<text x="16" y="14" fill="#dce4e9" font-size="11">Daily orders (0–400)</text><path d="M16 84H304" stroke="#6b7b88"/><polyline points="'+points+'" stroke="#ff513d" stroke-width="2.5" fill="none"/><text x="16" y="98" fill="#c0c9cf" font-size="10">Day 1</text><text x="268" y="98" fill="#c0c9cf" font-size="10">Day 7</text>','Daily orders from day 1 to 7');
const sparkDax=`UGOKI SVG Sparkline =
VAR T=ADDCOLUMNS(VALUES('UGOKI Sample'[Day]),"__A",CALCULATE([UGOKI Actual]))
VAR MaxValue=MAXX(T,[__A])
VAR MinValue=MINX(T,[__A])
VAR Points=CONCATENATEX(T,FORMAT(16+('UGOKI Sample'[Day]-1)*48,"0.0","en-US") & "," &
 FORMAT(84-[__A]*0.15,"0.0","en-US")," ",'UGOKI Sample'[Day],ASC)
RETURN IF(COUNTROWS(T)<>7 || ISBLANK(MaxValue) || MinValue<0 || MaxValue>400,
"<div style='color:#dce4e9;font:13px Segoe UI,Arial,sans-serif'>Select all seven days and values between zero and 400.</div>",
"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 104' role='img' aria-label='Daily orders, zero to 400'><rect width='320' height='104' fill='#192027'/><text x='16' y='14' font-size='11' fill='#dce4e9'>Daily orders (0–400)</text><path d='M16 84H304' stroke='#6b7b88'/><polyline points='" & Points & "' stroke='#ff513d' stroke-width='2.5' fill='none' stroke-linejoin='round'/><text x='16' y='98' fill='#c0c9cf' font-size='10'>Day 1</text><text x='268' y='98' fill='#c0c9cf' font-size='10'>Day 7</text></svg>")`;
arr.push(lab('svg-sparkline','Seven-day SVG line','Data storytelling','HTML Content Secure','Generate an ordered vector line with a fixed zero-to-400 scale and an explicit fallback when a day is missing.',sparkDax,spark,spark,[...common,...htmlSteps],['Expected 210,245,237,255,310,303,330. Fewer than seven days returns fallback.',...checks],[refs.concat,refs.secure,refs.ed,refs.example]));
const bars=svgWrap('<text x="14" y="13" font-size="11" fill="#dce4e9">Daily orders (0–400)</text><path d="M14 85H306" stroke="#667686"/>'+vals.map((v,i)=>'<rect x="'+(15+i*42)+'" y="'+(85-v*.15)+'" width="24" height="'+v*.15+'" fill="#ff513d"/><text x="'+(22+i*42)+'" y="99" font-size="10" fill="#c0c9cf">'+(i+1)+'</text>').join(''),'Daily orders, zero baseline');
const barsDax=`UGOKI SVG Daily Bars =
VAR T=ADDCOLUMNS(VALUES('UGOKI Sample'[Day]),"__A",CALCULATE([UGOKI Actual]))
VAR Bars=CONCATENATEX(T,
 VAR X=15+('UGOKI Sample'[Day]-1)*42
 VAR H=[__A]*0.15
 RETURN "<rect x='" & FORMAT(X,"0","en-US") & "' y='" & FORMAT(85-H,"0.0","en-US") &
 "' width='24' height='" & FORMAT(H,"0.0","en-US") & "' fill='#ff513d'/><text x='" &
 FORMAT(X+7,"0","en-US") & "' y='99' font-size='10' fill='#c0c9cf'>" &
 FORMAT('UGOKI Sample'[Day],"0","en-US") & "</text>","",'UGOKI Sample'[Day],ASC)
RETURN IF(COUNTROWS(T)=0 || ISBLANK(MAXX(T,[__A])) || MINX(T,[__A])<0 || MAXX(T,[__A])>400,
"<div style='color:#dce4e9;font:13px Segoe UI,Arial,sans-serif'>No data, or values outside the demo scale.</div>",
"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 104' role='img' aria-label='Daily orders zero to 400'><rect width='320' height='104' fill='#192027'/><text x='14' y='13' font-size='11' fill='#dce4e9'>Daily orders (0–400)</text><path d='M14 85H306' stroke='#667686'/>" & Bars & "</svg>")`;
arr.push(lab('svg-bars','SVG daily bar strip','Data storytelling','HTML Content Secure','Map days to fixed slots using sorted DAX and a zero baseline. Static fallback avoids relying on unsupported motion.',barsDax,bars,bars,[...common,...htmlSteps],['Day 7 = 330, Day 5 = 310; selecting Day 4 keeps slot 4.',...checks],[refs.concat,refs.secure,refs.ed,refs.example]));
const variance=svgWrap('<rect x="10" y="15" width="300" height="74" rx="2" fill="#22332e"/><path d="M22 52l8-8 8 8m-8-8v15" fill="none" stroke="#9de0c7" stroke-width="2"/><text x="49" y="46" fill="#9de0c7" font-size="13">vs prior</text><text x="49" y="75" fill="#f5f2ed" font-size="26" font-weight="700">+6.2%</text>','Positive 6.2 percent change');
const varDax=`UGOKI SVG Variance =
VAR D=IF(ISBLANK([UGOKI Actual])||ISBLANK([UGOKI Change %]),BLANK(),ROUND([UGOKI Change %],3))
VAR Positive=NOT ISBLANK(D) && D>=0
VAR Label=IF(ISBLANK(D),"Unavailable",FORMAT(D,"+0.0%;-0.0%;0.0%","en-US"))
VAR Fg=IF(ISBLANK(D)||D=0,"#c0c9cf",IF(Positive,"#9de0c7","#ff8c7c"))
VAR Panel=IF(ISBLANK(D)||D=0,"#29333c",IF(Positive,"#22332e","#392624"))
VAR P=IF(ISBLANK(D),"M22 52h16",IF(D>0,"M22 52l8-8 8 8m-8-8v15",IF(D<0,"M22 48l8 8 8-8m-8 8V41","M22 52h16")))
RETURN "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 104' role='img' aria-label='Change versus prior'><rect width='320' height='104' fill='#192027'/><rect x='10' y='15' width='300' height='74' rx='2' fill='" & Panel & "'/><path d='" & P & "' fill='none' stroke='" & Fg & "' stroke-width='2'/><text x='49' y='46' fill='" & Fg & "' font-size='13'>vs prior</text><text x='49' y='75' fill='#f5f2ed' font-size='26' font-weight='700'>" & Label & "</text></svg>"`;
arr.push(lab('svg-variance','SVG variance signal','Executive reporting','HTML Content Secure','Show direction with sign, arrow shape and written value, not color alone.',varDax,variance,variance,[...common,...htmlSteps],['All regions +6.2%; North Day 3 −5.71%. Zero shows neutral; missing shows unavailable.',...checks],[refs.div,refs.secure,refs.ed,refs.example]));
const formatDax=`UGOKI Signal Color =
VAR D=[UGOKI Change %]
RETURN SWITCH(TRUE(),ISBLANK(D),"#66717D",D<0,"#A93327",D>0,"#126246","#4B5660")`;
arr.push(lab('native-signal','Native variance colors','Executive reporting','Native Power BI','Use native conditional formatting without CSS or a custom visual.',formatDax,card('Native variance example','+6.2%','Positive / negative / neutral'),'',[...common,'Create UGOKI Signal Color. Add Region and UGOKI Change % to a table.','Conditional formatting > Font color > Field value > UGOKI Signal Color. Use a light table background and visible percentage labels.'],['North 8%, West 3.85%. North day 3 −5.71%; apply negative color. Check blank/subtotal and contrast.'],[refs.measure,refs.fmt,refs.div]));
arr.push(lab('native-navigation','Bookmark story states','Dashboard navigation','Native Power BI','Build native Overview and Focus states that preserve filters. This is report interaction rather than Morph animation.',base,card('Native story states','Overview / Focus','Show and hide report layout groups using bookmarks.'),'',[...common,'Create two layouts on the same report page using View > Selection groups.','Add Overview and Focus bookmarks. Clear Data on both bookmarks, retain Display, use Selected visuals where appropriate and update each bookmark.','Insert > Buttons > Navigator > Bookmark navigator. Ctrl-click in edit mode to exercise actions.'],['Change Region and select each state; Region must persist. Verify keyboard focus and no invisible interaction blockers.'],[refs.book,refs.nav,refs.measure]));
window.UGOKI_LAB_SETUP={table:setup,measures:base,expected:'All regions 1,890 actual / 1,780 prior / 2,030 target; +6.18% change; 93.10% attainment. North 1,080/1,000/1,120. West 810/780/910.',note:'Each New table and New measure expression must be created separately. Verify output in Power BI Desktop and Service before production.'};
window.UGOKI_LABS=arr;
})();
