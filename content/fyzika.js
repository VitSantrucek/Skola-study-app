// Content for one subject. Add a topic = add an object to `topics`. Problem ids must be unique and never change (progress is stored by id).
// Constants used throughout: N_A = 6,022·10^23 mol⁻¹, R = 8,31 J·K⁻¹·mol⁻¹, k = 1,38·10⁻²³ J·K⁻¹, m_u = 1,66·10⁻²⁷ kg.
const p = String.raw;

export default {
  id: 'fyzika',
  name: 'Fyzika',
  topics: [
    {
      id: 'molekulova',
      name: 'Molekulová fyzika',
      year: 'sexta',
      sections: [
        {
          title: 'Částicová stavba látek, látkové množství',
          body: p`
<p>Látky se skládají z částic (atomů, molekul, iontů), které se <b>neustále neuspořádaně pohybují</b> (difuze, Brownův pohyb) a <b>působí na sebe silami</b> – na malé vzdálenosti odpudivými, na větší přitažlivými.</p>
<ul>
  <li><b>Atomová hmotnostní konstanta:</b> $m_u = 1{,}66\cdot10^{-27}\ \mathrm{kg}$ (1/12 hmotnosti atomu uhlíku ¹²C).</li>
  <li><b>Relativní atomová / molekulová hmotnost:</b> $A_r = \dfrac{m_a}{m_u}$, $M_r = \dfrac{m_m}{m_u}$ (bez jednotky, najdeš v tabulkách). Hmotnost jedné molekuly: $m_0 = M_r\, m_u$.</li>
  <li><b>Látkové množství:</b> $n = \dfrac{N}{N_A}$ [mol], kde $N_A = 6{,}022\cdot10^{23}\ \mathrm{mol^{-1}}$ je Avogadrova konstanta.</li>
  <li><b>Molární hmotnost:</b> $M_m = \dfrac{m}{n}$, číselně $M_m = M_r\ \mathrm{g\cdot mol^{-1}}$ (voda: $M_r = 18$, $M_m = 18\ \mathrm{g/mol} = 0{,}018\ \mathrm{kg/mol}$).</li>
</ul>
<p><b>Postup:</b> hmotnost → $n = m/M_m$ → počet částic $N = n N_A$. Pozor na gramy vs. kilogramy!</p>`,
          problems: [
            {
              id: 'mol-1',
              text: p`Kolik molekul je v 1 g vody? ($M_m = 18\ \mathrm{g/mol}$)`,
              unit: '',
              answer: 3.346e22,
              solution: p`$n = \dfrac{m}{M_m} = \dfrac{1}{18}\ \mathrm{mol} = 0{,}0556\ \mathrm{mol}$, $N = n N_A = 0{,}0556 \cdot 6{,}022\cdot10^{23} \approx 3{,}35\cdot10^{22}$.`,
            },
            {
              id: 'mol-2',
              text: p`Jaké látkové množství kyslíku $\mathrm{O_2}$ je v 0,5 kg kyslíku? ($M_r(\mathrm{O_2}) = 32$)`,
              unit: 'mol',
              answer: 15.625,
              solution: p`$M_m = 32\ \mathrm{g/mol}$, $n = \dfrac{500\ \mathrm{g}}{32\ \mathrm{g/mol}} \approx 15{,}6\ \mathrm{mol}$.`,
            },
            {
              id: 'mol-3',
              text: p`Jaká je hmotnost jedné molekuly oxidu uhličitého $\mathrm{CO_2}$? ($M_r = 44$)`,
              unit: 'kg',
              answer: 7.304e-26,
              solution: p`$m_0 = M_r\, m_u = 44 \cdot 1{,}66\cdot10^{-27}\ \mathrm{kg} \approx 7{,}30\cdot10^{-26}\ \mathrm{kg}$.`,
            },
            {
              id: 'mol-4',
              text: p`Kolik atomů je v 1 cm³ hliníku? ($\rho = 2\,700\ \mathrm{kg/m^3}$, $M_m = 27\ \mathrm{g/mol}$)`,
              unit: '',
              answer: 6.022e22,
              solution: p`$m = \rho V = 2{,}7\ \mathrm{g/cm^3} \cdot 1\ \mathrm{cm^3} = 2{,}7\ \mathrm{g}$, $n = \dfrac{2{,}7}{27} = 0{,}1\ \mathrm{mol}$, $N = 0{,}1 \cdot N_A \approx 6{,}02\cdot10^{22}$.`,
            },
          ],
        },
        {
          title: 'Ideální plyn, teplota a rychlost molekul',
          body: p`
<p><b>Ideální plyn:</b> rozměry molekul zanedbáváme, molekuly na sebe nepůsobí (kromě srážek), srážky jsou dokonale pružné. Skutečné plyny se tak chovají za nízkých tlaků a vysokých teplot.</p>
<ul>
  <li><b>Termodynamická teplota:</b> $T = t + 273{,}15$ [K], kde $t$ je ve °C. Rozdíl 1 K = rozdíl 1 °C.</li>
  <li><b>Střední kinetická energie molekuly:</b> $\bar E_k = \dfrac{3}{2} k T$, $k = 1{,}38\cdot10^{-23}\ \mathrm{J/K}$ (Boltzmannova konstanta). Závisí jen na teplotě!</li>
  <li><b>Střední kvadratická rychlost:</b> $v_k = \sqrt{\dfrac{3kT}{m_0}} = \sqrt{\dfrac{3RT}{M_m}}$, $R = k N_A = 8{,}31\ \mathrm{J\cdot K^{-1}\cdot mol^{-1}}$.</li>
  <li><b>Tlak plynu:</b> $p = \dfrac{1}{3} \dfrac{N}{V} m_0 v_k^2$.</li>
</ul>
<p><b>Pozor:</b> do $v_k = \sqrt{3RT/M_m}$ dosazuj $M_m$ v <b>kg/mol</b> a $T$ v <b>kelvinech</b>.</p>`,
          problems: [
            {
              id: 'mol-5',
              text: p`Převeďte teplotu $-73\ \mathrm{°C}$ na termodynamickou teplotu.`,
              unit: 'K',
              answer: 200.15,
              solution: p`$T = t + 273{,}15 = -73 + 273{,}15 = 200{,}15\ \mathrm{K}$.`,
            },
            {
              id: 'mol-6',
              text: p`Určete střední kvadratickou rychlost molekul dusíku $\mathrm{N_2}$ při teplotě 300 K. ($M_m = 28\ \mathrm{g/mol}$)`,
              unit: 'm/s',
              answer: 516.8,
              solution: p`$v_k = \sqrt{\dfrac{3RT}{M_m}} = \sqrt{\dfrac{3 \cdot 8{,}31 \cdot 300}{0{,}028}}\ \mathrm{m/s} \approx 517\ \mathrm{m/s}$.`,
            },
            {
              id: 'mol-7',
              text: p`Jaká je střední kinetická energie molekuly ideálního plynu při teplotě 0 °C?`,
              unit: 'J',
              answer: 5.654e-21,
              solution: p`$T = 273{,}15\ \mathrm{K}$, $\bar E_k = \dfrac{3}{2}kT = 1{,}5 \cdot 1{,}38\cdot10^{-23} \cdot 273{,}15\ \mathrm{J} \approx 5{,}65\cdot10^{-21}\ \mathrm{J}$.`,
            },
            {
              id: 'mol-8',
              text: p`Při jaké teplotě je střední kvadratická rychlost molekul vodíku $\mathrm{H_2}$ rovna 2 000 m/s? ($M_m = 2\ \mathrm{g/mol}$)`,
              unit: 'K',
              answer: 320.9,
              solution: p`Z $v_k^2 = \dfrac{3RT}{M_m}$: $T = \dfrac{v_k^2 M_m}{3R} = \dfrac{2000^2 \cdot 0{,}002}{3 \cdot 8{,}31}\ \mathrm{K} \approx 321\ \mathrm{K}$.`,
            },
          ],
        },
        {
          title: 'Stavová rovnice ideálního plynu',
          body: p`
<p>Stav plynu popisují <b>stavové veličiny</b> $p$, $V$, $T$ (a $n$ nebo $N$). Vztah mezi nimi:</p>
<p>$$pV = nRT$$ $$pV = NkT$$ $$pV = \frac{m}{M_m}RT$$</p>
<p>Pro plyn <b>stálé hmotnosti</b> (nic neuniká ani nepřibývá):</p>
<p>$$\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$$</p>
<ul>
  <li>Jednotky SI: $p$ v Pa, $V$ v m³ ($1\ \mathrm{l} = 1\ \mathrm{dm^3} = 10^{-3}\ \mathrm{m^3}$), $T$ v K.</li>
  <li>Normální podmínky: $p_n = 101\,325\ \mathrm{Pa}$, $T_n = 273{,}15\ \mathrm{K}$; 1 mol plynu pak zaujímá asi 22,4 l.</li>
  <li>V rovnici $\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$ se jednotky $p$ a $V$ zkrátí (stačí stejné na obou stranách), ale <b>teplota musí být v kelvinech</b>.</li>
</ul>`,
          problems: [
            {
              id: 'mol-9',
              text: p`Jaký objem zaujímají 2 mol ideálního plynu při teplotě 0 °C a tlaku 101 325 Pa?`,
              unit: 'l',
              answer: 44.8,
              solution: p`$V = \dfrac{nRT}{p} = \dfrac{2 \cdot 8{,}31 \cdot 273{,}15}{101\,325}\ \mathrm{m^3} \approx 0{,}0448\ \mathrm{m^3} = 44{,}8\ \mathrm{l}$.`,
            },
            {
              id: 'mol-10',
              text: p`V nádobě o objemu 10 l je 64 g kyslíku $\mathrm{O_2}$ o teplotě 27 °C. Jaký je jeho tlak? ($M_m = 32\ \mathrm{g/mol}$)`,
              unit: 'kPa',
              answer: 498.8,
              solution: p`$n = \dfrac{64}{32} = 2\ \mathrm{mol}$, $T = 300{,}15\ \mathrm{K}$, $V = 0{,}01\ \mathrm{m^3}$. $p = \dfrac{nRT}{V} = \dfrac{2 \cdot 8{,}31 \cdot 300{,}15}{0{,}01}\ \mathrm{Pa} \approx 4{,}99\cdot10^5\ \mathrm{Pa} \approx 499\ \mathrm{kPa}$.`,
            },
            {
              id: 'mol-11',
              text: p`Kolik molekul plynu je v 1 m³ při teplotě 20 °C a tlaku 100 kPa?`,
              unit: '',
              answer: 2.472e25,
              solution: p`$N = \dfrac{pV}{kT} = \dfrac{10^5 \cdot 1}{1{,}38\cdot10^{-23} \cdot 293{,}15} \approx 2{,}47\cdot10^{25}$.`,
            },
            {
              id: 'mol-12',
              text: p`Pneumatika má při 7 °C tlak 200 kPa. Po jízdě se vzduch v ní ohřál na 37 °C. Jaký je nyní tlak, jestliže se objem pneumatiky nezměnil?`,
              unit: 'kPa',
              answer: 221.4,
              solution: p`$V$ = konst.: $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$, $p_2 = p_1 \dfrac{T_2}{T_1} = 200 \cdot \dfrac{310{,}15}{280{,}15}\ \mathrm{kPa} \approx 221\ \mathrm{kPa}$.`,
            },
          ],
        },
        {
          title: 'Děje v ideálním plynu',
          body: p`
<p>Děje s plynem stálé hmotnosti, kdy se jedna stavová veličina nemění:</p>
<ul>
  <li><b>Izotermický</b> ($T$ = konst.) – Boylův–Mariottův zákon: $pV = \text{konst.}$, tj. $p_1V_1 = p_2V_2$. Graf v $pV$ diagramu: izoterma (hyperbola).</li>
  <li><b>Izobarický</b> ($p$ = konst.) – Gay-Lussacův zákon: $\dfrac{V}{T} = \text{konst.}$, tj. $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$.</li>
  <li><b>Izochorický</b> ($V$ = konst.) – Charlesův zákon: $\dfrac{p}{T} = \text{konst.}$, tj. $\dfrac{p_1}{T_1} = \dfrac{p_2}{T_2}$.</li>
  <li><b>Adiabatický</b> (bez výměny tepla s okolím): $pV^\kappa = \text{konst.}$, kde $\kappa = c_p/c_V > 1$ (Poissonův zákon). Při adiabatickém stlačení se plyn zahřívá (vznětový motor, hustilka).</li>
</ul>
<p><b>Tip:</b> nejdřív si napiš, co je konstantní, pak vyber zákon. Všechny tři první zákony jsou speciální případy $\frac{p_1V_1}{T_1} = \frac{p_2V_2}{T_2}$.</p>`,
          problems: [
            {
              id: 'mol-13',
              text: p`Plyn o objemu 6 l a tlaku 100 kPa byl izotermicky stlačen na objem 2 l. Jaký je jeho tlak?`,
              unit: 'kPa',
              answer: 300,
              solution: p`$p_1V_1 = p_2V_2$, $p_2 = p_1\dfrac{V_1}{V_2} = 100 \cdot \dfrac{6}{2}\ \mathrm{kPa} = 300\ \mathrm{kPa}$.`,
            },
            {
              id: 'mol-14',
              text: p`Plyn o objemu 3 l a teplotě 27 °C byl za stálého tlaku zahřát na 127 °C. Jaký je jeho objem?`,
              unit: 'l',
              answer: 4.0,
              solution: p`$\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$, $V_2 = V_1\dfrac{T_2}{T_1} = 3 \cdot \dfrac{400{,}15}{300{,}15}\ \mathrm{l} \approx 4{,}0\ \mathrm{l}$.`,
            },
            {
              id: 'mol-15',
              text: p`Ocelová láhev obsahuje plyn o tlaku 15 MPa při teplotě 20 °C. Při jaké teplotě by tlak dosáhl 16,5 MPa?`,
              unit: '°C',
              answer: 49.3,
              solution: p`$V$ = konst.: $T_2 = T_1\dfrac{p_2}{p_1} = 293{,}15 \cdot \dfrac{16{,}5}{15}\ \mathrm{K} \approx 322{,}5\ \mathrm{K}$, tj. $t_2 \approx 49{,}3\ \mathrm{°C}$.`,
            },
            {
              id: 'mol-16',
              text: p`Plyn má objem 10 l, tlak 100 kPa a teplotu 27 °C. Po stlačení na 5 l se ohřál na 77 °C. Jaký je jeho tlak?`,
              unit: 'kPa',
              answer: 233.3,
              solution: p`$\dfrac{p_1V_1}{T_1} = \dfrac{p_2V_2}{T_2}$, $p_2 = p_1\dfrac{V_1T_2}{V_2T_1} = 100 \cdot \dfrac{10 \cdot 350{,}15}{5 \cdot 300{,}15}\ \mathrm{kPa} \approx 233\ \mathrm{kPa}$.`,
            },
          ],
        },
      ],
    },
  ],
};
