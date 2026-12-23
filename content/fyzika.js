// Content for one subject. Add a topic = add an object to `topics`. Problem ids must be unique and never change (progress is stored by id).
// Constants used throughout: N_A = 6,022·10^23 mol⁻¹, R = 8,31 J·K⁻¹·mol⁻¹, k = 1,38·10⁻²³ J·K⁻¹, m_u = 1,66·10⁻²⁷ kg.
const p = String.raw;

export default {
  id: 'fyzika',
  name: 'Fyzika',
  icon: 'atom',
  topics: [
    {
      id: 'molekulova',
      name: 'Molekulová fyzika',
      year: 'sexta',
      featuredFormula: 'pV = nRT',
      sections: [
        {
          diagram: 'atom',
          title: 'Částicová stavba látek a látkové množství',
          body: p`
<p>Všechno kolem tebe – vzduch, voda, lavice – je složené z <mark>nepředstavitelně malých částic</mark> (atomů, molekul, iontů). Molekulová fyzika vysvětluje vlastnosti látek (tlak, teplotu, roztažnost…) právě pomocí chování těchto částic.</p>

<div class="box def">
<p><b>Tři základní poznatky kinetické teorie látek:</b></p>
<ol>
  <li>Látky se skládají z <mark>částic</mark> (atomů, molekul, iontů).</li>
  <li>Částice se <mark>neustále a neuspořádaně pohybují</mark> – důkazem je <b>difuze</b> (vůně se rozšíří po místnosti) a <b>Brownův pohyb</b> (pylové zrnko ve vodě se trhaně pohybuje).</li>
  <li>Částice na sebe <mark>působí silami</mark> – na velmi malé vzdálenosti se odpuzují, na trochu větší přitahují.</li>
</ol>
</div>

<div class="box analogy">
<p><b>Brownův pohyb</b> si představ jako velký nafukovací míč na koncertě nad davem. Míč nevidí jednotlivé lidi, ale protože do něj náhodně strkají ze všech stran, cuká sebou sem a tam. Pylové zrnko je ten míč, molekuly vody jsou dav.</p>
</div>

<h3>Jak vážit něco tak malého?</h3>
<p>Atomy jsou tak lehké, že vážit je v kilogramech je nepraktické. Proto si zvolíme malé „závaží“ – <mark>atomovou hmotnostní konstantu</mark> $m_u$ (1/12 hmotnosti atomu uhlíku ¹²C) – a hmotnost každé částice vyjádříme jako „kolikrát je těžší než $m_u$“. To číslo je <b>relativní atomová hmotnost</b> $A_r$ (resp. <b>relativní molekulová</b> $M_r$ – sečteš $A_r$ všech atomů v molekule). Najdeš ho v tabulkách a nemá jednotku.</p>

<div class="box formula" data-name="Hmotnost jedné molekuly">
$$m_0 = M_r \cdot m_u$$
<ul class="legend">
  <li>$m_0$ – hmotnost jedné molekuly [kg]</li>
  <li>$M_r$ – relativní molekulová hmotnost (např. $\mathrm{H_2O}$: $2\cdot1 + 16 = 18$)</li>
  <li>$m_u = 1{,}66\cdot10^{-27}\ \mathrm{kg}$</li>
</ul>
</div>

<h3>Mol – „balení“ částic</h3>
<p>Počítat částice po jedné nejde – v doušku vody jich jsou triliardy. Proto je počítáme po <mark>balících</mark>. Jeden takový balík je <b>mol</b> a obsahuje vždy stejný počet částic – <b>Avogadrovu konstantu</b> $N_A$.</p>

<div class="box analogy">
<p>Vajíčka kupuješ po <b>tuctech</b> (12 kusů), papír po <b>balících</b> (500 listů). Částice „kupuješ“ po <b>molech</b>: 1 mol = $6{,}022\cdot10^{23}$ kusů. Je jedno, jestli jde o atomy hliníku nebo molekuly vody – stejně jako tucet je vždy 12, ať jde o vejce nebo rohlíky.</p>
</div>

<div class="box formula" data-name="Látkové množství a molární hmotnost">
$$n = \frac{N}{N_A} \qquad\qquad M_m = \frac{m}{n}$$
<ul class="legend">
  <li>$n$ – látkové množství [mol] („kolik balíků“)</li>
  <li>$N$ – počet částic</li>
  <li>$N_A = 6{,}022\cdot10^{23}\ \mathrm{mol^{-1}}$ – Avogadrova konstanta („kolik kusů v balíku“)</li>
  <li>$M_m$ – molární hmotnost [kg/mol] („kolik váží jeden balík“)</li>
  <li>$m$ – hmotnost látky [kg]</li>
</ul>
</div>

<p>Šikovná věc: <mark>molární hmotnost v g/mol má stejné číslo jako $M_r$</mark>. Voda má $M_r = 18$, takže 1 mol vody váží 18 g.</p>

<div class="box warn">
<p><b>Pozor na gramy a kilogramy!</b> $M_m = 18\ \mathrm{g/mol} = 0{,}018\ \mathrm{kg/mol}$. Když dosazuješ do vzorce, kde je zbytek v SI (třeba rychlost molekul), musí být $M_m$ v <b>kg/mol</b>. Když jen počítáš $n = m/M_m$, stačí, aby $m$ a $M_m$ byly ve „stejných gramech“.</p>
</div>

<div class="box sum">
<p><b>Postup u většiny příkladů:</b></p>
<p class="flow">hmotnost $m$ &nbsp;→&nbsp; <span>÷ $M_m$</span> &nbsp;→&nbsp; látkové množství $n$ &nbsp;→&nbsp; <span>· $N_A$</span> &nbsp;→&nbsp; počet částic $N$</p>
</div>`,
          problems: [
            {
              id: 'mol-1',
              hint: p`Vyděl hmotnost vody molární hmotností. Počet molů pak vynásob Avogadrovou konstantou $N_A$.`,
              text: p`Kolik molekul je v 1 g vody? ($M_m = 18\ \mathrm{g/mol}$)`,
              unit: '',
              answer: 3.346e22,
              solution: p`$n = \dfrac{m}{M_m} = \dfrac{1}{18}\ \mathrm{mol} = 0{,}0556\ \mathrm{mol}$, $N = n N_A = 0{,}0556 \cdot 6{,}022\cdot10^{23} \approx 3{,}35\cdot10^{22}$.`,
            },
            {
              id: 'mol-2',
              hint: p`Jeden mol kyslíku váží 32 g. Nejdřív převeď hmotnost kyslíku na gramy.`,
              text: p`Jaké látkové množství kyslíku $\mathrm{O_2}$ je v 0,5 kg kyslíku? ($M_r(\mathrm{O_2}) = 32$)`,
              unit: 'mol',
              answer: 15.625,
              solution: p`$M_m = 32\ \mathrm{g/mol}$, $n = \dfrac{500\ \mathrm{g}}{32\ \mathrm{g/mol}} \approx 15{,}6\ \mathrm{mol}$.`,
            },
            {
              id: 'mol-3',
              hint: p`Relativní molekulová hmotnost říká, kolikrát je molekula těžší než $m_u = 1{,}66\cdot10^{-27}\ \mathrm{kg}$.`,
              text: p`Jaká je hmotnost jedné molekuly oxidu uhličitého $\mathrm{CO_2}$? ($M_r = 44$)`,
              unit: 'kg',
              answer: 7.304e-26,
              solution: p`$m_0 = M_r\, m_u = 44 \cdot 1{,}66\cdot10^{-27}\ \mathrm{kg} \approx 7{,}30\cdot10^{-26}\ \mathrm{kg}$.`,
            },
            {
              id: 'mol-4',
              hint: p`Začni vztahem $m = \rho V$. Jeden cm³ je $10^{-6}$ m³. Pak převeď hmotnost na gramy a vypočti počet molů.`,
              text: p`Kolik atomů je v 1 cm³ hliníku? ($\rho = 2\,700\ \mathrm{kg/m^3}$, $M_m = 27\ \mathrm{g/mol}$)`,
              unit: '',
              answer: 6.022e22,
              solution: p`$m = \rho V = 2{,}7\ \mathrm{g/cm^3} \cdot 1\ \mathrm{cm^3} = 2{,}7\ \mathrm{g}$, $n = \dfrac{2{,}7}{27} = 0{,}1\ \mathrm{mol}$, $N = 0{,}1 \cdot N_A \approx 6{,}02\cdot10^{22}$.`,
            },
          ],
        },
        {
          diagram: 'gas',
          title: 'Ideální plyn, teplota a rychlost molekul',
          body: p`
<p>Plyny jsou nejjednodušší skupenství: molekuly jsou daleko od sebe a skoro na sebe nepůsobí. Proto si fyzika vytvořila zjednodušený <mark>model ideálního plynu</mark>, se kterým se dá snadno počítat.</p>

<div class="box def">
<p><b>Ideální plyn</b> splňuje tři předpoklady:</p>
<ol>
  <li>Rozměry molekul jsou <mark>zanedbatelné</mark> vzhledem k jejich vzdálenostem.</li>
  <li>Molekuly na sebe <mark>nepůsobí silami</mark> (kromě okamžiku srážky).</li>
  <li>Srážky molekul mezi sebou i se stěnou jsou <mark>dokonale pružné</mark> (neztrácí se energie).</li>
</ol>
<p>Skutečné plyny se tak chovají při <b>nízkém tlaku a vysoké teplotě</b>.</p>
</div>

<div class="box analogy">
<p>Představ si pár kulečníkových koulí v obrovské tělocvičně. Koule jsou proti tělocvičně maličké, nijak se nepřitahují a když se srazí, vymění si energii, ale její celkové množství se nezmění. Takhle „vypadá“ ideální plyn.</p>
</div>

<h3>Co je vlastně teplota?</h3>
<p>Teplota ideálního plynu souvisí s <mark>průměrnou kinetickou energií posuvného pohybu molekul</mark>. Čím je plyn teplejší, tím rychleji molekuly lítají a tím větší mají kinetickou energii. Kdyby se pohyb (podle klasické fyziky) úplně zastavil, byla by to nejnižší možná teplota – <b>absolutní nula</b>. Odtud začíná <b>termodynamická teplota</b> v kelvinech.</p>

<div class="box formula" data-name="Termodynamická teplota">
$$T = t + 273{,}15$$
<ul class="legend">
  <li>$T$ – termodynamická teplota [K]</li>
  <li>$t$ – Celsiova teplota [°C]</li>
  <li>Změna o 1 K je totéž co změna o 1 °C, liší se jen „nula“.</li>
</ul>
</div>

<div class="box formula" data-name="Střední kinetická energie">
$$\bar E_k = \frac{3}{2}\,kT$$
<ul class="legend">
  <li>$\bar E_k$ – střední kinetická energie posuvného pohybu jedné molekuly [J]</li>
  <li>$k = 1{,}38\cdot10^{-23}\ \mathrm{J/K}$ – Boltzmannova konstanta</li>
</ul>
</div>

<p>Důležité: tato energie závisí <mark>jen na teplotě</mark>, ne na druhu plynu. Při stejné teplotě má molekula vodíku i kyslíku stejnou průměrnou energii.</p>

<div class="box analogy">
<p>Pingpongový a bowlingový míček se stejnou energií: pingpongový (lehký vodík) musí letět mnohem rychleji než bowlingový (těžký kyslík). Proto mají <b>lehké molekuly při stejné teplotě větší rychlost</b>.</p>
</div>

<h3>Rychlost molekul</h3>
<p>Molekuly nemají všechny stejnou rychlost. Používáme proto <b>střední kvadratickou rychlost</b> $v_k$ – rychlosti umocníme, zprůměrujeme a odmocníme. Odvodíš ji z $\frac{1}{2}m_0v_k^2 = \frac{3}{2}kT$:</p>

<div class="box formula" data-name="Střední kvadratická rychlost">
$$v_k = \sqrt{\frac{3kT}{m_0}} = \sqrt{\frac{3RT}{M_m}}$$
<ul class="legend">
  <li>$v_k$ – střední kvadratická rychlost [m/s]</li>
  <li>$R = k\,N_A = 8{,}31\ \mathrm{J\cdot K^{-1}\cdot mol^{-1}}$ – molární plynová konstanta</li>
  <li>$M_m$ – molární hmotnost v <b>kg/mol</b></li>
</ul>
</div>

<h3>Odkud se bere tlak?</h3>
<p>Molekuly neustále narážejí do stěn nádoby a každý náraz do stěny trochu „strčí“. Těch nárazů je obrovské množství, takže je cítíme jako stálou sílu na plochu – <mark>tlak</mark>.</p>

<div class="box analogy">
<p>Déšť na deštníku: čím víc kapek a čím rychleji padají, tím víc deštník tlačí dolů. Stejně tak tlak plynu roste, když je v nádobě víc molekul ($N/V$) nebo když jsou rychlejší ($v_k$).</p>
</div>

<div class="box formula" data-name="Tlak ideálního plynu">
$$p = \frac{1}{3}\,\frac{N}{V}\,m_0\,v_k^2$$
<ul class="legend">
  <li>$p$ – tlak [Pa], $N/V$ – počet molekul v 1 m³</li>
</ul>
</div>

<div class="box warn">
<p><b>Častá chyba:</b> do $v_k = \sqrt{3RT/M_m}$ dosadit teplotu ve °C nebo $M_m$ v g/mol. Vždy <b>kelviny</b> a <b>kg/mol</b> (dusík: $0{,}028\ \mathrm{kg/mol}$, ne 28).</p>
</div>

<div class="box sum">
<p><b>Shrnutí:</b> střední energie posuvného pohybu molekul je přímo úměrná teplotě ($\bar E_k = \frac32 kT$). Při stejné teplotě mají tuto energii všechny plyny stejnou, ale lehčí molekuly jsou rychlejší. Tlak = nárazy molekul na stěny.</p>
</div>`,
          problems: [
            {
              id: 'mol-5',
              hint: p`Nula stupňů Celsia odpovídá 273,15 K. Posuň se od ní o 73 K dolů.`,
              text: p`Převeď teplotu $-73\ \mathrm{°C}$ na termodynamickou teplotu.`,
              unit: 'K',
              answer: 200.15,
              tolerance: 0.001,
              solution: p`$T = t + 273{,}15 = -73 + 273{,}15 = 200{,}15\ \mathrm{K}$.`,
            },
            {
              id: 'mol-6',
              hint: p`Převeď molární hmotnost na kg/mol a použij $v_k = \sqrt{3RT/M_m}$.`,
              text: p`Urči střední kvadratickou rychlost molekul dusíku $\mathrm{N_2}$ při teplotě 300 K. ($M_m = 28\ \mathrm{g/mol}$)`,
              unit: 'm/s',
              answer: 516.8,
              solution: p`$v_k = \sqrt{\dfrac{3RT}{M_m}} = \sqrt{\dfrac{3 \cdot 8{,}31 \cdot 300}{0{,}028}}\ \mathrm{m/s} \approx 517\ \mathrm{m/s}$.`,
            },
            {
              id: 'mol-7',
              hint: p`Převeď teplotu na kelviny. Střední kinetickou energii získáš vynásobením teploty Boltzmannovou konstantou a faktorem 1,5.`,
              text: p`Jaká je střední kinetická energie posuvného pohybu molekuly ideálního plynu při teplotě 0 °C?`,
              unit: 'J',
              answer: 5.654e-21,
              solution: p`$T = 273{,}15\ \mathrm{K}$, $\bar E_k = \dfrac{3}{2}kT = 1{,}5 \cdot 1{,}38\cdot10^{-23} \cdot 273{,}15\ \mathrm{J} \approx 5{,}65\cdot10^{-21}\ \mathrm{J}$.`,
            },
            {
              id: 'mol-8',
              hint: p`Umocni vztah pro $v_k$ na druhou a vyjádři teplotu. Molární hmotnost dosaď v kg/mol.`,
              text: p`Při jaké teplotě je střední kvadratická rychlost molekul vodíku $\mathrm{H_2}$ rovna 2 000 m/s? ($M_m = 2\ \mathrm{g/mol}$)`,
              unit: 'K',
              answer: 320.9,
              solution: p`Z $v_k^2 = \dfrac{3RT}{M_m}$: $T = \dfrac{v_k^2 M_m}{3R} = \dfrac{2000^2 \cdot 0{,}002}{3 \cdot 8{,}31}\ \mathrm{K} \approx 321\ \mathrm{K}$.`,
            },
          ],
        },
        {
          diagram: 'graph',
          title: 'Stavová rovnice ideálního plynu',
          body: p`
<p>Stav plynu popisují čtyři <mark>stavové veličiny</mark>: tlak $p$, objem $V$, teplota $T$ a množství plynu ($n$ nebo $N$). Nejsou na sobě nezávislé – svazuje je jedna rovnice. <mark>Když znáš tři, dopočítáš čtvrtou.</mark></p>

<div class="box formula" data-name="Stavová rovnice ideálního plynu">
$$pV = nRT$$
<ul class="legend">
  <li>$p$ – tlak [Pa]</li>
  <li>$V$ – objem [m³]</li>
  <li>$n$ – látkové množství [mol]</li>
  <li>$R = 8{,}31\ \mathrm{J\cdot K^{-1}\cdot mol^{-1}}$</li>
  <li>$T$ – teplota [K]</li>
</ul>
</div>

<p>Stejná rovnice v dalších tvarech – vyber ten, který sedí k zadání:</p>

<div class="box formula" data-name="Další tvary stavové rovnice">
$$pV = NkT$$ $$pV = \frac{m}{M_m}\,RT$$
<ul class="legend">
  <li>Znáš <b>počet molekul</b> $N$ → první tvar (s $k$).</li>
  <li>Znáš <b>hmotnost</b> $m$ → druhý tvar (protože $n = m/M_m$).</li>
</ul>
</div>

<h3>Jak tomu rozumět</h3>
<p>V každém příkladu měníme jen jednu z veličin a sledujeme, jak se změní tlak. Ostatní veličiny zůstávají stejné.</p>
<ul>
  <li>Dvakrát <b>víc plynu</b> ve stejné nádobě → dvakrát víc nárazů na stěnu → <mark>dvojnásobný tlak</mark>.</li>
  <li>Dvakrát <b>vyšší teplota</b> (v K!) → molekuly narážejí rychleji a silněji → <mark>dvojnásobný tlak</mark>.</li>
  <li>Dvakrát <b>větší objem</b> → molekuly se „rozředí“, na stěnu narážejí méně často → <mark>poloviční tlak</mark>.</li>
</ul>

<div class="box analogy">
<p>Nafukovací balonek: když do něj přifoukneš (víc $n$), zvětší se. Když ho dáš na topení (vyšší $T$), taky se zvětší. Když ho zmáčkneš (menší $V$), cítíš, že tlačí víc (větší $p$).</p>
</div>

<h3>Plyn stálé hmotnosti</h3>
<p>Když z nádoby nic neuniká a nic nepřibývá, je $n$ stálé, a tedy i $\frac{pV}{T} = nR$ je stálé. Porovnáme stav na začátku (1) a na konci (2):</p>

<div class="box formula" data-name="Plyn stálé hmotnosti">
$$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$$
<ul class="legend">
  <li>Index 1 = počáteční stav, 2 = konečný stav.</li>
  <li>$p$ a $V$ můžeš nechat v libovolných jednotkách (kPa, litry), jen stejných na obou stranách.</li>
  <li>$T$ <b>vždy v kelvinech</b>.</li>
</ul>
</div>

<div class="box warn">
<p><b>Proč musí být teplota v kelvinech?</b> Protože 0 °C neznamená „žádný pohyb“. Ohřátí z 10 °C na 20 °C není zdvojnásobení teploty – v kelvinech je to z 283 K na 293 K, tedy jen o 3,5 %.</p>
<p><b>Převody:</b> 1 l = 1 dm³ = $10^{-3}$ m³ · 1 kPa = $10^3$ Pa · 1 MPa = $10^6$ Pa.</p>
</div>

<div class="box def">
<p><b>Normální podmínky:</b> $p_n = 101\,325\ \mathrm{Pa}$, $T_n = 273{,}15\ \mathrm{K}$ (0 °C). Za těchto podmínek zaujímá <mark>1 mol ideálního plynu asi 22,4 l</mark> – zhruba dva kbelíky.</p>
</div>

<div class="box sum">
<p><b>Postup řešení:</b></p>
<ol>
  <li>Vypiš si zadané veličiny a co hledáš.</li>
  <li>Převeď na SI (hlavně °C → K, l → m³).</li>
  <li>Mění se stav plynu stálé hmotnosti? → $\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$. Jinak → $pV = nRT$.</li>
  <li>Vyjádři neznámou, dosaď, zkontroluj jednotku výsledku.</li>
</ol>
</div>`,
          problems: [
            {
              id: 'mol-9',
              hint: p`Jde o normální podmínky. Jaký objem v litrech zaujme jeden mol?`,
              text: p`Jaký objem zaujímají 2 mol ideálního plynu při teplotě 0 °C a tlaku 101 325 Pa?`,
              unit: 'l',
              answer: 44.8,
              solution: p`$V = \dfrac{nRT}{p} = \dfrac{2 \cdot 8{,}31 \cdot 273{,}15}{101\,325}\ \mathrm{m^3} \approx 0{,}0448\ \mathrm{m^3} = 44{,}8\ \mathrm{l}$.`,
            },
            {
              id: 'mol-10',
              hint: p`Z hmotnosti kyslíku vypočti látkové množství. Do stavové rovnice dosaď objem v m³ a teplotu v K. Výsledný tlak převeď na kPa.`,
              text: p`V nádobě o objemu 10 l je 64 g kyslíku $\mathrm{O_2}$ o teplotě 27 °C. Jaký je jeho tlak? ($M_m = 32\ \mathrm{g/mol}$)`,
              unit: 'kPa',
              answer: 498.8,
              solution: p`$n = \dfrac{64}{32} = 2\ \mathrm{mol}$, $T = 300{,}15\ \mathrm{K}$, $V = 0{,}01\ \mathrm{m^3}$. $p = \dfrac{nRT}{V} = \dfrac{2 \cdot 8{,}31 \cdot 300{,}15}{0{,}01}\ \mathrm{Pa} \approx 4{,}99\cdot10^5\ \mathrm{Pa} \approx 499\ \mathrm{kPa}$.`,
            },
            {
              id: 'mol-11',
              hint: p`Použij tvar $pV = NkT$ a vyjádři $N$. Nezapomeň na pascaly a kelviny.`,
              text: p`Kolik molekul plynu je v 1 m³ při teplotě 20 °C a tlaku 100 kPa?`,
              unit: '',
              answer: 2.472e25,
              solution: p`$N = \dfrac{pV}{kT} = \dfrac{10^5 \cdot 1}{1{,}38\cdot10^{-23} \cdot 293{,}15} \approx 2{,}47\cdot10^{25}$.`,
            },
            {
              id: 'mol-12',
              hint: p`Při stejném objemu se tlak mění ve stejném poměru jako teplota v kelvinech.`,
              text: p`Pneumatika má při 7 °C absolutní tlak 200 kPa. Po jízdě se vzduch v ní ohřál na 37 °C. Jaký je nyní tlak, jestliže se objem pneumatiky nezměnil?`,
              unit: 'kPa',
              answer: 221.4,
              solution: p`$V$ = konst.: $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$, $p_2 = p_1 \dfrac{T_2}{T_1} = 200 \cdot \dfrac{310{,}15}{280{,}15}\ \mathrm{kPa} \approx 221\ \mathrm{kPa}$.`,
            },
          ],
        },
        {
          diagram: 'piston',
          title: 'Děje v ideálním plynu',
          body: p`
<p>Často se s plynem něco děje (ohříváme ho, stlačujeme), ale <mark>jedna veličina zůstává stálá</mark>. Rovnice $\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$ se pak zjednoduší – stálou veličinu prostě „škrtneš“.</p>

<div class="box tip">
<p><b>Jak si zapamatovat názvy</b> (z řečtiny, <i>izo</i> = stejný): <b>izo-termický</b> = stejná teplota (termo = teplo), <b>izo-barický</b> = stejný tlak (baros = tíha), <b>izo-chorický</b> = stejný objem (chóros = prostor).</p>
</div>

<div data-gas-graph></div>

<h3>Izotermický děj – $T$ = konst.</h3>
<div class="box formula" data-name="Izotermický děj">
$$p_1V_1 = p_2V_2$$
<ul class="legend">
  <li><b>Boylův–Mariottův zákon</b>: tlak a objem jsou <mark>nepřímo úměrné</mark>.</li>
  <li>Graf v $p$–$V$ diagramu: <b>izoterma</b> (hyperbola).</li>
</ul>
</div>
<div class="box analogy">
<p>Ucpeš prstem injekční stříkačku a pomalu zatlačíš píst. Když zmenšíš objem na polovinu, tlak vzduchu uvnitř se zdvojnásobí – cítíš, jak píst tlačí zpátky. (Pomalu = teplota stihne zůstat stejná.)</p>
</div>

<h3>Izobarický děj – $p$ = konst.</h3>
<div class="box formula" data-name="Izobarický děj">
$$\frac{V_1}{T_1} = \frac{V_2}{T_2}$$
<ul class="legend">
  <li><b>Gay-Lussacův zákon</b>: objem je <mark>přímo úměrný</mark> teplotě.</li>
  <li>Graf v $V$–$T$ diagramu: přímka procházející počátkem (izobara).</li>
</ul>
</div>
<div class="box analogy">
<p>Nafouknutý balonek dáš do mrazáku – scvrkne se. Venku na slunci se zase zvětší. Tlak v něm zůstává zhruba stejný (jako okolní vzduch), mění se objem.</p>
</div>

<h3>Izochorický děj – $V$ = konst.</h3>
<div class="box formula" data-name="Izochorický děj">
$$\frac{p_1}{T_1} = \frac{p_2}{T_2}$$
<ul class="legend">
  <li><b>Charlesův zákon</b>: tlak je <mark>přímo úměrný</mark> teplotě.</li>
  <li>Graf v $p$–$T$ diagramu: přímka procházející počátkem (izochora).</li>
</ul>
</div>
<div class="box analogy">
<p>Sprej nebo pneumatika na slunci: plechovka se roztáhnout nemůže, takže při ohřátí roste tlak. Proto se spreje nesmí házet do ohně – tlak by plechovku roztrhl.</p>
</div>

<h3>Adiabatický děj – žádná výměna tepla</h3>
<div class="box formula" data-name="Adiabatický děj">
$$pV^{\kappa} = \text{konst.}$$
<ul class="legend">
  <li><b>Poissonův zákon</b>, $\kappa = c_p/c_V > 1$ (Poissonova konstanta, pro vzduch asi 1,4).</li>
  <li>Nastává, když je děj <b>velmi rychlý</b> nebo je nádoba tepelně izolovaná.</li>
  <li>Stlačení → plyn se <mark>ohřeje</mark>; rozepnutí → plyn se <mark>ochladí</mark>.</li>
</ul>
</div>
<div class="box analogy">
<p>Rychle pumpuješ kolo hustilkou – hustilka se zahřeje. Naopak deodorant ze spreje je studený, protože se plyn při vypuštění rychle rozepne a ochladí.</p>
</div>

<div class="box sum">
<p><b>Přehled dějů</b></p>
<table>
  <tr><th>Děj</th><th>Stálé</th><th>Zákon</th></tr>
  <tr><td>izotermický</td><td>$T$</td><td>$p_1V_1 = p_2V_2$</td></tr>
  <tr><td>izobarický</td><td>$p$</td><td>$V_1/T_1 = V_2/T_2$</td></tr>
  <tr><td>izochorický</td><td>$V$</td><td>$p_1/T_1 = p_2/T_2$</td></tr>
  <tr><td>adiabatický</td><td>teplo $Q = 0$</td><td>$pV^\kappa$ = konst.</td></tr>
  <tr><td>obecný</td><td>hmotnost $m$</td><td>$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$</td></tr>
</table>
</div>

<div class="box warn">
<p><b>Nejčastější chyba:</b> dosazovat teplotu ve °C. Ve všech těchto zákonech je teplota v <b>kelvinech</b>. Výsledek pak případně převeď zpátky na °C.</p>
</div>`,
          problems: [
            {
              id: 'mol-13',
              hint: p`Při stálé teplotě je součin tlaku a objemu stálý. Kolikrát se zmenšil objem?`,
              text: p`Plyn o objemu 6 l a tlaku 100 kPa byl izotermicky stlačen na objem 2 l. Jaký je jeho tlak?`,
              unit: 'kPa',
              answer: 300,
              solution: p`$p_1V_1 = p_2V_2$, $p_2 = p_1\dfrac{V_1}{V_2} = 100 \cdot \dfrac{6}{2}\ \mathrm{kPa} = 300\ \mathrm{kPa}$.`,
            },
            {
              id: 'mol-14',
              hint: p`Za stálého tlaku je objem přímo úměrný teplotě v kelvinech.`,
              text: p`Plyn o objemu 3 l a teplotě 27 °C byl za stálého tlaku zahřát na 127 °C. Jaký je jeho objem?`,
              unit: 'l',
              answer: 4.0,
              solution: p`$\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$, $V_2 = V_1\dfrac{T_2}{T_1} = 3 \cdot \dfrac{400{,}15}{300{,}15}\ \mathrm{l} \approx 4{,}0\ \mathrm{l}$.`,
            },
            {
              id: 'mol-15',
              hint: p`Objem láhve je stálý. Teplotu v kelvinech vynásob poměrem tlaků a výsledek převeď zpět na °C.`,
              text: p`Ocelová láhev obsahuje plyn o tlaku 15 MPa při teplotě 20 °C. Při jaké teplotě by tlak dosáhl 16,5 MPa?`,
              unit: '°C',
              answer: 49.3,
              solution: p`$V$ = konst.: $T_2 = T_1\dfrac{p_2}{p_1} = 293{,}15 \cdot \dfrac{16{,}5}{15}\ \mathrm{K} \approx 322{,}5\ \mathrm{K}$, tj. $t_2 \approx 49{,}3\ \mathrm{°C}$.`,
            },
            {
              id: 'mol-16',
              hint: p`Mění se objem i teplota. Porovnej hodnoty $pV/T$ před stlačením a po něm.`,
              text: p`Plyn má objem 10 l, tlak 100 kPa a teplotu 27 °C. Po stlačení na 5 l se ohřál na 77 °C. Jaký je jeho tlak?`,
              unit: 'kPa',
              answer: 233.3,
              solution: p`$\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$, $p_2 = p_1\dfrac{V_1T_2}{V_2T_1} = 100 \cdot \dfrac{10 \cdot 350{,}15}{5 \cdot 300{,}15}\ \mathrm{kPa} \approx 233\ \mathrm{kPa}$.`,
            },
          ],
        },
      ],
    },
    {
      id: 'kapaliny',
      name: 'Struktura a vlastnosti kapalin',
      year: 'sexta',
      featuredFormula: 'h = \\frac{2\\sigma}{R\\rho g}',
      sections: [
        {
          diagram: 'surface',
          title: 'Povrchová vrstva a povrchové napětí',
          body: p`
<p>Proč je kapka kulatá? Proč vodoměrka běhá po hladině a proč plave ocelová jehla, když ji opatrně položíš na vodu? Všechno má na svědomí <mark>povrchová vrstva kapaliny</mark>, která se chová jako napnutá pružná blána.</p>

<div class="box def">
<p><b>Povrchová vrstva</b> je tenká vrstva molekul u povrchu kapaliny. Její tloušťka je asi jako <b>poloměr sféry molekulového působení</b> (zhruba $10^{-9}\ \mathrm{m}$), tedy vzdálenost, do které na sebe molekuly ještě znatelně působí.</p>
<ul>
  <li>Molekula <b>uvnitř</b> kapaliny je přitahována sousedy ze všech stran stejně. Výslednice sil je <mark>nulová</mark>.</li>
  <li>Molekula <b>v povrchové vrstvě</b> má sousedy jen pod sebou a vedle sebe. Výslednice sil míří <mark>dovnitř kapaliny</mark>.</li>
</ul>
</div>

<div class="box analogy">
<p>Představ si hlouček kamarádů, kteří se drží za ruce. Kdo stojí uprostřed, je tahán na všechny strany stejně a nehne se. Kdo stojí na kraji, toho ostatní táhnou <b>dovnitř</b>. Hlouček se proto sám stáhne do co nejmenšího, „kulatého“ tvaru. Kapka to dělá stejně: koule má při daném objemu nejmenší povrch.</p>
</div>

<p>Abychom molekulu dostali z nitra kapaliny do povrchové vrstvy, musíme vykonat práci proti těm silám mířícím dovnitř. Molekuly v povrchové vrstvě proto mají navíc <b>povrchovou energii</b>. Každá soustava se snaží mít co nejmenší energii, a tak se <mark>kapalina snaží mít co nejmenší povrch</mark>.</p>

<h3>Povrchová síla a povrchové napětí</h3>
<p>Povrchová vrstva táhne za všechno, co ji ohraničuje (drátek, okraj nádoby). Tato <b>povrchová síla</b> leží v rovině povrchu (je k němu tečná) a je kolmá k okraji. Čím delší okraj, tím větší síla. Proto zavádíme veličinu nezávislou na délce okraje: <b>povrchové napětí</b> $\sigma$.</p>

<div class="box formula" data-name="Povrchové napětí">
$$\sigma = \frac{F}{l}$$
<ul class="legend">
  <li>$\sigma$ – povrchové napětí [N/m]</li>
  <li>$F$ – povrchová síla [N]</li>
  <li>$l$ – délka okraje povrchové blány [m]</li>
  <li>voda (20 °C): $\sigma \approx 0{,}073\ \mathrm{N/m}$; líh: $0{,}022\ \mathrm{N/m}$; rtuť: $0{,}47\ \mathrm{N/m}$</li>
</ul>
</div>

<div class="box formula" data-name="Povrchová energie">
$$\Delta E = \sigma\,\Delta S$$
<ul class="legend">
  <li>$\Delta E$ – přírůstek povrchové energie = práce potřebná ke zvětšení povrchu [J]</li>
  <li>$\Delta S$ – o kolik se zvětšil povrch [m²]</li>
  <li>Odtud druhá jednotka: $\mathrm{N/m} = \mathrm{J/m^2}$.</li>
</ul>
</div>

<div class="box warn">
<p><b>Blána má dva povrchy!</b> Mýdlová blána v rámečku je tenká vrstva kapaliny s povrchem <b>z obou stran</b>. Na drátek délky $l$ proto působí síla $F = 2\sigma l$ a při zvětšení blány o plochu $S$ vzroste povrch o $2S$.</p>
<p>Podobně <b>kroužek</b> vytahovaný z kapaliny: blána ho drží po vnějším i vnitřním obvodu, takže $l = 2\cdot\pi d$.</p>
</div>

<div class="box tip">
<p>Povrchové napětí <b>klesá s rostoucí teplotou</b> a výrazně ho snižují <b>saponáty</b> (povrchově aktivní látky). Proto teplá voda se saponátem lépe pronikne do vláken látky a umyje nádobí. Když kápneš saponát vedle plovoucí jehly, jehla se potopí.</p>
</div>

<div class="box sum">
<p class="flow">molekuly na povrchu tahány dovnitř &nbsp;→&nbsp; povrchová energie &nbsp;→&nbsp; kapalina „chce“ co nejmenší povrch &nbsp;→&nbsp; povrchová síla $F = \sigma l$</p>
</div>`,
          problems: [
            {
              id: 'kap-1',
              hint: p`Blána v rámečku má dva povrchy, takže působí na drátek dvakrát: $F = 2\sigma l$. Délku převeď na metry.`,
              text: p`Pohyblivý drátek délky 4 cm ohraničuje mýdlovou blánu v rámečku. Jak velkou silou blána drátek táhne? ($\sigma = 0{,}040\ \mathrm{N/m}$)`,
              unit: 'mN',
              answer: 3.2,
              solution: p`Blána má dva povrchy: $F = 2\sigma l = 2 \cdot 0{,}040 \cdot 0{,}04\ \mathrm{N} = 3{,}2\cdot10^{-3}\ \mathrm{N} = 3{,}2\ \mathrm{mN}$.`,
            },
            {
              id: 'kap-2',
              hint: p`Voda drží kroužek po vnějším i vnitřním obvodu. Délka okraje je tedy dvakrát obvod $\pi d$.`,
              text: p`Tenký drátěný kroužek o průměru 4 cm leží na hladině vody. Jak velkou silou (navíc k tíze kroužku) ho musíme táhnout, abychom ho od hladiny odtrhli? ($\sigma = 0{,}073\ \mathrm{N/m}$)`,
              unit: 'mN',
              answer: 18.35,
              solution: p`$l = 2\pi d = 2\pi \cdot 0{,}04\ \mathrm{m} \approx 0{,}251\ \mathrm{m}$, $F = \sigma l = 0{,}073 \cdot 0{,}251\ \mathrm{N} \approx 1{,}83\cdot10^{-2}\ \mathrm{N} \approx 18{,}3\ \mathrm{mN}$.`,
            },
            {
              id: 'kap-3',
              hint: p`Práce se rovná přírůstku povrchové energie $\sigma\,\Delta S$. Blána má dva povrchy, takže $\Delta S$ je dvojnásobek plochy rámečku.`,
              text: p`Jakou práci musíme vykonat, abychom na rámečku o rozměrech 10 cm × 6 cm vytvořili mýdlovou blánu? ($\sigma = 0{,}040\ \mathrm{N/m}$)`,
              unit: 'mJ',
              answer: 0.48,
              solution: p`$S = 0{,}10 \cdot 0{,}06\ \mathrm{m^2} = 6\cdot10^{-3}\ \mathrm{m^2}$, dva povrchy: $\Delta S = 1{,}2\cdot10^{-2}\ \mathrm{m^2}$. $W = \sigma\,\Delta S = 0{,}040 \cdot 1{,}2\cdot10^{-2}\ \mathrm{J} = 4{,}8\cdot10^{-4}\ \mathrm{J} = 0{,}48\ \mathrm{mJ}$.`,
            },
            {
              id: 'kap-4',
              hint: p`Kapka se utrhne, když její tíha $mg$ právě překoná povrchovou sílu po obvodu ústí kapiláry: $mg = \sigma \pi d$.`,
              text: p`Z kapiláry o vnitřním průměru 1 mm pomalu odkapává voda. Jaká je hmotnost jedné kapky v okamžiku odtržení? ($\sigma = 0{,}073\ \mathrm{N/m}$, $g = 9{,}81\ \mathrm{m/s^2}$)`,
              unit: 'mg',
              answer: 23.38,
              solution: p`$mg = \sigma \pi d \Rightarrow m = \dfrac{\sigma \pi d}{g} = \dfrac{0{,}073 \cdot \pi \cdot 10^{-3}}{9{,}81}\ \mathrm{kg} \approx 2{,}34\cdot10^{-5}\ \mathrm{kg} = 23{,}4\ \mathrm{mg}$.`,
            },
          ],
        },
        {
          diagram: 'drop',
          title: 'Zakřivený povrch a kapilární tlak',
          body: p`
<p>Na rovné hladině táhne povrchová vrstva jen do stran. Když je ale povrch <mark>zakřivený</mark> (kapka, bublina, hladina v úzké trubičce), výslednice povrchových sil míří ke středu křivosti. Povrch tak na kapalinu pod sebou tlačí jako napnutá blána. Tomu tlaku říkáme <b>kapilární tlak</b>.</p>

<div class="box analogy">
<p>Nafouknutý balonek: napnutá guma tlačí na vzduch uvnitř, proto je v balonku větší tlak než venku. Povrch kapky je taková „guma“ z molekul a stlačuje kapalinu uvnitř.</p>
</div>

<div class="box formula" data-name="Kapilární tlak">
$$p_k = \frac{2\sigma}{R}$$
<ul class="legend">
  <li>$p_k$ – kapilární tlak [Pa]</li>
  <li>$\sigma$ – povrchové napětí [N/m]</li>
  <li>$R$ – poloměr kulového povrchu [m]</li>
  <li>Čím <mark>menší kapka, tím větší tlak</mark>.</li>
</ul>
</div>

<ul>
  <li><b>Vypuklý</b> povrch (kapka): kapilární tlak míří <b>dovnitř</b> kapaliny, tlak v kapalině je větší.</li>
  <li><b>Dutý</b> povrch (bublinka vzduchu ve vodě, hladina vody ve skleněné trubičce): kapilární tlak míří <b>ven</b> z kapaliny.</li>
</ul>

<div class="box warn">
<p><b>Bublinka ve vodě × mýdlová bublina.</b> Bublinka vzduchu <b>ve vodě</b> má jen jeden povrch: $p_k = 2\sigma/R$. <b>Mýdlová bublina</b> ve vzduchu je blána se dvěma povrchy (vnějším i vnitřním): $p_k = 4\sigma/R$.</p>
</div>

<h3>Smáčení: přilne kapalina ke stěně?</h3>
<p>U stěny nádoby soupeří dvě síly: <b>soudržnost</b> (přitahování molekul kapaliny navzájem) a <b>přilnavost</b> (přitahování molekul kapaliny a stěny). Výsledek popisuje <b>stykový úhel</b> $\vartheta$ mezi stěnou a povrchem kapaliny.</p>

<div class="box def">
<ul>
  <li><b>Kapalina smáčí stěnu</b> ($\vartheta < 90°$): přilnavost převáží, kapalina se u stěny zvedá a v trubičce má <mark>dutý</mark> povrch (meniskus). Příklad: voda a čisté sklo.</li>
  <li><b>Kapalina nesmáčí stěnu</b> ($\vartheta > 90°$): převáží soudržnost, kapalina se u stěny snižuje a má <mark>vypuklý</mark> povrch. Příklad: rtuť a sklo, voda a mastný povrch.</li>
</ul>
</div>

<div class="box tip">
<p>Proto se voda na naolejované pánvi nebo na listu lotosu sbalí do kuliček a na čistém skle se rozteče.</p>
</div>`,
          problems: [
            {
              id: 'kap-5',
              hint: p`Kapka má jeden kulový povrch, použij $p_k = 2\sigma/R$. Poloměr převeď na metry.`,
              text: p`Jaký je kapilární tlak v kapce vody o poloměru 0,1 mm? ($\sigma = 0{,}073\ \mathrm{N/m}$)`,
              unit: 'Pa',
              answer: 1460,
              solution: p`$p_k = \dfrac{2\sigma}{R} = \dfrac{2 \cdot 0{,}073}{1\cdot10^{-4}}\ \mathrm{Pa} = 1\,460\ \mathrm{Pa}$.`,
            },
            {
              id: 'kap-6',
              hint: p`Mýdlová bublina je blána se dvěma povrchy, proto je tlak dvojnásobný: $p_k = 4\sigma/R$.`,
              text: p`O kolik je tlak uvnitř mýdlové bubliny o poloměru 2 cm větší než tlak okolního vzduchu? ($\sigma = 0{,}040\ \mathrm{N/m}$)`,
              unit: 'Pa',
              answer: 8,
              solution: p`Dva povrchy: $p_k = \dfrac{4\sigma}{R} = \dfrac{4 \cdot 0{,}040}{0{,}02}\ \mathrm{Pa} = 8\ \mathrm{Pa}$.`,
            },
            {
              id: 'kap-7',
              hint: p`Bublinka vzduchu ve vodě má jen jeden povrch. Poloměr je polovina průměru.`,
              text: p`Ve vodě je bublinka vzduchu o průměru 0,02 mm. O kolik je tlak vzduchu v bublince větší než tlak okolní vody? ($\sigma = 0{,}073\ \mathrm{N/m}$)`,
              unit: 'kPa',
              answer: 14.6,
              solution: p`$R = 0{,}01\ \mathrm{mm} = 10^{-5}\ \mathrm{m}$, $p_k = \dfrac{2\sigma}{R} = \dfrac{2 \cdot 0{,}073}{10^{-5}}\ \mathrm{Pa} = 14\,600\ \mathrm{Pa} = 14{,}6\ \mathrm{kPa}$.`,
            },
          ],
        },
        {
          diagram: 'capillary',
          title: 'Kapilarita',
          body: p`
<p>Ponoříš-li do vody tenkou skleněnou trubičku (<b>kapiláru</b>, z lat. <i>capillus</i> = vlas), voda v ní vystoupí výš než okolní hladina. Rtuť naopak klesne níž. Jevu říkáme <b>kapilarita</b>.</p>

<div class="box def">
<ul>
  <li><b>Kapilární elevace</b> – kapalina, která stěny <b>smáčí</b>, v kapiláře <mark>vystoupí</mark> (voda ve skle).</li>
  <li><b>Kapilární deprese</b> – kapalina, která stěny <b>nesmáčí</b>, v kapiláře <mark>klesne</mark> (rtuť ve skle).</li>
</ul>
</div>

<p>Proč? Hladina v kapiláře je zakřivená a pod ní působí kapilární tlak. Kapalina vystoupí (nebo klesne) právě tak vysoko, aby <mark>hydrostatický tlak sloupce $h\rho g$ vyrovnal kapilární tlak $2\sigma/R$</mark>.</p>

<div class="box formula" data-name="Výška kapilární elevace">
$$h = \frac{2\sigma}{R\rho g}$$
<ul class="legend">
  <li>$h$ – výška vystoupení (poklesu) hladiny [m]</li>
  <li>$R$ – <b>vnitřní poloměr</b> kapiláry [m]</li>
  <li>$\rho$ – hustota kapaliny [kg/m³]</li>
  <li>$g = 9{,}81\ \mathrm{m/s^2}$</li>
  <li>Platí pro dokonalé smáčení (nebo nesmáčení), kdy je hladina polokulová.</li>
</ul>
</div>

<div class="box analogy">
<p>Je to přetahovaná: povrch kapaliny se „drápe“ po stěně nahoru a táhne sloupec za sebou, tíha sloupce ho stahuje dolů. Čím je trubička užší, tím je sloupec lehčí a vytáhne se výš. Proto <mark>$h$ je nepřímo úměrná poloměru</mark>: poloviční poloměr = dvojnásobná výška.</p>
</div>

<div class="box warn">
<p><b>Poloměr, ne průměr!</b> V zadání bývá často <b>průměr</b> kapiláry. Do vzorce dosaď $R = d/2$, jinak vyjde výška poloviční.</p>
</div>

<div class="box tip">
<p><b>Kapilarita kolem nás:</b> knot svíčky nasává vosk, ručník a papírový kapesník sají vodu, voda vzlíná do zdí (proto se domy izolují od základů), půdou stoupá voda ke kořenům rostlin. Naopak kypření půdy přeruší jemné kapiláry a voda se z ní tolik neodpařuje.</p>
</div>

<div class="box sum">
<p class="flow">kapilární tlak $\dfrac{2\sigma}{R}$ &nbsp;=&nbsp; hydrostatický tlak $h\rho g$ &nbsp;→&nbsp; $h = \dfrac{2\sigma}{R\rho g}$</p>
</div>`,
          problems: [
            {
              id: 'kap-8',
              hint: p`Pozor, v zadání je průměr. Poloměr je 0,25 mm. Výsledek převeď na milimetry.`,
              text: p`Do jaké výšky vystoupí voda ve skleněné kapiláře o vnitřním průměru 0,5 mm? ($\sigma = 0{,}073\ \mathrm{N/m}$, $\rho = 1\,000\ \mathrm{kg/m^3}$, $g = 9{,}81\ \mathrm{m/s^2}$)`,
              unit: 'mm',
              answer: 59.53,
              solution: p`$R = 0{,}25\cdot10^{-3}\ \mathrm{m}$, $h = \dfrac{2\sigma}{R\rho g} = \dfrac{2 \cdot 0{,}073}{0{,}25\cdot10^{-3} \cdot 1\,000 \cdot 9{,}81}\ \mathrm{m} \approx 0{,}0595\ \mathrm{m} = 59{,}5\ \mathrm{mm}$.`,
            },
            {
              id: 'kap-9',
              hint: p`Rtuť sklo nesmáčí, takže klesne. Velikost poklesu spočítáš stejným vzorcem jako elevaci.`,
              text: p`O kolik klesne hladina rtuti ve skleněné kapiláře o vnitřním poloměru 0,5 mm pod okolní hladinu? ($\sigma = 0{,}47\ \mathrm{N/m}$, $\rho = 13\,600\ \mathrm{kg/m^3}$, $g = 9{,}81\ \mathrm{m/s^2}$)`,
              unit: 'mm',
              answer: 14.09,
              solution: p`$h = \dfrac{2\sigma}{R\rho g} = \dfrac{2 \cdot 0{,}47}{0{,}5\cdot10^{-3} \cdot 13\,600 \cdot 9{,}81}\ \mathrm{m} \approx 0{,}0141\ \mathrm{m} = 14{,}1\ \mathrm{mm}$.`,
            },
            {
              id: 'kap-10',
              hint: p`Vyjádři ze vzorce pro elevaci poloměr: $R = \dfrac{2\sigma}{h\rho g}$. Průměr je dvojnásobek.`,
              text: p`Líh vystoupil v kapiláře do výšky 11 mm. Jaký je vnitřní průměr kapiláry? ($\sigma = 0{,}022\ \mathrm{N/m}$, $\rho = 790\ \mathrm{kg/m^3}$, $g = 9{,}81\ \mathrm{m/s^2}$)`,
              unit: 'mm',
              answer: 1.032,
              solution: p`$R = \dfrac{2\sigma}{h\rho g} = \dfrac{2 \cdot 0{,}022}{0{,}011 \cdot 790 \cdot 9{,}81}\ \mathrm{m} \approx 5{,}16\cdot10^{-4}\ \mathrm{m}$, $d = 2R \approx 1{,}03\ \mathrm{mm}$.`,
            },
            {
              id: 'kap-11',
              hint: p`Vyjádři ze vzorce pro elevaci povrchové napětí: $\sigma = \dfrac{hR\rho g}{2}$. Nezapomeň, že zadaný je průměr.`,
              text: p`Kapalina o hustotě 800 kg/m³ vystoupila v kapiláře o vnitřním průměru 0,6 mm do výšky 20 mm. Jaké je její povrchové napětí? ($g = 9{,}81\ \mathrm{m/s^2}$)`,
              unit: 'N/m',
              answer: 0.02354,
              solution: p`$R = 0{,}3\cdot10^{-3}\ \mathrm{m}$, $\sigma = \dfrac{hR\rho g}{2} = \dfrac{0{,}02 \cdot 0{,}3\cdot10^{-3} \cdot 800 \cdot 9{,}81}{2}\ \mathrm{N/m} \approx 0{,}0235\ \mathrm{N/m}$.`,
            },
          ],
        },
        {
          diagram: 'expansion',
          title: 'Teplotní objemová roztažnost kapalin',
          body: p`
<p>Když kapalinu zahřeješ, molekuly kmitají víc a „odstrkují se“ dál od sebe. Kapalina <mark>zvětší objem</mark>. Na tom stojí obyčejný lihový nebo rtuťový teploměr.</p>

<div class="box formula" data-name="Objemová roztažnost">
$$V = V_1(1 + \beta\,\Delta t)$$ $$\Delta V = \beta V_1 \Delta t$$
<ul class="legend">
  <li>$V_1$ – objem při počáteční teplotě [m³ nebo l]</li>
  <li>$\Delta t$ – změna teploty [°C nebo K, je to totéž]</li>
  <li>$\beta$ – součinitel teplotní objemové roztažnosti [K⁻¹]</li>
  <li>voda (20 °C): $2{,}1\cdot10^{-4}\ \mathrm{K^{-1}}$; rtuť: $1{,}8\cdot10^{-4}\ \mathrm{K^{-1}}$; líh, benzin: asi $1{,}1\cdot10^{-3}\ \mathrm{K^{-1}}$</li>
</ul>
</div>

<p>Hmotnost se zahřátím nemění, objem roste, takže <b>hustota klesá</b>:</p>

<div class="box formula" data-name="Hustota po zahřátí">
$$\rho \approx \rho_1(1 - \beta\,\Delta t)$$
<ul class="legend">
  <li>$\rho_1$ – hustota při počáteční teplotě [kg/m³]</li>
  <li>Přibližný vztah, platí pro $\beta\,\Delta t \ll 1$ (u kapalin při běžných změnách teploty).</li>
</ul>
</div>

<div class="box analogy">
<p>Kapaliny se roztahují asi <b>10× až 100× víc</b> než pevné látky. Proto se láhve ani nádrže nikdy neplní až po okraj: plná nádrž benzinu, která stojí na slunci, by „přetekla“, protože benzin se roztáhne víc než ocelová nádrž.</p>
</div>

<h3>Anomálie vody</h3>
<div class="box warn">
<p>Voda se mezi <b>0 °C a 4 °C</b> chová obráceně: při zahřívání se její objem <mark>zmenšuje</mark>. Největší hustotu má proto při <b>4 °C</b>.</p>
<p>Důsledek: v zimě klesá ke dnu rybníka nejhustší voda o teplotě 4 °C a chladnější voda zůstává nahoře. Rybník zamrzá <b>od hladiny</b> a led (je lehčí než voda) chrání vodu pod sebou. Ryby tak přežijí zimu.</p>
</div>

<div class="box tip">
<p>Vzorce pro roztažnost počítají s <b>rozdílem</b> teplot, takže tady nemusíš převádět na kelviny: změna o 1 °C je stejná jako změna o 1 K.</p>
</div>`,
          problems: [
            {
              id: 'kap-12',
              hint: p`Teplota vzrostla o 20 °C. Použij $V = V_1(1 + \beta\,\Delta t)$, objem nech v litrech.`,
              text: p`Sud obsahuje 200 l petroleje o teplotě 10 °C. Jaký objem bude mít petrolej při 30 °C? ($\beta = 1{,}0\cdot10^{-3}\ \mathrm{K^{-1}}$)`,
              unit: 'l',
              answer: 204,
              tolerance: 0.003,
              solution: p`$V = V_1(1 + \beta\,\Delta t) = 200 \cdot (1 + 1{,}0\cdot10^{-3} \cdot 20)\ \mathrm{l} = 200 \cdot 1{,}02\ \mathrm{l} = 204\ \mathrm{l}$.`,
            },
            {
              id: 'kap-13',
              hint: p`Vyteče právě tolik, o kolik se benzin roztáhne: $\Delta V = \beta V_1 \Delta t$.`,
              text: p`Nádrž auta je při 10 °C po okraj naplněna 50 l benzinu. Kolik benzinu vyteče, když se ohřeje na 35 °C? Roztažnost nádrže zanedbej. ($\beta = 1{,}0\cdot10^{-3}\ \mathrm{K^{-1}}$)`,
              unit: 'l',
              answer: 1.25,
              solution: p`$\Delta V = \beta V_1 \Delta t = 1{,}0\cdot10^{-3} \cdot 50 \cdot 25\ \mathrm{l} = 1{,}25\ \mathrm{l}$.`,
            },
            {
              id: 'kap-14',
              hint: p`Hustota se při zahřátí zmenší: $\rho \approx \rho_1(1 - \beta\,\Delta t)$.`,
              text: p`Rtuť má při 0 °C hustotu 13 600 kg/m³. Jaká je její hustota při 100 °C? ($\beta = 1{,}8\cdot10^{-4}\ \mathrm{K^{-1}}$)`,
              unit: 'kg/m³',
              answer: 13355,
              tolerance: 0.005,
              solution: p`$\rho \approx \rho_1(1 - \beta\,\Delta t) = 13\,600 \cdot (1 - 1{,}8\cdot10^{-4} \cdot 100)\ \mathrm{kg/m^3} = 13\,600 \cdot 0{,}982\ \mathrm{kg/m^3} \approx 13\,355\ \mathrm{kg/m^3}$.`,
            },
          ],
        },
      ],
    },
  ],
};
