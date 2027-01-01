// Clean, crisp inline SVG diagrams tailored for Android, Architecture, Flutter, Microservices & DSA
window.DIAGRAMS = {
  activity: {
    title: "Android Activity Lifecycle",
    svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8"/></marker>
      <marker id="ao" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b"/></marker></defs>
      <g font-size="11" font-weight="600" text-anchor="middle">
        <rect x="10" y="38" width="90" height="36" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="55" y="60" fill="#e0f2fe">onCreate()</text>
        <rect x="128" y="38" width="84" height="36" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="170" y="60" fill="#e0f2fe">onStart()</text>
        <rect x="240" y="38" width="92" height="36" rx="8" fill="#14532d" stroke="#22c55e"/><text x="286" y="60" fill="#dcfce7">onResume()</text>
        <rect x="360" y="38" width="92" height="36" rx="8" fill="#14532d" stroke="#22c55e"/><text x="406" y="55" fill="#86efac">RUNNING</text><text x="406" y="68" fill="#bbf7d0" font-size="9">Interactive UI</text>
        <rect x="480" y="38" width="84" height="36" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="522" y="60" fill="#fef3c7">onPause()</text>
        <rect x="592" y="38" width="76" height="36" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="630" y="60" fill="#fef3c7">onStop()</text>
        <rect x="678" y="102" width="74" height="34" rx="8" fill="#450a0a" stroke="#ef4444"/><text x="715" y="123" fill="#fee2e2">onDestroy()</text>
        <rect x="286" y="104" width="106" height="32" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="339" y="124" fill="#bae6fd">onRestart()</text>
      </g>
      <g fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#ar)">
        <line x1="100" y1="56" x2="125" y2="56"/><line x1="212" y1="56" x2="237" y2="56"/><line x1="332" y1="56" x2="357" y2="56"/>
        <line x1="452" y1="56" x2="477" y2="56"/><line x1="564" y1="56" x2="589" y2="56"/>
        <path d="M630,74 L630,119 L675,119"/>
      </g>
      <g fill="none" stroke="#f59e0b" stroke-width="1.7" stroke-dasharray="4,3" marker-end="url(#ao)">
        <path d="M522,38 Q404,4 286,36"/>
        <path d="M610,74 L610,120 L395,120"/>
        <path d="M286,120 L170,120 L170,77"/>
      </g>
      <g font-size="9" fill="#fbbf24" text-anchor="middle">
        <text x="404" y="17">Return to foreground</text>
        <text x="502" y="114">Back from background</text>
      </g>
    </svg>`
  },
  fragment: {
    title: "Fragment Dual Lifecycle (Instance vs View)",
    svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="fa" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8"/></marker></defs>
      <rect x="8" y="8" width="744" height="58" rx="10" fill="#0f172a" stroke="#6366f1" stroke-dasharray="5,3"/>
      <text x="20" y="25" font-size="10" fill="#a5b4fc" font-weight="700">FRAGMENT INSTANCE LIFECYCLE (Survives Back Stack)</text>
      <g font-size="10.5" font-weight="600" text-anchor="middle">
        <rect x="20" y="33" width="110" height="26" rx="6" fill="#312e81" stroke="#818cf8"/><text x="75" y="50" fill="#e0e7ff">onAttach()</text>
        <rect x="170" y="33" width="110" height="26" rx="6" fill="#312e81" stroke="#818cf8"/><text x="225" y="50" fill="#e0e7ff">onCreate()</text>
        <rect x="470" y="33" width="110" height="26" rx="6" fill="#450a0a" stroke="#ef4444"/><text x="525" y="50" fill="#fee2e2">onDestroy()</text>
        <rect x="620" y="33" width="110" height="26" rx="6" fill="#450a0a" stroke="#ef4444"/><text x="675" y="50" fill="#fee2e2">onDetach()</text>
      </g>
      <rect x="70" y="78" width="620" height="68" rx="10" fill="#0f172a" stroke="#22c55e"/>
      <text x="84" y="95" font-size="10" fill="#86efac" font-weight="700">VIEW LIFECYCLE (viewLifecycleOwner — Destroyed on Back Stack! Null _binding here)</text>
      <g font-size="9.5" font-weight="600" text-anchor="middle">
        <rect x="84" y="106" width="96" height="28" rx="6" fill="#14532d" stroke="#22c55e"/><text x="132" y="124" fill="#dcfce7">onCreateView</text>
        <rect x="192" y="106" width="96" height="28" rx="6" fill="#14532d" stroke="#22c55e"/><text x="240" y="124" fill="#dcfce7">onViewCreated</text>
        <rect x="300" y="106" width="84" height="28" rx="6" fill="#1e3a5f" stroke="#38bdf8"/><text x="342" y="124" fill="#e0f2fe">onStart/Resume</text>
        <rect x="396" y="106" width="84" height="28" rx="6" fill="#451a03" stroke="#f59e0b"/><text x="438" y="124" fill="#fef3c7">onPause/Stop</text>
        <rect x="492" y="106" width="112" height="28" rx="6" fill="#450a0a" stroke="#ef4444"/><text x="548" y="124" fill="#fee2e2">onDestroyView()</text>
        <rect x="614" y="106" width="66" height="28" rx="6" fill="#1e293b" stroke="#94a3b8"/><text x="647" y="124" fill="#cbd5e1">BackStack</text>
      </g>
      <g stroke="#38bdf8" stroke-width="1.5" marker-end="url(#fa)">
        <line x1="130" y1="46" x2="167" y2="46"/><line x1="580" y1="46" x2="617" y2="46"/>
        <line x1="180" y1="120" x2="190" y2="120"/><line x1="288" y1="120" x2="298" y2="120"/>
        <line x1="384" y1="120" x2="394" y2="120"/><line x1="480" y1="120" x2="490" y2="120"/>
      </g>
    </svg>`
  },
  viewmodel: {
    title: "ViewModel: Screen Rotation vs Process Death",
    svg: `<svg viewBox="0 0 760 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g font-size="11" text-anchor="middle" font-weight="600">
        <rect x="14" y="16" width="150" height="44" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="89" y="35" fill="#e0f2fe">Activity (Portrait)</text><text x="89" y="50" fill="#93c5fd" font-size="9">Destroyed on rotation</text>
        <rect x="200" y="16" width="150" height="44" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="275" y="35" fill="#fef3c7">Rotation / Config</text><text x="275" y="50" fill="#fde68a" font-size="9">ViewModelStore kept!</text>
        <rect x="386" y="16" width="160" height="44" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="466" y="35" fill="#e0f2fe">Activity (Landscape)</text><text x="466" y="50" fill="#93c5fd" font-size="9">Same ViewModel reattached</text>
        <rect x="580" y="16" width="166" height="44" rx="8" fill="#450a0a" stroke="#ef4444"/><text x="663" y="35" fill="#fee2e2">Process Death (OS Kill)</text><text x="663" y="50" fill="#fca5a5" font-size="9">RAM + ViewModel WIPED!</text>
        <rect x="14" y="84" width="532" height="44" rx="8" fill="#14532d" stroke="#22c55e"/><text x="280" y="103" fill="#dcfce7">ViewModel (Survives Rotation via NonConfigurationInstances)</text><text x="280" y="118" fill="#86efac" font-size="9.5">onCleared() runs ONLY when Activity finishes / Fragment popped permanently</text>
        <rect x="580" y="84" width="166" height="44" rx="8" fill="#312e81" stroke="#818cf8"/><text x="663" y="103" fill="#e0e7ff">SavedStateHandle</text><text x="663" y="118" fill="#c7d2fe" font-size="9">+ Room DB (Restores!)</text>
      </g>
    </svg>`
  },
  mvvm: {
    title: "MVVM Architecture Data Flow",
    svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="ma" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8"/></marker>
      <marker id="mg" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#22c55e"/></marker></defs>
      <g font-size="11.5" font-weight="700" text-anchor="middle">
        <rect x="20" y="45" width="155" height="65" rx="10" fill="#1e3a5f" stroke="#38bdf8"/><text x="97" y="72" fill="#e0f2fe">VIEW</text><text x="97" y="90" fill="#93c5fd" font-size="9.5" font-weight="400">Compose / Fragment</text>
        <rect x="235" y="45" width="165" height="65" rx="10" fill="#312e81" stroke="#818cf8"/><text x="317" y="72" fill="#e0e7ff">ViewModel</text><text x="317" y="90" fill="#c7d2fe" font-size="9.5" font-weight="400">StateFlow &amp; viewModelScope</text>
        <rect x="460" y="45" width="145" height="65" rx="10" fill="#14532d" stroke="#22c55e"/><text x="532" y="72" fill="#dcfce7">Repository</text><text x="532" y="90" fill="#86efac" font-size="9.5" font-weight="400">Single Source of Truth</text>
        <rect x="645" y="18" width="102" height="46" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="696" y="39" fill="#fef3c7" font-size="11">Room DB</text><text x="696" y="54" fill="#fde68a" font-size="8.5" font-weight="400">Local Cache</text>
        <rect x="645" y="88" width="102" height="46" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="696" y="109" fill="#fef3c7" font-size="11">Retrofit API</text><text x="696" y="124" fill="#fde68a" font-size="8.5" font-weight="400">Remote Server</text>
      </g>
      <g fill="none" stroke-width="2">
        <line x1="175" y1="64" x2="232" y2="64" stroke="#38bdf8" marker-end="url(#ma)"/>
        <line x1="235" y1="92" x2="178" y2="92" stroke="#22c55e" marker-end="url(#mg)"/>
        <line x1="400" y1="64" x2="457" y2="64" stroke="#38bdf8" marker-end="url(#ma)"/>
        <line x1="460" y1="92" x2="403" y2="92" stroke="#22c55e" marker-end="url(#mg)"/>
        <path d="M605,64 L642,41" stroke="#38bdf8" marker-end="url(#ma)"/>
        <path d="M605,92 L642,111" stroke="#38bdf8" marker-end="url(#ma)"/>
      </g>
      <g font-size="9" text-anchor="middle">
        <text x="205" y="57" fill="#7dd3fc">Events</text><text x="205" y="106" fill="#86efac">StateFlow</text>
        <text x="430" y="57" fill="#7dd3fc">suspend</text><text x="430" y="106" fill="#86efac">Flow&lt;T&gt;</text>
      </g>
    </svg>`
  },
  coroutines: {
    title: "Job vs SupervisorJob (Failure Propagation)",
    svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g font-size="11" font-weight="700" text-anchor="middle">
        <rect x="14" y="10" width="352" height="135" rx="10" fill="#1e1b2e" stroke="#ef4444"/>
        <text x="190" y="30" fill="#fca5a5">Regular Job / coroutineScope</text>
        <rect x="120" y="42" width="140" height="28" rx="6" fill="#450a0a" stroke="#ef4444"/><text x="190" y="60" fill="#fee2e2">Parent CANCELLED!</text>
        <rect x="34" y="96" width="128" height="32" rx="6" fill="#7f1d1d" stroke="#ef4444"/><text x="98" y="116" fill="#fee2e2">Child A (THROWS)</text>
        <rect x="210" y="96" width="136" height="32" rx="6" fill="#450a0a" stroke="#ef4444"/><text x="278" y="116" fill="#fca5a5">Child B (CANCELLED)</text>
        <line x1="155" y1="70" x2="105" y2="96" stroke="#ef4444" stroke-width="2"/>
        <line x1="225" y1="70" x2="275" y2="96" stroke="#ef4444" stroke-width="2"/>

        <rect x="394" y="10" width="352" height="135" rx="10" fill="#0f2419" stroke="#22c55e"/>
        <text x="570" y="30" fill="#86efac">SupervisorJob / supervisorScope</text>
        <rect x="500" y="42" width="140" height="28" rx="6" fill="#14532d" stroke="#22c55e"/><text x="570" y="60" fill="#dcfce7">Parent STAYS ALIVE</text>
        <rect x="414" y="96" width="128" height="32" rx="6" fill="#7f1d1d" stroke="#ef4444"/><text x="478" y="116" fill="#fee2e2">Child A (THROWS)</text>
        <rect x="590" y="96" width="136" height="32" rx="6" fill="#14532d" stroke="#22c55e"/><text x="658" y="116" fill="#86efac">Child B (CONTINUES ✓)</text>
        <line x1="535" y1="70" x2="485" y2="96" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3"/>
        <line x1="605" y1="70" x2="655" y2="96" stroke="#22c55e" stroke-width="2"/>
      </g>
    </svg>`
  },
  flow: {
    title: "LiveData vs StateFlow vs SharedFlow",
    svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g font-size="11" text-anchor="middle">
        <rect x="14" y="16" width="228" height="102" rx="10" fill="#1e293b" stroke="#94a3b8"/>
        <text x="128" y="40" fill="#e2e8f0" font-weight="700">LiveData (Legacy)</text>
        <text x="128" y="62" fill="#cbd5e1">Lifecycle-aware automatically</text>
        <text x="128" y="80" fill="#cbd5e1">Main-thread &amp; Android only</text>
        <text x="128" y="100" fill="#94a3b8" font-size="9.5">Limited operators</text>

        <rect x="266" y="16" width="228" height="102" rx="10" fill="#1e3a5f" stroke="#38bdf8"/>
        <text x="380" y="40" fill="#bae6fd" font-weight="700">StateFlow (UI State ★)</text>
        <text x="380" y="62" fill="#e0f2fe">Initial value + replay = 1</text>
        <text x="380" y="80" fill="#e0f2fe">Pure Kotlin + Conflated</text>
        <text x="380" y="100" fill="#7dd3fc" font-size="9.5">Use collectAsStateWithLifecycle()</text>

        <rect x="518" y="16" width="228" height="102" rx="10" fill="#312e81" stroke="#818cf8"/>
        <text x="632" y="40" fill="#c7d2fe" font-weight="700">SharedFlow (Events ★)</text>
        <text x="632" y="62" fill="#e0e7ff">No initial value; custom replay</text>
        <text x="632" y="80" fill="#e0e7ff">Broadcasts to many collectors</text>
        <text x="632" y="100" fill="#a5b4fc" font-size="9.5">Good for toast / nav events</text>
      </g>
    </svg>`
  },
  hilt: {
    title: "Hilt Component Hierarchy (Lifetimes)",
    svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="ha" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#818cf8"/></marker></defs>
      <g font-size="10.5" font-weight="600" text-anchor="middle">
        <rect x="14" y="55" width="128" height="44" rx="8" fill="#312e81" stroke="#818cf8"/><text x="78" y="74" fill="#e0e7ff">SingletonComponent</text><text x="78" y="89" fill="#c7d2fe" font-size="8.5">@Singleton (App)</text>
        <rect x="172" y="55" width="150" height="44" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="247" y="74" fill="#e0f2fe">ActivityRetainedComponent</text><text x="247" y="89" fill="#7dd3fc" font-size="8.5">Survives Rotation</text>
        <rect x="358" y="16" width="144" height="40" rx="8" fill="#14532d" stroke="#22c55e"/><text x="430" y="34" fill="#dcfce7">ViewModelComponent</text><text x="430" y="48" fill="#86efac" font-size="8.5">@ViewModelScoped</text>
        <rect x="358" y="92" width="144" height="40" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="430" y="110" fill="#fef3c7">ActivityComponent</text><text x="430" y="124" fill="#fde68a" font-size="8.5">@ActivityScoped</text>
        <rect x="530" y="92" width="110" height="40" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="585" y="110" fill="#fef3c7">FragmentComp.</text><text x="585" y="124" fill="#fde68a" font-size="8.5">@FragmentScoped</text>
        <rect x="662" y="92" width="84" height="40" rx="8" fill="#1e293b" stroke="#94a3b8"/><text x="704" y="110" fill="#e2e8f0">ViewComp.</text><text x="704" y="124" fill="#cbd5e1" font-size="8.5">@ViewScoped</text>
      </g>
      <g fill="none" stroke="#818cf8" stroke-width="2" marker-end="url(#ha)">
        <line x1="142" y1="77" x2="169" y2="77"/>
        <path d="M322,68 L355,36"/><path d="M322,86 L355,112"/>
        <line x1="502" y1="112" x2="527" y2="112"/><line x1="640" y1="112" x2="659" y2="112"/>
      </g>
    </svg>`
  },
  retrofit: {
    title: "Retrofit + OkHttp + Token Refresh (401 Authenticator)",
    svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="ra" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8"/></marker></defs>
      <g font-size="10.5" font-weight="600" text-anchor="middle">
        <rect x="14" y="42" width="124" height="48" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="76" y="63" fill="#e0f2fe">Retrofit Interface</text><text x="76" y="78" fill="#93c5fd" font-size="8.5">Dynamic Proxy</text>
        <rect x="170" y="42" width="136" height="48" rx="8" fill="#312e81" stroke="#818cf8"/><text x="238" y="63" fill="#e0e7ff">OkHttp Interceptor</text><text x="238" y="78" fill="#c7d2fe" font-size="8.5">Bearer Token + Log</text>
        <rect x="338" y="42" width="122" height="48" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="399" y="63" fill="#fef3c7">REST Server</text><text x="399" y="78" fill="#fde68a" font-size="8.5">JSON / 401 / 200</text>
        <rect x="492" y="42" width="124" height="48" rx="8" fill="#14532d" stroke="#22c55e"/><text x="554" y="63" fill="#dcfce7">ConverterFactory</text><text x="554" y="78" fill="#86efac" font-size="8.5">Moshi / Kotlinx</text>
        <rect x="646" y="42" width="100" height="48" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="696" y="63" fill="#e0f2fe">Sealed Result</text><text x="696" y="78" fill="#93c5fd" font-size="8.5">Ok / Err</text>
        <rect x="248" y="102" width="210" height="26" rx="6" fill="#450a0a" stroke="#ef4444"/><text x="353" y="119" fill="#fee2e2" font-size="9.5">401 → Authenticator (Mutex refresh &amp; retry)</text>
      </g>
      <g fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#ra)">
        <line x1="138" y1="66" x2="167" y2="66"/><line x1="306" y1="66" x2="335" y2="66"/>
        <line x1="460" y1="66" x2="489" y2="66"/><line x1="616" y1="66" x2="643" y2="66"/>
      </g>
    </svg>`
  },
  room: {
    title: "Room + Single Source of Truth + Offline-First Outbox",
    svg: `<svg viewBox="0 0 760 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="rma" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#22c55e"/></marker></defs>
      <g font-size="10.5" font-weight="600" text-anchor="middle">
        <rect x="14" y="45" width="128" height="58" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="78" y="71" fill="#e0f2fe">Compose UI</text><text x="78" y="88" fill="#93c5fd" font-size="8.5">Instant Offline Read</text>
        <rect x="176" y="45" width="160" height="58" rx="8" fill="#14532d" stroke="#22c55e"/><text x="256" y="68" fill="#dcfce7">Room DB (SSoT)</text><text x="256" y="83" fill="#86efac" font-size="8.5">@Entity • @Dao • @Database</text><text x="256" y="96" fill="#bbf7d0" font-size="8">Outbox: PENDING/SYNCED</text>
        <rect x="372" y="45" width="165" height="58" rx="8" fill="#312e81" stroke="#818cf8"/><text x="454" y="68" fill="#e0e7ff">WorkManager Queue</text><text x="454" y="83" fill="#c7d2fe" font-size="8.5">Network Constraint</text><text x="454" y="96" fill="#a5b4fc" font-size="8">Backoff + UUID Key</text>
        <rect x="574" y="45" width="170" height="58" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="659" y="68" fill="#fef3c7">Backend REST API</text><text x="659" y="83" fill="#fde68a" font-size="8.5">Idempotency Check</text><text x="659" y="96" fill="#fcd34d" font-size="8">409 Conflict / 200 OK</text>
      </g>
      <g fill="none" stroke="#22c55e" stroke-width="2" marker-end="url(#rma)">
        <line x1="176" y1="64" x2="145" y2="64"/>
        <line x1="142" y1="86" x2="173" y2="86"/>
        <line x1="336" y1="74" x2="369" y2="74"/>
        <line x1="537" y1="74" x2="571" y2="74"/>
      </g>
      <text x="159" y="57" font-size="8.5" fill="#86efac" text-anchor="middle">Flow</text>
      <text x="159" y="100" font-size="8.5" fill="#7dd3fc" text-anchor="middle">Write</text>
      <text x="380" y="132" font-size="10" fill="#94a3b8" text-anchor="middle">UI ALWAYS reads Room (never raw network response) → Zero stale screen glitches!</text>
    </svg>`
  },
  dispatchers: {
    title: "Kotlin Coroutine Dispatchers",
    svg: `<svg viewBox="0 0 760 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g font-size="11" text-anchor="middle">
        <rect x="12" y="16" width="175" height="86" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="99" y="42" fill="#bae6fd" font-weight="700">Dispatchers.Main</text><text x="99" y="64" fill="#e0f2fe">UI Thread Only</text><text x="99" y="82" fill="#93c5fd" font-size="9">Views, State, Animations</text>
        <rect x="199" y="16" width="175" height="86" rx="8" fill="#14532d" stroke="#22c55e"/><text x="286" y="42" fill="#86efac" font-weight="700">Dispatchers.IO</text><text x="286" y="64" fill="#dcfce7">Elastic Pool (~64 threads)</text><text x="286" y="82" fill="#bbf7d0" font-size="9">Retrofit, Room, Files</text>
        <rect x="386" y="16" width="175" height="86" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="473" y="42" fill="#fde68a" font-weight="700">Dispatchers.Default</text><text x="473" y="64" fill="#fef3c7">CPU Cores Pool</text><text x="473" y="82" fill="#fcd34d" font-size="9">Sorting, JSON, Crypto</text>
        <rect x="573" y="16" width="175" height="86" rx="8" fill="#1e293b" stroke="#94a3b8"/><text x="660" y="42" fill="#cbd5e1" font-weight="700">Dispatchers.Unconfined</text><text x="660" y="64" fill="#e2e8f0">Caller Thread (jumps)</text><text x="660" y="82" fill="#94a3b8" font-size="9">Avoid in prod (tests only)</text>
      </g>
    </svg>`
  },
  clean: {
    title: "Clean Architecture — Inward Dependency Rule",
    svg: `<svg viewBox="0 0 760 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="ca" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b"/></marker></defs>
      <g font-size="11.5" font-weight="700" text-anchor="middle">
        <rect x="20" y="28" width="190" height="88" rx="12" fill="#1e3a5f" stroke="#38bdf8"/>
        <text x="115" y="58" fill="#bae6fd">PRESENTATION</text><text x="115" y="78" fill="#e0f2fe" font-size="9.5" font-weight="400">Compose / Fragment</text><text x="115" y="95" fill="#93c5fd" font-size="9.5" font-weight="400">ViewModel + UiState</text>

        <rect x="285" y="18" width="190" height="108" rx="12" fill="#14532d" stroke="#22c55e" stroke-width="2.5"/>
        <text x="380" y="48" fill="#86efac">DOMAIN (Pure Kotlin)</text><text x="380" y="69" fill="#dcfce7" font-size="9.5" font-weight="400">Entities / Models</text><text x="380" y="86" fill="#dcfce7" font-size="9.5" font-weight="400">UseCases (Business Rules)</text><text x="380" y="103" fill="#bbf7d0" font-size="9.5" font-weight="400">Repository Interfaces</text>

        <rect x="550" y="28" width="190" height="88" rx="12" fill="#312e81" stroke="#818cf8"/>
        <text x="645" y="58" fill="#c7d2fe">DATA LAYER</text><text x="645" y="78" fill="#e0e7ff" font-size="9.5" font-weight="400">RepositoryImpl + Mappers</text><text x="645" y="95" fill="#a5b4fc" font-size="9.5" font-weight="400">Room DB + Retrofit API</text>
      </g>
      <line x1="210" y1="72" x2="281" y2="72" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#ca)"/>
      <line x1="550" y1="72" x2="479" y2="72" stroke="#f59e0b" stroke-width="2.5" marker-end="url(#ca)"/>
      <text x="247" y="62" font-size="9" fill="#fbbf24" text-anchor="middle">depends on</text>
      <text x="513" y="62" font-size="9" fill="#fbbf24" text-anchor="middle">depends on</text>
      <text x="380" y="146" font-size="10" fill="#86efac" text-anchor="middle">Domain depends on NOTHING (Zero Android SDK imports = fast pure JUnit tests!)</text>
    </svg>`
  },
  udf: {
    title: "Unidirectional Data Flow (UDF) Cycle",
    svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="ua" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#38bdf8"/></marker>
      <marker id="ug" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#22c55e"/></marker></defs>
      <g font-size="12" font-weight="700" text-anchor="middle">
        <rect x="40" y="42" width="190" height="54" rx="10" fill="#312e81" stroke="#818cf8"/><text x="135" y="66" fill="#e0e7ff">ViewModel (State)</text><text x="135" y="83" fill="#c7d2fe" font-size="9" font-weight="400">Single Owner of StateFlow</text>
        <rect x="290" y="42" width="180" height="54" rx="10" fill="#1e3a5f" stroke="#38bdf8"/><text x="380" y="66" fill="#e0f2fe">Compose UI</text><text x="380" y="83" fill="#93c5fd" font-size="9" font-weight="400">Pure Renderer</text>
        <rect x="530" y="42" width="190" height="54" rx="10" fill="#451a03" stroke="#f59e0b"/><text x="625" y="66" fill="#fef3c7">User Event</text><text x="625" y="83" fill="#fde68a" font-size="9" font-weight="400">Click / Type / Refresh</text>
      </g>
      <line x1="230" y1="69" x2="287" y2="69" stroke="#22c55e" stroke-width="2.5" marker-end="url(#ug)"/>
      <line x1="470" y1="69" x2="527" y2="69" stroke="#38bdf8" stroke-width="2.5" marker-end="url(#ua)"/>
      <path d="M625,96 Q380,138 135,99" fill="none" stroke="#f59e0b" stroke-width="2.2" marker-end="url(#ua)"/>
      <text x="259" y="59" font-size="9" fill="#86efac" text-anchor="middle">State ↓</text>
      <text x="499" y="59" font-size="9" fill="#7dd3fc" text-anchor="middle">Action</text>
      <text x="380" y="128" font-size="9.5" fill="#fbbf24" text-anchor="middle">Event ↑ updates State → triggers Recomposition</text>
    </svg>`
  },
  hoisting: {
    title: "State Hoisting (Stateful Parent → Stateless Child)",
    svg: `<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="hoa" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#22c55e"/></marker></defs>
      <g font-size="11.5" font-weight="700" text-anchor="middle">
        <rect x="60" y="34" width="250" height="64" rx="10" fill="#14532d" stroke="#22c55e"/>
        <text x="185" y="60" fill="#dcfce7">Stateful Parent (NameScreen)</text>
        <text x="185" y="79" fill="#86efac" font-size="9.5" font-weight="400">Owns: var name by rememberSaveable</text>
        <rect x="450" y="34" width="250" height="64" rx="10" fill="#1e3a5f" stroke="#38bdf8"/>
        <text x="575" y="60" fill="#e0f2fe">Stateless Child (NameInput)</text>
        <text x="575" y="79" fill="#93c5fd" font-size="9.5" font-weight="400">Reusable • Testable • Previewable</text>
      </g>
      <line x1="310" y1="53" x2="447" y2="53" stroke="#22c55e" stroke-width="2.2" marker-end="url(#hoa)"/>
      <line x1="450" y1="80" x2="313" y2="80" stroke="#38bdf8" stroke-width="2.2" marker-end="url(#hoa)"/>
      <text x="380" y="45" font-size="9.5" fill="#86efac" text-anchor="middle">value: String  (State down)</text>
      <text x="380" y="96" font-size="9.5" fill="#7dd3fc" text-anchor="middle">onValueChange: (String) -&gt; Unit (Event up)</text>
    </svg>`
  },
  flutter: {
    title: "Flutter 3-Tree Rendering Pipeline & Native Bridge",
    svg: `<svg viewBox="0 0 760 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="fla" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8"/></marker></defs>
      <g font-size="11" font-weight="700" text-anchor="middle">
        <rect x="14" y="34" width="150" height="58" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="89" y="59" fill="#bae6fd">Widget Tree</text><text x="89" y="76" fill="#93c5fd" font-size="9" font-weight="400">Immutable Blueprint</text>
        <rect x="196" y="34" width="150" height="58" rx="8" fill="#312e81" stroke="#818cf8"/><text x="271" y="59" fill="#c7d2fe">Element Tree</text><text x="271" y="76" fill="#a5b4fc" font-size="9" font-weight="400">Lifecycle &amp; State</text>
        <rect x="378" y="34" width="158" height="58" rx="8" fill="#14532d" stroke="#22c55e"/><text x="457" y="59" fill="#dcfce7">RenderObject Tree</text><text x="457" y="76" fill="#86efac" font-size="9" font-weight="400">Layout + Paint</text>
        <rect x="568" y="34" width="178" height="58" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="657" y="59" fill="#fef3c7">Impeller / Embedder</text><text x="657" y="76" fill="#fde68a" font-size="9" font-weight="400">AOT Shaders • Pigeon</text>
      </g>
      <g fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#fla)">
        <line x1="164" y1="63" x2="193" y2="63"/><line x1="346" y1="63" x2="375" y2="63"/><line x1="536" y1="63" x2="565" y2="63"/>
      </g>
      <text x="380" y="118" font-size="9.5" fill="#94a3b8" text-anchor="middle">Native Android bridges (WorkManager, Play Integrity, Camera) via MethodChannel / EventChannel / Pigeon</text>
    </svg>`
  },
  lru: {
    title: "LRU Cache = HashMap O(1) + Doubly Linked List O(1)",
    svg: `<svg viewBox="0 0 760 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <g font-size="10.5" font-weight="600" text-anchor="middle">
        <rect x="14" y="20" width="180" height="78" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="104" y="42" fill="#bae6fd">HashMap&lt;K, Node&gt;</text><text x="104" y="62" fill="#e0f2fe" font-size="9.5" font-weight="400">key → direct Node ref</text><text x="104" y="80" fill="#7dd3fc" font-size="9">O(1) lookup</text>
        <rect x="234" y="34" width="76" height="48" rx="6" fill="#1e293b" stroke="#94a3b8"/><text x="272" y="62" fill="#cbd5e1">HEAD</text>
        <rect x="330" y="34" width="98" height="48" rx="6" fill="#14532d" stroke="#22c55e"/><text x="379" y="55" fill="#dcfce7">MRU Node</text><text x="379" y="70" fill="#86efac" font-size="8.5">Fresh</text>
        <rect x="448" y="34" width="84" height="48" rx="6" fill="#312e81" stroke="#818cf8"/><text x="490" y="62" fill="#e0e7ff">Mid Node</text>
        <rect x="552" y="34" width="96" height="48" rx="6" fill="#450a0a" stroke="#ef4444"/><text x="600" y="55" fill="#fee2e2">LRU Node</text><text x="600" y="70" fill="#fca5a5" font-size="8.5">Evict first!</text>
        <rect x="668" y="34" width="76" height="48" rx="6" fill="#1e293b" stroke="#94a3b8"/><text x="706" y="62" fill="#cbd5e1">TAIL</text>
      </g>
      <g stroke="#94a3b8" stroke-width="1.8">
        <line x1="310" y1="58" x2="330" y2="58"/><line x1="428" y1="58" x2="448" y2="58"/><line x1="532" y1="58" x2="552" y2="58"/><line x1="648" y1="58" x2="668" y2="58"/>
      </g>
      <text x="490" y="108" font-size="9.5" fill="#94a3b8" text-anchor="middle">Store key inside Node so evicting TAIL.prev deletes from HashMap in O(1)</text>
    </svg>`
  },
  dbscaling: {
    title: "Reducing DB Read Latency (Layered Architecture)",
    svg: `<svg viewBox="0 0 760 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
      <defs><marker id="dba" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#38bdf8"/></marker></defs>
      <g font-size="10.5" font-weight="600" text-anchor="middle">
        <rect x="14" y="28" width="150" height="62" rx="8" fill="#1e3a5f" stroke="#38bdf8"/><text x="89" y="54" fill="#bae6fd">1. App / Pool</text><text x="89" y="72" fill="#e0f2fe" font-size="9" font-weight="400">HikariCP • Fix N+1</text>
        <rect x="198" y="28" width="160" height="62" rx="8" fill="#14532d" stroke="#22c55e"/><text x="278" y="54" fill="#86efac">2. L1 / L2 Cache</text><text x="278" y="72" fill="#dcfce7" font-size="9" font-weight="400">Caffeine / Redis (&lt;2ms)</text>
        <rect x="392" y="28" width="174" height="62" rx="8" fill="#451a03" stroke="#f59e0b"/><text x="479" y="54" fill="#fde68a">3. Query &amp; Index</text><text x="479" y="72" fill="#fef3c7" font-size="9" font-weight="400">Composite • Cursor Page</text>
        <rect x="600" y="28" width="146" height="62" rx="8" fill="#312e81" stroke="#818cf8"/><text x="673" y="54" fill="#c7d2fe">4. Scale Storage</text><text x="673" y="72" fill="#e0e7ff" font-size="9" font-weight="400">Replicas • Shard • Archive</text>
      </g>
      <g fill="none" stroke="#38bdf8" stroke-width="2" marker-end="url(#dba)">
        <line x1="164" y1="59" x2="195" y2="59"/><line x1="358" y1="59" x2="389" y2="59"/><line x1="566" y1="59" x2="597" y2="59"/>
      </g>
    </svg>`
  }
};
