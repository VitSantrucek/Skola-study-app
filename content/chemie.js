// Same structure and rules as fyzika.js. Problem ids must be unique and never change (progress is stored by id).
// Constants used throughout: V_m = 22,4 l/mol (0 °C, 101 325 Pa). Rounded relative atomic masses are given in each problem.
const p = String.raw;

export default {
  id: 'chemie',
  name: 'Chemie',
  icon: 'flask',
  topics: [
    {
      id: 'stavba',
      name: 'Atom, vazba a názvosloví',
      year: 'obecná chemie',
      featuredFormula: 'A = Z + N',
      sections: [
        {
          diagram: 'atom',
          title: 'Atomové jádro a izotopy',
          body: p`
<p>Atom je téměř prázdný. Skoro všechna hmotnost sedí v nepatrném <mark>jádře</mark>, kolem kterého je mnohonásobně větší <mark>elektronový obal</mark>. Jádro určuje, <b>o jaký prvek jde</b>. Obal určuje, <b>jak se prvek chová</b> v chemických reakcích.</p>

<div class="box def">
<p><b>Z čeho se atom skládá:</b></p>
<table>
  <tr><th>Částice</th><th>Kde je</th><th>Náboj</th><th>Relativní hmotnost</th></tr>
  <tr><td>proton $\mathrm{p^+}$</td><td>jádro</td><td>+1</td><td>≈ 1</td></tr>
  <tr><td>neutron $\mathrm{n^0}$</td><td>jádro</td><td>0</td><td>≈ 1</td></tr>
  <tr><td>elektron $\mathrm{e^-}$</td><td>obal</td><td>−1</td><td>≈ 1/1840</td></tr>
</table>
</div>

<div class="box analogy">
<p>Kdyby byl atom velký jako <b>fotbalový stadion</b>, jádro by bylo asi jako <b>hrášek</b> uprostřed hřiště. Elektrony by se pohybovaly až na tribunách a všechno mezi tím by bylo prázdné. Přesto by hrášek vážil skoro tolik jako celý stadion.</p>
</div>

<h3>Protonové a nukleonové číslo</h3>
<p>Prvek zapisujeme $^{A}_{Z}\mathrm{X}$, třeba $^{23}_{11}\mathrm{Na}$. Dole je <b>protonové číslo</b> $Z$, nahoře <b>nukleonové číslo</b> $A$ (protony a neutrony dohromady).</p>

<div class="box formula" data-name="Nukleonové číslo">
$$A = Z + N$$
<ul class="legend">
  <li>$A$ – nukleonové číslo (počet částic v jádře)</li>
  <li>$Z$ – protonové číslo (počet protonů, pořadí prvku v tabulce)</li>
  <li>$N$ – neutronové číslo (počet neutronů)</li>
</ul>
</div>

<h3>Ionty: když nesedí počet elektronů</h3>
<p>Atom je neutrální, takže má <mark>stejně elektronů jako protonů</mark>. Když elektrony odevzdá nebo přijme, vznikne <b>ion</b>. Jádro se přitom vůbec nezmění.</p>
<ul>
  <li><b>Kation</b> (např. $\mathrm{Ca^{2+}}$) elektrony <b>odevzdal</b>, má jich méně než protonů.</li>
  <li><b>Anion</b> (např. $\mathrm{Cl^-}$) elektrony <b>přijal</b>, má jich více než protonů.</li>
</ul>

<div class="box warn">
<p><b>Plus znamená méně elektronů.</b> Elektron je záporný. Když ho atom ztratí, převáží kladné protony a náboj je kladný. $\mathrm{Ca^{2+}}$ má 20 protonů, ale jen 18 elektronů.</p>
</div>

<h3>Izotopy</h3>
<p><b>Izotopy</b> jsou atomy téhož prvku (stejné $Z$), které se liší <mark>počtem neutronů</mark>. Chemicky se chovají téměř stejně, liší se hmotností. Proto v tabulkách najdeš u chloru necelé číslo 35,45: je to průměr podle toho, jak jsou izotopy v přírodě zastoupené.</p>

<div class="box formula" data-name="Průměrná relativní atomová hmotnost">
$$A_r = w_1 A_1 + w_2 A_2 + \dots$$
<ul class="legend">
  <li>$w_1, w_2$ – zastoupení izotopů jako desetinné číslo (75 % = 0,75), dohromady 1</li>
  <li>$A_1, A_2$ – relativní hmotnosti izotopů (přibližně jejich nukleonová čísla)</li>
</ul>
</div>

<div class="box analogy">
<p>Funguje to jako <b>vážený průměr známek</b>. Izotop s větším zastoupením má větší váhu, a proto výsledek leží blíž k němu.</p>
</div>

<div class="box sum">
<p>Prvek určují <b>protony</b>. Izotop určují <b>neutrony</b>. Náboj iontu určují <b>elektrony</b>.</p>
</div>`,
          problems: [
            {
              id: 'che-1',
              hint: p`Od nukleonového čísla (nahoře) odečti protonové číslo (dole).`,
              text: p`Kolik neutronů má jádro atomu $^{23}_{11}\mathrm{Na}$?`,
              unit: '',
              answer: 12,
              solution: p`$N = A - Z = 23 - 11 = 12$.`,
            },
            {
              id: 'che-2',
              hint: p`Neutrální atom vápníku má 20 elektronů. Kation elektrony odevzdal.`,
              text: p`Kolik elektronů má kation $\mathrm{Ca^{2+}}$? ($Z = 20$)`,
              unit: '',
              answer: 18,
              solution: p`Náboj 2+ znamená, že atom odevzdal 2 elektrony: $20 - 2 = 18$.`,
            },
            {
              id: 'che-3',
              hint: p`Převeď procenta na desetinná čísla a spočítej vážený průměr.`,
              text: p`Chlor v přírodě tvoří ze 75,8 % izotop $^{35}\mathrm{Cl}$ a z 24,2 % izotop $^{37}\mathrm{Cl}$. Jaká je jeho průměrná relativní atomová hmotnost? Relativní hmotnosti izotopů ber jako 35 a 37. Výsledek uveď na jedno desetinné místo.`,
              unit: '',
              answer: 35.484,
              tolerance: 0.003,
              solution: p`$A_r = 0{,}758 \cdot 35 + 0{,}242 \cdot 37 = 26{,}53 + 8{,}954 \approx 35{,}5$.`,
            },
          ],
        },
        {
          diagram: 'shells',
          title: 'Elektronový obal a periodická tabulka',
          body: p`
<p>Elektrony nejsou v obalu náhodně. Obsazují <mark>vrstvy</mark> (slupky) s různou energií. Číslujeme je $n = 1, 2, 3, \dots$ nebo značíme písmeny K, L, M… Čím dál je vrstva od jádra, tím má elektron vyšší energii a tím snadněji ho atom ztratí.</p>

<div class="box formula" data-name="Maximální počet elektronů ve vrstvě">
$$N_{max} = 2n^2$$
<ul class="legend">
  <li>$n$ – hlavní kvantové číslo (číslo vrstvy)</li>
  <li>1. vrstva: 2 elektrony, 2. vrstva: 8, 3. vrstva: 18, 4. vrstva: 32</li>
</ul>
</div>

<div class="box analogy">
<p>Elektrony obsazují obal jako <b>diváci hlediště</b>. Nejdřív se zaplní nejlevnější místa vpředu (nízká energie) a teprve potom další řady. Do každé řady se vejde jen určitý počet lidí.</p>
</div>

<h3>Orbitaly s, p, d, f</h3>
<p>Vrstvy se dělí na podvrstvy. Do každé se vejde pevný počet elektronů: <b>s</b> 2, <b>p</b> 6, <b>d</b> 10, <b>f</b> 14. Zápisu obsazení říkáme <b>elektronová konfigurace</b>.</p>

<div class="box def">
<p><b>Pořadí zaplňování</b> (výstavbový princip): 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p…</p>
<p>Například síra má 16 elektronů: $\mathrm{1s^2\,2s^2\,2p^6\,3s^2\,3p^4}$. Horní indexy musí dát dohromady počet elektronů: $2+2+6+2+4 = 16$.</p>
</div>

<h3>Valenční elektrony</h3>
<p>Elektrony v nejvzdálenější vrstvě jsou <mark>valenční</mark>. Právě ony se účastní vazeb a rozhodují o chemických vlastnostech. Síra má ve 3. vrstvě $2 + 4 = 6$ valenčních elektronů.</p>

<div class="box tip">
<p><b>Rychlá pomůcka z tabulky.</b> U nepřechodných prvků (skupiny 1, 2 a 13–18) zjistíš počet valenčních elektronů z poslední číslice skupiny: skupina 1 → 1, skupina 16 → 6, skupina 17 → 7. Výjimkou je helium, které má jen 2. <b>Číslo periody</b> říká, kolik má atom obsazených vrstev.</p>
</div>

<h3>Trendy v tabulce</h3>
<ul>
  <li><b>Poloměr atomu</b> roste ve skupině <b>dolů</b> (přibývají vrstvy) a v periodě <b>klesá doprava</b> (jádro přitahuje silněji).</li>
  <li><b>Ionizační energie</b> (energie k odtržení elektronu) roste opačně: směrem <b>nahoru a doprava</b>.</li>
  <li><b>Elektronegativita</b> (schopnost přitahovat vazebné elektrony) roste také <b>nahoru a doprava</b>. Nejvyšší ji má fluor, 4,0.</li>
</ul>

<div class="box analogy">
<p>Ionizační energie je jako <b>sundávání magnetek z ledničky</b>. Magnetka přilepená přes silný blok papírů (mnoho vrstev) jde sundat snadno. Ta, která je přímo na plechu, drží pevně. Proto draslík ztrácí elektron ochotněji než lithium.</p>
</div>

<div class="box sum">
<p>Atomy reagují tak, aby získaly stabilní konfiguraci <b>vzácného plynu</b>, nejčastěji s <mark>osmi valenčními elektrony</mark> (oktet). Sodík proto 1 elektron odevzdá a chlor 1 přijme.</p>
</div>`,
          problems: [
            {
              id: 'che-4',
              hint: p`Použij $N_{max} = 2n^2$ pro $n = 3$.`,
              text: p`Kolik elektronů se nejvýš vejde do třetí vrstvy elektronového obalu?`,
              unit: '',
              answer: 18,
              solution: p`$N_{max} = 2n^2 = 2 \cdot 3^2 = 18$.`,
            },
            {
              id: 'che-5',
              hint: p`Zaplňuj postupně 1s, 2s, 2p, 3s, 3p. Valenční elektrony jsou všechny ve třetí vrstvě.`,
              text: p`Kolik valenčních elektronů má atom fosforu? ($Z = 15$)`,
              unit: '',
              answer: 5,
              solution: p`Konfigurace je $\mathrm{1s^2\,2s^2\,2p^6\,3s^2\,3p^3}$. Ve třetí vrstvě je $2 + 3 = 5$ elektronů. Souhlasí i skupina 15.`,
            },
            {
              id: 'che-6',
              hint: p`Sečti horní indexy. V neutrálním atomu je protonů stejně jako elektronů.`,
              text: p`Atom má elektronovou konfiguraci $\mathrm{1s^2\,2s^2\,2p^6\,3s^2\,3p^6\,4s^1}$. Jaké je jeho protonové číslo?`,
              unit: '',
              answer: 19,
              solution: p`$2 + 2 + 6 + 2 + 6 + 1 = 19$, jde o draslík.`,
            },
          ],
        },
        {
          diagram: 'bond',
          title: 'Chemická vazba',
          body: p`
<p>Atomy se spojují, protože spolu mají <mark>nižší energii</mark> než každý zvlášť. Vazbu tvoří valenční elektrony. Záleží na tom, jak spravedlivě se o ně atomy dělí.</p>

<div class="box formula" data-name="Rozdíl elektronegativit">
$$\Delta X = |X_A - X_B|$$
<ul class="legend">
  <li>$X_A, X_B$ – elektronegativity vázaných atomů (z tabulek)</li>
  <li>$\Delta X < 0{,}4$ – vazba <b>nepolární kovalentní</b></li>
  <li>$0{,}4 \le \Delta X \le 1{,}7$ – vazba <b>polární kovalentní</b></li>
  <li>$\Delta X > 1{,}7$ – vazba <b>iontová</b></li>
</ul>
</div>

<div class="box analogy">
<p>Vazebné elektrony jsou jako <b>společná deka</b>. Dva stejně silní spáči ji mají přesně uprostřed (nepolární vazba). Silnější si ji přetáhne víc na svou stranu (polární vazba). Když je jeden mnohem silnější, sebere ji celou (iontová vazba).</p>
</div>

<div class="box warn">
<p>Hranice 0,4 a 1,7 jsou jen <b>orientační</b>. Přechod mezi typy vazeb je plynulý. Například vazba H–F má $\Delta X = 1{,}8$, a přesto je fluorovodík molekulová látka s velmi polární kovalentní vazbou.</p>
</div>

<h3>Kovalentní vazba</h3>
<p>Atomy <b>sdílejí</b> elektronové páry. Podle jejich počtu rozlišujeme vazbu <b>jednoduchou</b> (1 pár, $\mathrm{H_2}$), <b>dvojnou</b> (2 páry, $\mathrm{O_2}$) a <b>trojnou</b> (3 páry, $\mathrm{N_2}$). Čím víc párů, tím je vazba <mark>kratší a pevnější</mark>.</p>
<p>Obvyklý počet vazeb (vaznost): vodík 1, kyslík 2, dusík 3, uhlík 4.</p>

<h3>Iontová vazba</h3>
<p>Jeden atom elektrony odevzdá, druhý je přijme. Vzniklé ionty se přitahují a skládají do <b>krystalové mřížky</b>. Takové látky (třeba $\mathrm{NaCl}$) mají vysokou teplotu tání, jsou křehké a <mark>vedou proud jen roztavené nebo rozpuštěné</mark>, kdy se ionty mohou pohybovat.</p>

<h3>Kovová vazba</h3>
<p>Kationty kovu drží pohromadě <b>volně pohyblivé valenční elektrony</b> („elektronový plyn“). Díky nim kovy dobře vedou proud a teplo a dají se kovat.</p>

<h3>Slabé síly mezi molekulami</h3>
<p>Molekuly se přitahují i navzájem, jen mnohem slaběji. Nejsilnější z těchto sil je <b>vodíková vazba</b>. Vzniká, když je vodík vázaný na F, O nebo N.</p>

<div class="box tip">
<p>Voda by podle velikosti molekuly měla být při pokojové teplotě plyn, stejně jako $\mathrm{H_2S}$. Vodíkové vazby ale molekuly drží u sebe, a proto vře <b>až při 100 °C</b>. Kvůli nim má také led menší hustotu než voda.</p>
</div>

<div class="box sum">
<p>Dva nekovy → obvykle <b>kovalentní</b>. Kov a nekov → obvykle <b>iontová</b>. Samé kovy → <b>kovová</b>.</p>
</div>`,
          problems: [
            {
              id: 'che-7',
              hint: p`Odečti menší hodnotu od větší. Porovnej výsledek s hranicí 1,7.`,
              text: p`Jaký je rozdíl elektronegativit ve sloučenině $\mathrm{NaCl}$? ($X_{\mathrm{Na}} = 0{,}9$, $X_{\mathrm{Cl}} = 3{,}2$)`,
              unit: '',
              answer: 2.3,
              solution: p`$\Delta X = |3{,}2 - 0{,}9| = 2{,}3$. To je víc než 1,7, vazba je iontová.`,
            },
            {
              id: 'che-8',
              hint: p`Dusík má 5 valenčních elektronů a do oktetu mu chybí 3. Každý sdílený pár obsahuje dva elektrony.`,
              text: p`Kolik elektronů sdílejí oba atomy dohromady v molekule dusíku $\mathrm{N_2}$?`,
              unit: '',
              answer: 6,
              solution: p`Mezi atomy je trojná vazba, tedy 3 sdílené páry: $3 \cdot 2 = 6$ elektronů.`,
            },
            {
              id: 'che-9',
              hint: p`Uhlík má vaznost 4, kyslík 2. Nakresli si strukturní vzorec.`,
              text: p`Kolik sdílených elektronových párů je celkem v molekule oxidu uhličitého $\mathrm{CO_2}$?`,
              unit: '',
              answer: 4,
              solution: p`Struktura je $\mathrm{O{=}C{=}O}$. Dvě dvojné vazby mají $2 \cdot 2 = 4$ sdílené páry.`,
            },
          ],
        },
        {
          diagram: 'oxide',
          title: 'Oxidační číslo a názvosloví',
          body: p`
<p>Český systém názvů je chytrý: <mark>přípona sama prozradí oxidační číslo</mark>. Když umíš osm přípon, sestavíš vzorec z názvu i název ze vzorce.</p>

<div class="box def">
<p><b>Oxidační číslo</b> je náboj, který by atom měl, kdyby všechny vazebné elektrony patřily elektronegativnějšímu atomu. Píšeme ho římskou číslicí nahoru: $\mathrm{Fe^{III}_2O^{-II}_3}$.</p>
</div>

<div class="box sum">
<p><b>Přípony</b></p>
<table>
  <tr><th>Ox. číslo</th><th>Přípona</th><th>Oxid</th><th>Příklad</th></tr>
  <tr><td>I</td><td>-ný</td><td>$\mathrm{M_2O}$</td><td>oxid sodný $\mathrm{Na_2O}$</td></tr>
  <tr><td>II</td><td>-natý</td><td>$\mathrm{MO}$</td><td>oxid vápenatý $\mathrm{CaO}$</td></tr>
  <tr><td>III</td><td>-itý</td><td>$\mathrm{M_2O_3}$</td><td>oxid hlinitý $\mathrm{Al_2O_3}$</td></tr>
  <tr><td>IV</td><td>-ičitý</td><td>$\mathrm{MO_2}$</td><td>oxid uhličitý $\mathrm{CO_2}$</td></tr>
  <tr><td>V</td><td>-ičný, -ečný</td><td>$\mathrm{M_2O_5}$</td><td>oxid fosforečný $\mathrm{P_2O_5}$</td></tr>
  <tr><td>VI</td><td>-ový</td><td>$\mathrm{MO_3}$</td><td>oxid sírový $\mathrm{SO_3}$</td></tr>
  <tr><td>VII</td><td>-istý</td><td>$\mathrm{M_2O_7}$</td><td>oxid manganistý $\mathrm{Mn_2O_7}$</td></tr>
  <tr><td>VIII</td><td>-ičelý</td><td>$\mathrm{MO_4}$</td><td>oxid osmičelý $\mathrm{OsO_4}$</td></tr>
</table>
</div>

<h3>Pravidla pro určení oxidačního čísla</h3>
<ul>
  <li>Volný prvek ($\mathrm{O_2}$, $\mathrm{Fe}$) má oxidační číslo <b>0</b>.</li>
  <li>Kyslík má ve sloučeninách obvykle <b>−II</b> (výjimka: peroxidy −I).</li>
  <li>Vodík má s nekovy <b>I</b>, v hydridech kovů −I.</li>
  <li>Alkalické kovy mají <b>I</b>, kovy alkalických zemin <b>II</b>.</li>
</ul>

<div class="box formula" data-name="Součet oxidačních čísel">
$$\sum (\text{počet atomů} \cdot \text{ox. číslo}) = Q$$
<ul class="legend">
  <li>$Q$ – náboj částice. Pro neutrální molekulu je součet <b>0</b>, pro ion se rovná jeho náboji.</li>
</ul>
</div>

<div class="box tip">
<p><b>Křížové pravidlo.</b> Chceš vzorec oxidu hlinitého? Napiš $\mathrm{Al^{III}O^{-II}}$ a čísla vyměň křížem dolů bez znamének: $\mathrm{Al_2O_3}$. Když jdou indexy zkrátit, zkrať je: $\mathrm{S^{VI}O^{-II}} \to \mathrm{S_2O_6} \to \mathrm{SO_3}$.</p>
</div>

<h3>Kyseliny a soli</h3>
<p>Vzorec kyslíkaté kyseliny je $\mathrm{H_xM_yO_z}$. Kyselina <b>sírová</b> má síru v oxidačním čísle VI: $\mathrm{H_2SO_4}$, protože $2 \cdot 1 + 6 + 4 \cdot (-2) = 0$.</p>
<p>Sůl vznikne nahrazením vodíku kationtem kovu. Koncovka aniontu je <b>-an</b>: kyselina sír<b>ová</b> → sír<b>an</b>, uhl<b>ičitá</b> → uhl<b>ičitan</b>, dus<b>ičná</b> → dus<b>ičnan</b>. Bezkyslíkaté soli končí na <b>-id</b>: chlorid, sulfid.</p>

<div class="box analogy">
<p>Oxidační čísla jsou jako <b>účetnictví</b>. Kladné položky (co atomy „daly“) a záporné (co „dostaly“) se musí u neutrální látky vyrovnat na nulu. Neznámou položku prostě dopočítáš.</p>
</div>

<div class="box warn">
<p>Oxidační číslo platí pro <b>jeden</b> atom. V $\mathrm{K_2Cr_2O_7}$ vyjde na oba chromy dohromady 12, takže každý má <b>VI</b>.</p>
</div>`,
          problems: [
            {
              id: 'che-10',
              hint: p`Draslík má I, kyslík −II a součet musí být 0.`,
              text: p`Jaké oxidační číslo má mangan v manganistanu draselném $\mathrm{KMnO_4}$? Zapiš ho arabskou číslicí.`,
              unit: '',
              answer: 7,
              solution: p`$1 + x + 4 \cdot (-2) = 0 \Rightarrow x = 7$, tedy $\mathrm{Mn^{VII}}$. Odpovídá tomu i přípona -ist-.`,
            },
            {
              id: 'che-11',
              hint: p`Přípona -ečný znamená oxidační číslo V. Použij křížové pravidlo.`,
              text: p`Kolik atomů kyslíku je v jedné vzorcové jednotce oxidu fosforečného?`,
              unit: '',
              answer: 5,
              solution: p`$\mathrm{P^{V}O^{-II}} \to \mathrm{P_2O_5}$, vzorec obsahuje 5 atomů kyslíku.`,
            },
            {
              id: 'che-12',
              hint: p`Součet oxidačních čísel je 0. Chromy jsou dva, takže výsledek vyděl dvěma.`,
              text: p`Jaké oxidační číslo má chrom v dichromanu draselném $\mathrm{K_2Cr_2O_7}$? Zapiš ho arabskou číslicí.`,
              unit: '',
              answer: 6,
              solution: p`$2 \cdot 1 + 2x + 7 \cdot (-2) = 0 \Rightarrow 2x = 12 \Rightarrow x = 6$.`,
            },
            {
              id: 'che-13',
              hint: p`Pro ion se součet nerovná nule, ale náboji iontu, tady −1.`,
              text: p`Jaké oxidační číslo má dusík v dusičnanovém aniontu $\mathrm{NO_3^-}$? Zapiš ho arabskou číslicí.`,
              unit: '',
              answer: 5,
              solution: p`$x + 3 \cdot (-2) = -1 \Rightarrow x = 5$. Souhlasí přípona -ičn-.`,
            },
          ],
        },
      ],
    },
    {
      id: 'vypocty',
      name: 'Chemické výpočty',
      year: 'obecná chemie',
      featuredFormula: 'c = \\frac{n}{V}',
      sections: [
        {
          diagram: 'scale',
          title: 'Molární hmotnost a složení látek',
          body: p`
<p>V laboratoři látky <b>vážíme</b>, ale molekuly reagují <b>po kusech</b>. Mostem mezi váhou a počtem částic je <mark>látkové množství</mark> $n$ v molech.</p>

<div class="box formula" data-name="Látkové množství z hmotnosti">
$$n = \frac{m}{M}$$
<ul class="legend">
  <li>$n$ – látkové množství [mol]</li>
  <li>$m$ – hmotnost [g]</li>
  <li>$M$ – molární hmotnost [g/mol]</li>
</ul>
</div>

<div class="box formula" data-name="Látkové množství plynu">
$$n = \frac{V}{V_m}$$
<ul class="legend">
  <li>$V$ – objem plynu [l]</li>
  <li>$V_m = 22{,}4\ \mathrm{l/mol}$ – molární objem ideálního plynu při 0 °C a 101 325 Pa</li>
</ul>
</div>

<div class="box analogy">
<p>V bance nepočítají mince po jedné, ale <b>váží je</b>. Když víš, kolik váží jedna rulička mincí (molární hmotnost), z celkové hmotnosti hned zjistíš, kolik ruliček máš.</p>
</div>

<h3>Molární hmotnost ze vzorce</h3>
<p>Sečti relativní atomové hmotnosti <b>všech</b> atomů ve vzorci. Číslo pak platí v g/mol.</p>
<div class="box def">
<p>$M(\mathrm{Ca(OH)_2}) = 40 + 2 \cdot (16 + 1) = 74\ \mathrm{g/mol}$</p>
<p>Index za závorkou násobí <b>všechno uvnitř</b>.</p>
</div>

<h3>Hmotnostní zlomek prvku</h3>
<p>Kolik procent hmotnosti látky připadá na jeden prvek?</p>

<div class="box formula" data-name="Hmotnostní zlomek prvku">
$$w(\mathrm{X}) = \frac{a \cdot A_r(\mathrm{X})}{M_r}$$
<ul class="legend">
  <li>$a$ – počet atomů prvku X ve vzorci</li>
  <li>$A_r(\mathrm{X})$ – relativní atomová hmotnost prvku</li>
  <li>$M_r$ – relativní molekulová hmotnost celé látky</li>
  <li>Výsledek je číslo od 0 do 1, vynásobením 100 získáš procenta.</li>
</ul>
</div>

<div class="box warn">
<p><b>Hydráty.</b> V modré skalici $\mathrm{CuSO_4\cdot 5H_2O}$ patří 5 molekul vody ke vzorci. Do molární hmotnosti je <b>přičti</b>: $+\,5 \cdot 18 = 90$. Tečka tady neznamená násobení.</p>
</div>

<div class="box sum">
<p class="flow">hmotnost $m$ &nbsp;→&nbsp; <span>÷ $M$</span> &nbsp;→&nbsp; $n$ &nbsp;→&nbsp; <span>· $V_m$</span> &nbsp;→&nbsp; objem plynu $V$</p>
</div>`,
          problems: [
            {
              id: 'che-14',
              hint: p`Sečti hmotnosti všech atomů: 2× H, 1× S, 4× O.`,
              text: p`Jaká je molární hmotnost kyseliny sírové $\mathrm{H_2SO_4}$? ($A_r$: H 1, S 32, O 16)`,
              unit: 'g/mol',
              answer: 98,
              tolerance: 0.005,
              solution: p`$M = 2 \cdot 1 + 32 + 4 \cdot 16 = 98\ \mathrm{g/mol}$.`,
            },
            {
              id: 'che-15',
              hint: p`Ze vztahu $n = m/M$ vyjádři hmotnost.`,
              text: p`Kolik gramů kuchyňské soli $\mathrm{NaCl}$ musíš navážit, abys měl 0,25 mol? ($M = 58{,}5\ \mathrm{g/mol}$)`,
              unit: 'g',
              answer: 14.625,
              solution: p`$m = nM = 0{,}25 \cdot 58{,}5\ \mathrm{g} \approx 14{,}6\ \mathrm{g}$.`,
            },
            {
              id: 'che-16',
              hint: p`Ve vzorci jsou dva atomy železa. Jejich hmotnost vyděl hmotností celého vzorce.`,
              text: p`Kolik procent železa obsahuje oxid železitý $\mathrm{Fe_2O_3}$? ($A_r$: Fe 55,8, O 16)`,
              unit: '%',
              answer: 69.92,
              solution: p`$M_r = 2 \cdot 55{,}8 + 3 \cdot 16 = 159{,}6$, $w = \dfrac{111{,}6}{159{,}6} \approx 0{,}699 = 69{,}9\ \%$.`,
            },
            {
              id: 'che-17',
              hint: p`Nejdřív spočítej molární hmotnost včetně pěti molekul vody. Pak zjisti, jaký podíl tvoří voda.`,
              text: p`Kolik procent vody obsahuje modrá skalice $\mathrm{CuSO_4\cdot 5H_2O}$? ($A_r$: Cu 63,5, S 32, O 16, H 1)`,
              unit: '%',
              answer: 36.07,
              solution: p`$M_r = 63{,}5 + 32 + 4 \cdot 16 + 5 \cdot 18 = 249{,}5$, $w = \dfrac{90}{249{,}5} \approx 0{,}361 = 36{,}1\ \%$.`,
            },
          ],
        },
        {
          diagram: 'flask',
          title: 'Roztoky a jejich složení',
          body: p`
<p>Roztok je stejnorodá směs <b>rozpouštědla</b> (často vody) a <b>rozpuštěné látky</b>. Jak je „silný“, popíšeme buď podílem hmotností, nebo počtem molů v litru.</p>

<div class="box formula" data-name="Hmotnostní zlomek roztoku">
$$w = \frac{m_A}{m_{\text{roztoku}}}$$
<ul class="legend">
  <li>$m_A$ – hmotnost rozpuštěné látky [g]</li>
  <li>$m_{\text{roztoku}}$ – hmotnost <b>celého</b> roztoku (látka + rozpouštědlo) [g]</li>
</ul>
</div>

<div class="box warn">
<p><b>Dole je celý roztok, ne jen voda.</b> 20 g soli ve 180 g vody dává $20/200 = 10\ \%$, ne $20/180$.</p>
</div>

<div class="box formula" data-name="Látková koncentrace">
$$c = \frac{n}{V}$$
<ul class="legend">
  <li>$c$ – látková koncentrace [mol/l], někdy se píše M</li>
  <li>$n$ – látkové množství rozpuštěné látky [mol]</li>
  <li>$V$ – objem <b>roztoku</b> [l]</li>
  <li>Spojením s $n = m/M$ dostaneš navážku: $m = cVM$.</li>
</ul>
</div>

<h3>Ředění</h3>
<p>Když přiliješ vodu, <mark>množství rozpuštěné látky se nezmění</mark>. Jen je rozptýlená ve větším objemu.</p>

<div class="box formula" data-name="Ředění roztoku">
$$c_1V_1 = c_2V_2$$
<ul class="legend">
  <li>Index 1 = původní roztok, 2 = zředěný roztok.</li>
  <li>Objemy mohou být v ml, jen na obou stranách stejně.</li>
</ul>
</div>

<div class="box analogy">
<p>Sirup a voda: když si džus doleješ vodou, <b>sirupu ve sklenici nepřibylo ani neubylo</b>. Jen je to slabší. Přesně to říká $c_1V_1 = c_2V_2$.</p>
</div>

<h3>Míchání dvou roztoků</h3>

<div class="box formula" data-name="Směšovací rovnice">
$$m_1w_1 + m_2w_2 = (m_1 + m_2)\,w$$
<ul class="legend">
  <li>$m_1, m_2$ – hmotnosti míchaných roztoků</li>
  <li>$w_1, w_2$ – jejich hmotnostní zlomky, $w$ – výsledný zlomek</li>
  <li>Čistá voda má $w = 0$, čistá látka $w = 1$.</li>
</ul>
</div>

<div class="box tip">
<p><b>Rychlá kontrola:</b> výsledek musí ležet <b>mezi</b> oběma původními hodnotami, blíž k roztoku, kterého bylo víc.</p>
</div>

<div class="box warn">
<p><b>Bezpečnost:</b> při ředění kyselin lij vždy <b>kyselinu do vody</b>, nikdy naopak. Uvolňuje se teplo a voda by mohla vystříknout i s kyselinou.</p>
</div>`,
          problems: [
            {
              id: 'che-18',
              hint: p`Hmotnost roztoku je sůl i voda dohromady.`,
              text: p`Ve 180 g vody jsme rozpustili 20 g soli. Kolikaprocentní roztok vznikl?`,
              unit: '%',
              answer: 10,
              solution: p`$w = \dfrac{20}{20 + 180} = 0{,}10 = 10\ \%$.`,
            },
            {
              id: 'che-19',
              hint: p`Spočítej $n = cV$ s objemem v litrech a pak hmotnost $m = nM$.`,
              text: p`Kolik gramů hydroxidu sodného potřebuješ na 500 ml roztoku o koncentraci 0,2 mol/l? ($M = 40\ \mathrm{g/mol}$)`,
              unit: 'g',
              answer: 4,
              solution: p`$m = cVM = 0{,}2 \cdot 0{,}5 \cdot 40\ \mathrm{g} = 4\ \mathrm{g}$.`,
            },
            {
              id: 'che-20',
              hint: p`Při ředění platí $c_1V_1 = c_2V_2$. Hledáš $V_1$.`,
              text: p`Kolik mililitrů koncentrované kyseliny chlorovodíkové ($c = 12\ \mathrm{mol/l}$) je třeba na přípravu 250 ml roztoku o koncentraci 1 mol/l?`,
              unit: 'ml',
              answer: 20.83,
              solution: p`$V_1 = \dfrac{c_2V_2}{c_1} = \dfrac{1 \cdot 250}{12}\ \mathrm{ml} \approx 20{,}8\ \mathrm{ml}$.`,
            },
            {
              id: 'che-21',
              hint: p`Sečti hmotnosti čisté látky v obou roztocích a vyděl je celkovou hmotností.`,
              text: p`Smícháme 200 g 10% roztoku a 300 g 20% roztoku téže látky. Kolikaprocentní roztok získáme?`,
              unit: '%',
              answer: 16,
              solution: p`$w = \dfrac{200 \cdot 0{,}10 + 300 \cdot 0{,}20}{500} = \dfrac{80}{500} = 0{,}16 = 16\ \%$.`,
            },
          ],
        },
        {
          diagram: 'reaction',
          title: 'Výpočty z chemických rovnic',
          body: p`
<p>Chemická rovnice je <mark>recept</mark>. Říká, v jakém poměru látky reagují. Atomy při reakci nevznikají ani nezanikají, jen se přeskupí, a proto musí být na obou stranách <b>stejný počet atomů</b> každého prvku.</p>

<div class="box def">
<p><b>Vyčíslená rovnice:</b> $\mathrm{2\,H_2 + O_2 \to 2\,H_2O}$</p>
<p>Čteme: 2 moly vodíku reagují s 1 molem kyslíku a vzniknou 2 moly vody. Čísla před vzorci jsou <b>stechiometrické koeficienty</b>.</p>
</div>

<div class="box warn">
<p>Při vyčíslování měň jen <b>koeficienty před vzorci</b>, nikdy indexy uvnitř. $\mathrm{H_2O_2}$ není „víc vody“, je to úplně jiná látka (peroxid vodíku).</p>
</div>

<div class="box formula" data-name="Poměr látkových množství">
$$\frac{n_A}{a} = \frac{n_B}{b}$$
<ul class="legend">
  <li>$n_A, n_B$ – látková množství dvou látek z rovnice [mol]</li>
  <li>$a, b$ – jejich koeficienty</li>
</ul>
</div>

<div class="box analogy">
<p>Recept: na jeden <b>toast</b> potřebuješ 2 krajíce a 1 plátek sýra. Z 10 krajíců uděláš 5 toastů a potřebuješ 5 plátků. V chemii počítáš úplně stejně, jen místo krajíců máš <b>moly</b>.</p>
</div>

<div class="box sum">
<p><b>Postup vždy ve čtyřech krocích:</b></p>
<ol>
  <li>Napiš a <b>vyčísli</b> rovnici.</li>
  <li>Zadanou hmotnost nebo objem převeď na <b>moly</b>.</li>
  <li>Pomocí <b>poměru koeficientů</b> zjisti moly hledané látky.</li>
  <li>Převeď moly zpět na hmotnost nebo objem.</li>
</ol>
</div>

<h3>Limitující látka</h3>
<p>Když máš zadaná množství <b>obou</b> výchozích látek, jedna obvykle dojde dřív. Té říkáme <mark>limitující</mark> a právě ona rozhoduje, kolik produktu vznikne. Najdeš ji tak, že pro obě látky spočítáš $n/a$. <b>Menší číslo vyhrává.</b></p>

<div class="box analogy">
<p>Máš 10 krajíců, ale jen 3 plátky sýra. Bez ohledu na chleba uděláš jen <b>3 toasty</b>. Sýr je limitující, chleba přebývá.</p>
</div>

<div class="box warn">
<p>Nikdy neporovnávej přímo <b>gramy</b>. Poměr z rovnice platí jen pro moly (a u plynů za stejných podmínek také pro objemy).</p>
</div>`,
          problems: [
            {
              id: 'che-22',
              hint: p`Začni uhlíky a vodíky vpravo. Nakonec spočítej kyslíky a doplň je vlevo.`,
              text: p`Jaký koeficient bude mít kyslík po vyčíslení rovnice hoření propanu nejmenšími celými čísly? $\mathrm{C_3H_8 + \,?\,O_2 \to \,?\,CO_2 + \,?\,H_2O}$`,
              unit: '',
              answer: 5,
              solution: p`$\mathrm{C_3H_8 + 5\,O_2 \to 3\,CO_2 + 4\,H_2O}$. Vpravo je $3 \cdot 2 + 4 = 10$ atomů O, tedy 5 molekul $\mathrm{O_2}$.`,
            },
            {
              id: 'che-23',
              hint: p`Převeď 4 g vodíku na moly. Podle rovnice vznikne stejně molů vody.`,
              text: p`Kolik gramů vody vznikne dokonalým spálením 4 g vodíku? $\mathrm{2\,H_2 + O_2 \to 2\,H_2O}$ ($M(\mathrm{H_2}) = 2\ \mathrm{g/mol}$, $M(\mathrm{H_2O}) = 18\ \mathrm{g/mol}$)`,
              unit: 'g',
              answer: 36,
              solution: p`$n(\mathrm{H_2}) = \dfrac{4}{2} = 2\ \mathrm{mol}$, poměr je 2 : 2, tedy $n(\mathrm{H_2O}) = 2\ \mathrm{mol}$. $m = 2 \cdot 18\ \mathrm{g} = 36\ \mathrm{g}$.`,
            },
            {
              id: 'che-24',
              hint: p`Z 1 molu vápence vznikne 1 mol $\mathrm{CO_2}$. Objem plynu spočítáš pomocí $V_m = 22{,}4\ \mathrm{l/mol}$.`,
              text: p`Jaký objem oxidu uhličitého (při 0 °C a 101 325 Pa) vznikne tepelným rozkladem 50 g vápence? $\mathrm{CaCO_3 \to CaO + CO_2}$ ($M(\mathrm{CaCO_3}) = 100\ \mathrm{g/mol}$)`,
              unit: 'l',
              answer: 11.2,
              solution: p`$n = \dfrac{50}{100} = 0{,}5\ \mathrm{mol}$, $V = nV_m = 0{,}5 \cdot 22{,}4\ \mathrm{l} = 11{,}2\ \mathrm{l}$.`,
            },
            {
              id: 'che-25',
              hint: p`Zjisti, která látka je limitující. Porovnej $n/a$ pro vodík ($a = 2$) a kyslík ($a = 1$).`,
              text: p`V nádobě reaguje 10 g vodíku s 64 g kyslíku. Kolik gramů vody může nejvýš vzniknout? $\mathrm{2\,H_2 + O_2 \to 2\,H_2O}$ ($M$: $\mathrm{H_2}$ 2, $\mathrm{O_2}$ 32, $\mathrm{H_2O}$ 18 g/mol)`,
              unit: 'g',
              answer: 72,
              solution: p`$n(\mathrm{H_2})/2 = 5/2 = 2{,}5$ a $n(\mathrm{O_2})/1 = 2$. Limitující je kyslík. $n(\mathrm{H_2O}) = 2 \cdot 2 = 4\ \mathrm{mol}$, $m = 4 \cdot 18\ \mathrm{g} = 72\ \mathrm{g}$.`,
            },
          ],
        },
      ],
    },
    {
      id: 'reakce',
      name: 'Průběh chemických reakcí',
      year: 'obecná chemie',
      featuredFormula: '\\mathrm{pH} = -\\log c(\\mathrm{H_3O^+})',
      sections: [
        {
          diagram: 'heat',
          title: 'Termochemie',
          body: p`
<p>Při reakci se staré vazby trhají a nové vznikají. Trhání vazeb energii <b>spotřebuje</b>, vznik vazeb ji <b>uvolní</b>. Rozdíl poznáme jako <mark>reakční teplo</mark>.</p>

<div class="box def">
<ul>
  <li><b>Exotermická</b> reakce teplo <mark>uvolňuje</mark>: $\Delta H < 0$. Hoření, neutralizace, tuhnutí betonu.</li>
  <li><b>Endotermická</b> reakce teplo <mark>spotřebovává</mark>: $\Delta H > 0$. Rozklad vápence, fotosyntéza.</li>
</ul>
</div>

<div class="box warn">
<p><b>Znaménko píšeme z pohledu soustavy.</b> Uvolněné teplo ze soustavy <b>odchází</b>, proto má u exotermické reakce znaménko minus, i když nás hřeje.</p>
</div>

<div class="box analogy">
<p>Představ si energii soustavy jako <b>zůstatek na účtu</b>. Exotermická reakce posílá peníze okolí: okolí se ohřeje, ale na účtu ubylo, změna je záporná.</p>
</div>

<h3>Reakční teplo z tabulek</h3>
<p><b>Slučovací teplo</b> $\Delta H_{sl}$ patří vzniku 1 molu látky z prvků. <mark>Prvky ve své nejstálejší podobě mají slučovací teplo 0.</mark></p>

<div class="box formula" data-name="Reakční teplo ze slučovacích tepel">
$$\Delta H = \sum \Delta H_{sl}^{\text{prod}} - \sum \Delta H_{sl}^{\text{vých}}$$
<ul class="legend">
  <li>$\Delta H$ – reakční teplo [kJ/mol]</li>
  <li>prod – produkty, vých – výchozí látky</li>
  <li>Každé slučovací teplo vynásob koeficientem z rovnice.</li>
</ul>
</div>

<div class="box formula" data-name="Teplo pro dané množství">
$$Q = n \cdot |\Delta H|$$
<ul class="legend">
  <li>$Q$ – uvolněné nebo spotřebované teplo [kJ]</li>
  <li>$n$ – látkové množství látky, ke které se $\Delta H$ vztahuje [mol]</li>
</ul>
</div>

<h3>Dva termochemické zákony</h3>
<ul>
  <li><b>1. (Laplaceův–Lavoisierův):</b> obrácená reakce má stejně velké reakční teplo s <b>opačným znaménkem</b>.</li>
  <li><b>2. (Hessův):</b> reakční teplo <b>nezávisí na cestě</b>, jen na výchozích látkách a produktech. Tepla dílčích kroků se sčítají.</li>
</ul>

<div class="box analogy">
<p>Hessův zákon je jako <b>výstup na Sněžku</b>. Můžeš jít přímo nebo oklikou přes pět sedel, ale výškový rozdíl mezi startem a vrcholem bude vždy stejný.</p>
</div>`,
          problems: [
            {
              id: 'che-26',
              hint: p`Produkty minus výchozí látky. Slučovací teplo kyslíku je 0, u vody nezapomeň na koeficient 2.`,
              text: p`Vypočti reakční teplo hoření methanu $\mathrm{CH_4 + 2\,O_2 \to CO_2 + 2\,H_2O(l)}$. ($\Delta H_{sl}$: $\mathrm{CH_4}$ −75, $\mathrm{CO_2}$ −394, $\mathrm{H_2O(l)}$ −286 kJ/mol) Nezapomeň na znaménko.`,
              unit: 'kJ/mol',
              answer: -891,
              solution: p`$\Delta H = [-394 + 2 \cdot (-286)] - [-75 + 0] = -966 + 75 = -891\ \mathrm{kJ/mol}$. Reakce je exotermická.`,
            },
            {
              id: 'che-27',
              hint: p`Převeď hmotnost methanu na moly a vynásob teplem na 1 mol.`,
              text: p`Kolik tepla se uvolní spálením 32 g methanu? ($M = 16\ \mathrm{g/mol}$, $\Delta H = -891\ \mathrm{kJ/mol}$) Uveď kladnou hodnotu.`,
              unit: 'kJ',
              answer: 1782,
              solution: p`$n = \dfrac{32}{16} = 2\ \mathrm{mol}$, $Q = 2 \cdot 891\ \mathrm{kJ} = 1\,782\ \mathrm{kJ}$.`,
            },
            {
              id: 'che-28',
              hint: p`Obě reakce na sebe navazují a CO se vykrátí. Podle Hessova zákona tepla sečti.`,
              text: p`Uhlík hoří ve dvou krocích: $\mathrm{C + \tfrac12 O_2 \to CO}$ ($\Delta H_1 = -111\ \mathrm{kJ/mol}$) a $\mathrm{CO + \tfrac12 O_2 \to CO_2}$ ($\Delta H_2 = -283\ \mathrm{kJ/mol}$). Jaké je reakční teplo celkové reakce $\mathrm{C + O_2 \to CO_2}$? Nezapomeň na znaménko.`,
              unit: 'kJ/mol',
              answer: -394,
              solution: p`$\Delta H = \Delta H_1 + \Delta H_2 = -111 - 283 = -394\ \mathrm{kJ/mol}$.`,
            },
          ],
        },
        {
          diagram: 'balance',
          title: 'Rychlost reakce a rovnováha',
          body: p`
<p>Dvě různé otázky: <b>jak rychle</b> reakce běží (kinetika) a <b>kam až doběhne</b> (rovnováha). Rychlá reakce může skončit v půlce a pomalá může proběhnout skoro úplně.</p>

<h3>Rychlost reakce</h3>
<div class="box formula" data-name="Průměrná rychlost reakce">
$$v = \frac{|\Delta c|}{\nu\,\Delta t}$$
<ul class="legend">
  <li>$v$ – rychlost reakce [mol·l⁻¹·s⁻¹]</li>
  <li>$\Delta c$ – změna koncentrace sledované látky [mol/l]</li>
  <li>$\nu$ – koeficient této látky v rovnici</li>
  <li>$\Delta t$ – doba [s]</li>
</ul>
</div>

<p>Aby molekuly zreagovaly, musí se <mark>srazit dost prudce a ve správné poloze</mark>. Nejmenší potřebné energii říkáme <b>aktivační energie</b> $E_A$. Reakci proto urychlí:</p>
<ul>
  <li>vyšší <b>koncentrace</b> (víc srážek),</li>
  <li>vyšší <b>teplota</b> (o 10 °C obvykle 2× až 4× rychleji),</li>
  <li>větší <b>povrch</b> (prášek reaguje rychleji než kus),</li>
  <li><b>katalyzátor</b>, který otevře cestu s nižší $E_A$ a sám se nespotřebuje.</li>
</ul>

<div class="box analogy">
<p>Aktivační energie je <b>kopec</b> mezi dvěma údolími. Vyšší teplota dá víc lidem sílu ho přejít. Katalyzátor prorazí <b>tunel</b>, takže stačí mnohem méně síly.</p>
</div>

<h3>Chemická rovnováha</h3>
<p>Mnoho reakcí běží oběma směry zároveň. Když se rychlosti vyrovnají, koncentrace se přestanou měnit. Reakce ale <mark>neskončila</mark>, jen běží stejně rychle tam i zpátky.</p>

<div class="box formula" data-name="Rovnovážná konstanta">
$$K_c = \frac{[\mathrm{C}]^c\,[\mathrm{D}]^d}{[\mathrm{A}]^a\,[\mathrm{B}]^b}$$
<ul class="legend">
  <li>Pro reakci $a\mathrm{A} + b\mathrm{B} \rightleftharpoons c\mathrm{C} + d\mathrm{D}$. Produkty nahoře, výchozí látky dole.</li>
  <li>$[\mathrm{X}]$ – rovnovážná koncentrace [mol/l], koeficienty jsou <b>mocniny</b>.</li>
  <li>$K \gg 1$: převažují produkty. $K \ll 1$: převažují výchozí látky.</li>
  <li>Závisí <b>jen na teplotě</b>. Čisté pevné látky do ní nepíšeme.</li>
</ul>
</div>

<div class="box def">
<p><b>Le Chatelierův princip:</b> porušíš-li rovnováhu, soustava se posune tak, aby <mark>změnu zmírnila</mark>.</p>
<ul>
  <li>Přidáš výchozí látku → vznikne víc produktů.</li>
  <li>Zvýšíš tlak → posun na stranu s <b>méně molekulami plynu</b>.</li>
  <li>Zahřeješ → posun ve směru <b>endotermické</b> reakce.</li>
</ul>
</div>

<div class="box warn">
<p><b>Katalyzátor rovnováhu neposune.</b> Zrychlí stejně oba směry, takže se jen dřív ustaví.</p>
</div>`,
          problems: [
            {
              id: 'che-29',
              hint: p`Změnu koncentrace vyděl časem. Koeficient látky A je 1.`,
              text: p`Při reakci $\mathrm{A \to B}$ klesla koncentrace látky A během 20 s z 0,80 mol/l na 0,50 mol/l. Jaká byla průměrná rychlost reakce?`,
              unit: 'mol·l⁻¹·s⁻¹',
              answer: 0.015,
              solution: p`$v = \dfrac{0{,}80 - 0{,}50}{20} = \dfrac{0{,}30}{20} = 0{,}015\ \mathrm{mol\cdot l^{-1}\cdot s^{-1}}$.`,
            },
            {
              id: 'che-30',
              hint: p`Nahoru patří amoniak na druhou, dolů dusík krát vodík na třetí.`,
              text: p`Pro reakci $\mathrm{N_2 + 3\,H_2 \rightleftharpoons 2\,NH_3}$ jsou rovnovážné koncentrace $[\mathrm{N_2}] = 0{,}5$, $[\mathrm{H_2}] = 2$ a $[\mathrm{NH_3}] = 0{,}4\ \mathrm{mol/l}$. Vypočti číselnou hodnotu $K_c$.`,
              unit: '',
              answer: 0.04,
              solution: p`$K_c = \dfrac{[\mathrm{NH_3}]^2}{[\mathrm{N_2}][\mathrm{H_2}]^3} = \dfrac{0{,}4^2}{0{,}5 \cdot 2^3} = \dfrac{0{,}16}{4} = 0{,}04$.`,
            },
            {
              id: 'che-31',
              hint: p`Zvýšení o 30 °C jsou tři kroky po 10 °C. Každý krok rychlost znovu násobí.`,
              text: p`Při každém zahřátí o 10 °C se rychlost jisté reakce zdvojnásobí. Kolikrát vzroste, když teplotu zvýšíme z 20 °C na 50 °C?`,
              unit: '×',
              answer: 8,
              solution: p`Tři kroky po 10 °C: $2 \cdot 2 \cdot 2 = 2^3 = 8$krát.`,
            },
          ],
        },
        {
          diagram: 'ph',
          title: 'Kyseliny, zásady a pH',
          body: p`
<p>Podle <b>Brønstedovy teorie</b> je <b>kyselina</b> látka, která <mark>odevzdává proton</mark> $\mathrm{H^+}$, a <b>zásada</b> látka, která ho <mark>přijímá</mark>. Ve vodě se proton hned naváže na molekulu vody a vznikne <b>oxoniový kation</b> $\mathrm{H_3O^+}$.</p>

<div class="box analogy">
<p>Reakce kyseliny se zásadou je <b>přihrávka</b>. Kyselina míč (proton) hází, zásada ho chytá. Po přihrávce má míč druhý hráč a mohl by ho hodit zpátky. Proto mluvíme o <b>konjugovaných párech</b>, třeba $\mathrm{HCl/Cl^-}$.</p>
</div>

<h3>Stupnice pH</h3>
<p>Koncentrace $\mathrm{H_3O^+}$ se pohybují přes mnoho řádů. Logaritmus z nich udělá příjemná čísla od 0 do 14.</p>

<div class="box formula" data-name="Definice pH">
$$\mathrm{pH} = -\log c(\mathrm{H_3O^+})$$
<ul class="legend">
  <li>$c(\mathrm{H_3O^+})$ – koncentrace oxoniových kationtů, číselně v mol/l</li>
  <li>Opačně: $c(\mathrm{H_3O^+}) = 10^{-\mathrm{pH}}\ \mathrm{mol/l}$</li>
  <li>pH < 7 kyselé · pH = 7 neutrální · pH > 7 zásadité (při 25 °C)</li>
</ul>
</div>

<div class="box formula" data-name="Vztah pH a pOH">
$$\mathrm{pH} + \mathrm{pOH} = 14$$
<ul class="legend">
  <li>$\mathrm{pOH} = -\log c(\mathrm{OH^-})$</li>
  <li>Platí při 25 °C, protože iontový součin vody je $K_w = 10^{-14}$.</li>
</ul>
</div>

<div class="box warn">
<p><b>Změna o 1 je desetinásobek.</b> Roztok s pH 3 je <b>10×</b> kyselejší než roztok s pH 4 a <b>100×</b> kyselejší než s pH 5.</p>
</div>

<h3>Silné a slabé</h3>
<ul>
  <li><b>Silné kyseliny</b> ($\mathrm{HCl}$, $\mathrm{HNO_3}$, $\mathrm{H_2SO_4}$) se ve vodě rozštěpí prakticky úplně (sírová v prvním stupni). U $\mathrm{HCl}$ je tedy $c(\mathrm{H_3O^+}) = c(\mathrm{HCl})$.</li>
  <li><b>Slabé kyseliny</b> (octová, uhličitá) se štěpí jen z malé části, takže mají při stejné koncentraci vyšší pH.</li>
  <li><b>Silné zásady</b>: $\mathrm{NaOH}$, $\mathrm{KOH}$. <b>Slabá zásada</b>: $\mathrm{NH_3}$.</li>
</ul>

<div class="box tip">
<p><b>Silná není totéž co koncentrovaná.</b> Síla říká, jak ochotně látka odevzdá proton. Koncentrace říká, kolik jí v roztoku je.</p>
</div>

<h3>Neutralizace</h3>
<p>Kyselina a hydroxid spolu dají <b>sůl a vodu</b>. Podstata je vždy stejná: $\mathrm{H_3O^+ + OH^- \to 2\,H_2O}$. Využívá ji <b>titrace</b>, kterou zjistíme neznámou koncentraci.</p>

<div class="box formula" data-name="Titrace">
$$\frac{c_A V_A}{a} = \frac{c_B V_B}{b}$$
<ul class="legend">
  <li>A – kyselina, B – zásada, $a, b$ – jejich koeficienty v rovnici</li>
  <li>Pro $\mathrm{HCl + NaOH}$ je $a = b = 1$.</li>
</ul>
</div>`,
          problems: [
            {
              id: 'che-32',
              hint: p`HCl je silná kyselina, takže $c(\mathrm{H_3O^+}) = 0{,}01 = 10^{-2}\ \mathrm{mol/l}$.`,
              text: p`Jaké pH má roztok kyseliny chlorovodíkové o koncentraci 0,01 mol/l?`,
              unit: '',
              answer: 2,
              solution: p`$\mathrm{pH} = -\log 10^{-2} = 2$.`,
            },
            {
              id: 'che-33',
              hint: p`Nejdřív spočítej pOH z koncentrace $\mathrm{OH^-}$, potom ho odečti od 14.`,
              text: p`Jaké pH má roztok hydroxidu sodného o koncentraci 0,001 mol/l při 25 °C?`,
              unit: '',
              answer: 11,
              solution: p`$\mathrm{pOH} = -\log 10^{-3} = 3$, $\mathrm{pH} = 14 - 3 = 11$.`,
            },
            {
              id: 'che-34',
              hint: p`Použij opačný vztah $c = 10^{-\mathrm{pH}}$.`,
              text: p`Pomerančový džus má pH 3,5. Jaká je v něm koncentrace oxoniových kationtů?`,
              unit: 'mol/l',
              answer: 3.162e-4,
              solution: p`$c(\mathrm{H_3O^+}) = 10^{-3{,}5}\ \mathrm{mol/l} \approx 3{,}16\cdot10^{-4}\ \mathrm{mol/l}$.`,
            },
            {
              id: 'che-35',
              hint: p`Reagují v poměru 1 : 1, takže $c_AV_A = c_BV_B$.`,
              text: p`Na neutralizaci 20 ml kyseliny chlorovodíkové jsme spotřebovali 25 ml roztoku $\mathrm{NaOH}$ o koncentraci 0,1 mol/l. Jaká byla koncentrace kyseliny?`,
              unit: 'mol/l',
              answer: 0.125,
              solution: p`$c_A = \dfrac{c_BV_B}{V_A} = \dfrac{0{,}1 \cdot 25}{20}\ \mathrm{mol/l} = 0{,}125\ \mathrm{mol/l}$.`,
            },
          ],
        },
        {
          diagram: 'redox',
          title: 'Redoxní děje a elektrolýza',
          body: p`
<p>Rezavění, baterie v mobilu i dýchání mají společné jedno: <mark>elektrony přecházejí z jedné látky na druhou</mark>. Poznáš to podle změny oxidačních čísel.</p>

<div class="box def">
<ul>
  <li><b>Oxidace</b>: látka elektrony <mark>odevzdává</mark>, oxidační číslo <b>roste</b>. $\mathrm{Zn \to Zn^{2+} + 2\,e^-}$</li>
  <li><b>Redukce</b>: látka elektrony <mark>přijímá</mark>, oxidační číslo <b>klesá</b>. $\mathrm{Cu^{2+} + 2\,e^- \to Cu}$</li>
</ul>
<p>Obojí probíhá <b>vždy současně</b>. Co jeden odevzdá, druhý musí přijmout.</p>
</div>

<div class="box warn">
<p><b>Názvy činidel jsou opačně, než čekáš.</b> <b>Oxidační činidlo</b> oxiduje toho druhého, a samo se přitom <b>redukuje</b>. <b>Redukční činidlo</b> se samo <b>oxiduje</b>.</p>
</div>

<h3>Jak vyčíslit redoxní rovnici</h3>
<div class="box sum">
<ol>
  <li>Urči oxidační čísla a najdi atomy, u kterých se změnila.</li>
  <li>Zapiš, kolik elektronů každý odevzdá nebo přijme.</li>
  <li>Vynásob tak, aby se <b>počty elektronů rovnaly</b> (křížové pravidlo).</li>
  <li>Doplň zbylé látky a zkontroluj atomy i náboje.</li>
</ol>
</div>

<h3>Řada kovů</h3>
<p>Beketovova řada řadí kovy podle ochoty odevzdat elektrony:</p>
<p>$\mathrm{K,\ Ca,\ Na,\ Mg,\ Al,\ Zn,\ Fe,\ Sn,\ Pb,\ (H),\ Cu,\ Ag,\ Au}$</p>
<ul>
  <li>Kov <b>nalevo</b> vytěsní z roztoku soli kov, který stojí <b>napravo</b> od něj. Proto se železný hřebík v roztoku modré skalice pokryje mědí. (K, Ca a Na ale reagují rovnou s vodou.)</li>
  <li>Kovy nalevo od vodíku (<b>neušlechtilé</b>) uvolňují ze zředěných kyselin vodík. Měď, stříbro a zlato to nedokážou.</li>
</ul>

<div class="box analogy">
<p>Řada kovů je jako <b>židličková</b> o místo v roztoku. Zinek o něj stojí víc než měď, a tak měď „vyhodí“ z roztoku ven a sám zaujme její místo jako ion.</p>
</div>

<h3>Elektrolýza</h3>
<p>Když do roztoku nebo taveniny pustíš stejnosměrný proud, reakci <b>vynutíš</b>. Na <b>katodě</b> probíhá vždy redukce, na <b>anodě</b> vždy oxidace. Tak se vyrábí hliník, chlor nebo se pokovují předměty.</p>

<div class="box formula" data-name="Faradayův zákon elektrolýzy">
$$m = \frac{M\,I\,t}{z\,F}$$
<ul class="legend">
  <li>$m$ – hmotnost vyloučené látky [g]</li>
  <li>$M$ – molární hmotnost [g/mol]</li>
  <li>$I$ – proud [A], $t$ – čas [s]</li>
  <li>$z$ – počet elektronů potřebných na jednu částici ($\mathrm{Cu^{2+}}$: 2)</li>
  <li>$F = 96\,500\ \mathrm{C/mol}$ – Faradayova konstanta</li>
</ul>
</div>

<div class="box tip">
<p>Pomůcka: <b>k</b>atoda – redu<b>k</b>ce, <b>a</b>noda – oxid<b>a</b>ce. Platí v elektrolyzéru i v baterii.</p>
</div>`,
          problems: [
            {
              id: 'che-36',
              hint: p`Urči oxidační číslo železa v obou látkách a porovnej je.`,
              text: p`Kolik elektronů přijme jeden atom železa při výrobě železa z oxidu železitého? $\mathrm{Fe_2O_3 + 3\,CO \to 2\,Fe + 3\,CO_2}$`,
              unit: '',
              answer: 3,
              solution: p`Oxidační číslo klesá z III v $\mathrm{Fe_2O_3}$ na 0 v železe, tedy $\mathrm{Fe^{3+} + 3\,e^- \to Fe}$.`,
            },
            {
              id: 'che-37',
              hint: p`Hliník odevzdá 3 elektrony, měďnatý kation přijme 2. Najdi nejmenší společný násobek.`,
              text: p`Jaký koeficient bude mít $\mathrm{Cu^{2+}}$ po vyčíslení nejmenšími celými čísly? $\mathrm{?\,Al + \,?\,Cu^{2+} \to \,?\,Al^{3+} + \,?\,Cu}$`,
              unit: '',
              answer: 3,
              solution: p`Vyměňuje se 6 elektronů: $\mathrm{2\,Al + 3\,Cu^{2+} \to 2\,Al^{3+} + 3\,Cu}$. Náboje souhlasí, $3 \cdot 2 = 2 \cdot 3$.`,
            },
            {
              id: 'che-38',
              hint: p`Čas převeď na sekundy. Měďnatý kation potřebuje 2 elektrony, takže $z = 2$.`,
              text: p`Kolik gramů mědi se vyloučí z roztoku $\mathrm{CuSO_4}$ proudem 2 A za 1 hodinu? ($M(\mathrm{Cu}) = 63{,}5\ \mathrm{g/mol}$, $F = 96\,500\ \mathrm{C/mol}$)`,
              unit: 'g',
              answer: 2.369,
              solution: p`$m = \dfrac{MIt}{zF} = \dfrac{63{,}5 \cdot 2 \cdot 3\,600}{2 \cdot 96\,500}\ \mathrm{g} \approx 2{,}37\ \mathrm{g}$.`,
            },
          ],
        },
      ],
    },
  ],
};
