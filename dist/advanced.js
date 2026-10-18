/* A first selection of skills, not complete coverage of any school year. */
const AdvancedMath = (() => {
  const definitions = [
    ['multiply',3,'Like grupper og gange','×','Oppdag gange som flere like grupper.','Gange kan vises som like grupper. Tre grupper med fire i hver betyr 3 × 4.',['add'],'3 poser med 4 epler i hver inneholder 12 epler.','Tegn én ring rundt hver gruppe. Spør hva hvert tall i regnestykket betyr.'],
    ['units',3,'Meter og centimeter','↔','Bytt måleenhet uten å endre lengden.','Én meter er 100 centimeter. Antall centimeter blir 100 ganger antall meter.',['place'],'Et bånd på 2 meter er 200 centimeter langt.','Mål samme ting med meterstokk og centimeter. Lengden er den samme selv om tallet endres.'],
    ['divide',4,'Dele likt','÷','Fordel en mengde i like store grupper.','Deling spør hvor mye hver får, eller hvor mange grupper det er. Sjekk med gange.',['multiply'],'12 druer fordelt likt på 3 barn gir 4 druer til hver.','Legg frem ting og del dem ut én og én. Undersøk også hvor mange grupper på fire dere kan lage.'],
    ['perimeter',4,'Rundt en figur','▱','Finn omkretsen til et rektangel.','Omkrets er lengden hele veien rundt. I et rektangel er motstående sider like lange.',['add'],'Et bed som er 5 m langt og 2 m bredt trenger 5 + 2 + 5 + 2 = 14 m kant.','Følg kanten med fingeren. Skill mellom lengden rundt og flaten inni.'],
    ['fractions',5,'Brøk som del av en mengde','◒','Se hva en brøk av en mengde betyr.','Nevneren viser hvor mange like deler helheten deles i. Telleren viser hvor mange deler vi tar.',['divide'],'En firedel av 12 boller er 3 boller. Vi deler først i fire like grupper.','Be barnet vise en firedel med ting. Alle fire grupper må være like store.'],
    ['fractionAdd',5,'Legge sammen brøker','⅔','Legg sammen like store brøkdeler.','Når nevnerne er like, har delene samme størrelse. Legg sammen tellerne og behold nevneren.',['fractions'],'1/4 pizza + 2/4 pizza er 3/4 av den samme pizzastørrelsen.','Tegn like store helheter og del dem i like mange deler. Spør hvorfor nevneren ikke øker.'],
    ['decimals',6,'Regne med desimaltall','0,1','Legg sammen og trekk fra tideler.','Hold enere under enere og tideler under tideler. Ti tideler er én hel.',['place','add'],'1,2 liter + 0,5 liter er 1,7 liter.','Vis liter på et målebeger. Spør hvor mye én tidel av en liter er.'],
    ['area',6,'Areal av rektangler','▦','Finn hvor mange ruter flaten rommer.','Areal teller ruter inni figuren. Lengde ganger bredde gir antall kvadratenheter.',['multiply','perimeter'],'Et gulv på 4 m × 3 m har areal 12 m².','Tegn ruter og tell rader. Sammenlign areal med omkrets; de har forskjellige enheter.'],
    ['negative',7,'På begge sider av null','±','Utforsk temperatur og negative tall.','Tall under null er negative. Å øke temperaturen betyr å gå mot høyre på tallinja.',['line','subtract'],'Det er −3 grader. Temperaturen stiger 5 grader og blir 2 grader.','Tegn en tallinje som går gjennom null. La barnet vise både økning og nedgang.'],
    ['mean',7,'Gjennomsnitt og median','≋','Undersøk hva tallene forteller samlet.','Gjennomsnitt er summen delt på antallet. Median er det midterste tallet når tallene er sortert.',['divide','add'],'For 2, 4 og 9 er gjennomsnittet 5 og medianen 4.','Vis at ett høyt tall kan flytte gjennomsnittet mer enn medianen.'],
    ['equations',8,'Finn den ukjente','x','Finn tallet som gjør begge sider like.','En likning er en balanse. Gjør samme regneoperasjon på begge sider og sjekk svaret ved innsetting.',['divide','negative'],'I 3x + 2 = 14 trekker vi fra 2 og deler på 3. Da er x = 4.','Spør om tallet faktisk gir samme verdi på begge sider.'],
    ['powers',8,'Potenser og kvadratrøtter','²','Se forskjellen på gange og gjentatt gange.','a² betyr a × a. Kvadratroten av et positivt tall er det ikke-negative tallet som ganget med seg selv gir tallet.',['multiply'],'5² = 25 og √25 = 5. Et kvadrat med side 5 har 25 ruter.','Tegn et kvadrat av ruter. Spør hvorfor 5² ikke betyr 5 × 2.'],
    ['pythagoras',9,'Rettvinklede trekanter','△','Finn den lengste siden i en rettvinklet trekant.','Bare i en rettvinklet trekant gjelder a² + b² = c², der c er siden mot den rette vinkelen.',['powers','area'],'Kateter på 3 cm og 4 cm gir c² = 9 + 16 = 25, så c = 5 cm.','Finn den rette vinkelen først. Siden mot den er hypotenusen og alltid lengst.'],
    ['probability',9,'Sannsynlighet','⚄','Sammenlign gunstige og mulige utfall.','Når alle enkeltutfall er like sannsynlige, er sannsynlighet gunstige utfall delt på alle mulige utfall.',['fractions'],'En pose med 3 røde og 7 blå kuler gir 3/10 = 30 % sjanse for rød ved ett tilfeldig trekk.','Snakk om at 30 % ikke betyr nøyaktig tre røde i hver serie på ti trekk.'],
    ['linear',10,'Endring per enhet','↗','Utforsk stigningstall og lineære modeller.','I y = ax + b viser a hvor mye y endres når x øker med én. b er verdien når x er null.',['equations'],'En tur koster 40 kr i startpris og 15 kr per km. Modellen er y = 15x + 40.','Spør hva startprisen og kilometerprisen betyr. Regn ut verdier for to ulike lengder.'],
    ['growth',10,'Prosentvis vekst og nedgang','%','Bruk vekstfaktor til å følge endringer.','Ved økning på p prosent er faktoren 1 + p/100. Ved nedgang er den 1 − p/100.',['decimals','fractions'],'200 kr øker 10 % til 220 kr: 200 × 1,10. To slike økninger gir 242 kr.','Spør hvilket beløp prosenten regnes av. Det nye beløpet brukes ved neste endring.']
  ];
  const topics = definitions.map(([id,grade,title,icon,desc,hint,prerequisites,example,parent]) => ({id,grade,title,icon,desc,hint,prerequisites,example,parent}));
  const fmt = n => Number(n.toFixed(4)).toLocaleString('nb-NO',{maximumFractionDigits:4});
  function question(id,step=0,easy=false,rng=Math.random) {
    const rand=(a,b)=>a+Math.floor(rng()*(b-a+1)),variant=step%2;
    let a,b,c,answer,prompt,explain,data={},visual;
    switch(id) {
      case 'multiply':
        a=rand(2,easy?3:8);b=rand(2,easy?4:9);answer=a*b;data={a,b};
        prompt=variant?`Du har ${a} poser med ${b} epler i hver. Hvor mange epler er det til sammen?`:`Hva er ${a} × ${b}?`;
        explain=`${a} grupper med ${b} i hver gir ${Array(a).fill(b).join(' + ')} = ${answer}.`;
        visual={type:'groups',a,b};break;
      case 'units':
        a=rand(1,easy?3:9);answer=variant?a:a*100;data={a};
        prompt=variant?`Hvor mange meter er ${a*100} cm?`:`Hvor mange centimeter er ${a} m?`;
        explain=`1 m = 100 cm. ${a} m er ${a} × 100 = ${a*100} cm.`;break;
      case 'divide':
        a=rand(2,easy?3:8);b=rand(2,easy?4:9);answer=b;data={a,b};
        prompt=variant?`${a*b} klosser fordeles likt i ${a} bokser. Hvor mange klosser blir det i hver boks?`:`Hva er ${a*b} ÷ ${a}?`;
        explain=`${a*b} delt på ${a} gir ${b}. Sjekk: ${a} × ${b} = ${a*b}.`;visual={type:'groups',a,b};break;
      case 'perimeter':
        a=rand(2,easy?4:12);b=rand(2,easy?4:9);answer=2*(a+b);data={a,b};
        prompt=variant?`Et rektangulært bed er ${a} m langt og ${b} m bredt. Hvor mange meter er det rundt bedet?`:`Et rektangel har sider ${a} cm og ${b} cm. Hva er omkretsen i cm?`;
        explain=`Vi følger alle fire sider: ${a} + ${b} + ${a} + ${b} = ${answer}.`;visual={type:'rectangle',a,b};break;
      case 'fractions':
        a=rand(2,easy?3:6);b=rand(2,easy?3:5);c=variant?rand(1,a-1):1;answer=b*c;data={a,b,c};
        prompt=`Hva er ${c}/${a} av ${a*b}?`;
        explain=`Del ${a*b} i ${a} like grupper. Hver gruppe har ${b}. Ta ${c} ${c===1?'gruppe':'grupper'}: ${c} × ${b} = ${answer}.`;visual={type:'groups',a,b,selected:c};break;
      case 'fractionAdd':
        a=rand(3,easy?5:10);b=rand(1,a-2);c=rand(1,a-b-1);answer=b+c;data={a,b,c};
        prompt=variant?`Du spiser ${b}/${a} av en kake og så ${c}/${a} til. Hvor stor del har du spist? Oppgi telleren i ?/${a}.`:`${b}/${a} + ${c}/${a} = ?/${a}. Hvilket tall skal stå øverst?`;
        explain=`Delene er like store. ${b} + ${c} = ${answer} slike deler. Summen er ${answer}/${a}.`;visual={type:'fraction',a,b,c};break;
      case 'decimals':
        a=rand(10,easy?25:89);b=rand(1,easy?9:30);if(variant&&b>a)[a,b]=[b,a];answer=(variant?a-b:a+b)/10;data={a,b};
        prompt=variant?`Hva er ${fmt(a/10)} − ${fmt(b/10)}?`:`Du har ${fmt(a/10)} liter og fyller på ${fmt(b/10)} liter. Hvor mange liter har du nå?`;
        explain=`Regn i tideler: ${a} ${variant?'−':'+'} ${b} = ${variant?a-b:a+b} tideler, altså ${fmt(answer)}.`;break;
      case 'area':
        a=rand(2,easy?4:12);b=rand(2,easy?4:9);answer=a*b;data={a,b};
        prompt=variant?`Et gulv er ${a} m langt og ${b} m bredt. Hva er arealet i m²?`:`Hva er arealet i cm² av et rektangel med lengde ${a} cm og bredde ${b} cm?`;
        explain=`Det er ${a} rader med ${b} ruter. Arealet er ${a} × ${b} = ${answer} kvadratenheter.`;visual={type:'rectangle',a,b};break;
      case 'negative':
        a=rand(-9,-1);b=rand(1,easy?4:12);answer=variant?a-b:a+b;data={a,b};
        prompt=`Det er ${a} °C. Temperaturen ${variant?'synker':'stiger'} ${b} grader. Hva blir temperaturen i °C?`;
        explain=`Start på ${a}. Gå ${b} steg ${variant?'mot venstre':'mot høyre'}: ${a} ${variant?'−':'+'} ${b} = ${answer}.`;break;
      case 'mean': {
        a=rand(2,easy?4:10);b=rand(1,easy?2:5);const values=variant?[a,a+b,a+3*b]:[a,a+b,a+2*b];answer=a+b;data={values};
        prompt=variant?`Hva er medianen til tallene ${values.join(', ')}?`:`Hva er gjennomsnittet av ${values.join(', ')}?`;
        explain=variant?`Tallene står i stigende rekkefølge. Det midterste er ${answer}.`:`Legg sammen og del på 3: (${values.join(' + ')}) ÷ 3 = ${answer}.`;break;
      }
      case 'equations':
        a=rand(2,easy?3:7);b=rand(1,easy?4:12);c=rand(easy?1:-5,easy?5:9);answer=c;data={a,b,c};
        prompt=variant?`Hvilket tall x passer i ${a}x − ${b} = ${a*c-b}?`:`Løs likningen ${a}x + ${b} = ${a*c+b}. Hva er x?`;
        explain=`${variant?`Legg ${b} til`:`Trekk ${b} fra`} på begge sider. Da er ${a}x = ${a*c}. Del begge sider på ${a}: x = ${c}.`;break;
      case 'powers':
        a=rand(2,easy?5:12);answer=variant?a:a*a;data={a};
        prompt=variant?`Hva er √${a*a}?`:`Hva er ${a}²?`;
        explain=`${a}² betyr ${a} × ${a} = ${a*a}. Derfor er √${a*a} = ${a}.`;break;
      case 'pythagoras': {
        const triple=easy?[3,4,5]:[[3,4,5],[5,12,13],[6,8,10],[8,15,17]][rand(0,3)];[a,b,c]=triple;answer=variant?b:c;data={a,b,c};
        prompt=variant?`En rettvinklet trekant har hypotenus ${c} cm og én katet ${a} cm. Hvor lang er den andre kateten i cm?`:`En rettvinklet trekant har kateter ${a} cm og ${b} cm. Hvor lang er hypotenusen i cm?`;
        explain=variant?`Den ukjente siden i andre er ${c}² − ${a}² = ${b*b}. Kvadratroten er ${b} cm.`:`Hypotenusen i andre er ${a}² + ${b}² = ${c*c}. Kvadratroten er ${c} cm.`;break;
      }
      case 'probability':
        a=rand(1,easy?4:9);b=10-a;answer=variant?b*10:a*10;data={a,b};
        prompt=`En pose har ${a} røde og ${b} blå kuler. Du trekker én kule tilfeldig, og alle kuler har lik sjanse. Hva er sannsynligheten i prosent for ${variant?'blå':'rød'}?`;
        explain=`Det er 10 kuler. ${variant?b:a} av dem er ${variant?'blå':'røde'}. ${variant?b:a}/10 = ${answer} %.`;visual={type:'probability',a,b};break;
      case 'linear':
        a=rand(2,easy?4:9);b=rand(1,easy?4:15);c=rand(1,easy?3:8);answer=variant?a:a*c+b;data={a,b,c};
        prompt=variant?`En tur koster y = ${a}x + ${b} kroner når x er antall kilometer. Hva er stigningstallet (kroner per kilometer)?`:`En modell er y = ${a}x + ${b}. Hva er y når x = ${c}?`;
        explain=variant?`For hver kilometer øker prisen med ${a} kroner. Tallet foran x er stigningstallet.`:`Sett inn x = ${c}: ${a} × ${c} + ${b} = ${answer}.`;break;
      case 'growth':
        a=rand(2,easy?4:10)*100;b=[10,20,25,50][rand(0,easy?1:3)];c=variant?-1:1;answer=a*(100+c*b)/100;data={a,b,c};
        prompt=variant?`En vare koster ${a} kr og settes ned ${b} %. Hva blir den nye prisen i kroner?`:`Et beløp på ${a} kr øker ${b} %. Hva blir det nye beløpet i kroner?`;
        explain=`${b} % av ${a} er ${a*b/100}. ${variant?'Trekk fra':'Legg til'} dette: ${a} ${variant?'−':'+'} ${a*b/100} = ${fmt(answer)} kr. Vekstfaktoren er ${fmt((100+c*b)/100)}.`;break;
      default:throw Error('Ukjent tema: '+id);
    }
    answer=Number(answer.toFixed(4));
    if(!visual)visual={type:'explanation',text:explain};
    const increment=id==='decimals'?0.1:id==='probability'?10:1;
    const options=new Set([answer]);let offset=1;
    const valid=n=>(['negative','equations'].includes(id)||n>=0)&&(id!=='probability'||n<=100);
    while(options.size<4){for(const n of [answer-increment*offset,answer+increment*offset]){const rounded=Number(n.toFixed(4));if(valid(rounded)&&options.size<4)options.add(rounded);}offset++;}
    const shuffled=[...options];for(let i=shuffled.length-1;i>0;i--){const j=rand(0,i);[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    return {id,variant,answer,prompt,visual,explain,data,options:shuffled};
  }
  return {topics,question,fmt};
})();
if(typeof module!=='undefined')module.exports=AdvancedMath;
