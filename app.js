import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/dist/esm/chess.js";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const activeAccount=localStorage.getItem("mamachess-account");
const saved=JSON.parse(activeAccount?localStorage.getItem("mamachess-progress-"+activeAccount)||"{}":"{}");
const p={elo:saved.elo??400,streak:saved.streak??0,puzzles:saved.puzzles??0,lessons:saved.lessons??0,lastDay:saved.lastDay??"",done:Array.isArray(saved.done)?[...new Set(saved.done.map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<80))]:[],coach:saved.coach??"Leon",pieceStyle:saved.pieceStyle??"classic",specialBestMoveClaimed:saved.specialBestMoveClaimed??false,xp:saved.xp??0,wins:saved.wins??0,games:saved.games??0,draws:saved.draws??0,achievements:Array.isArray(saved.achievements)?saved.achievements:[]};
const achievementDefs=[
 {id:"first-lesson",icon:"📘",name:"Pierwszy krok",desc:"Ukończ pierwszą lekcję.",test:()=>p.lessons>=1},
 {id:"ten-lessons",icon:"🎓",name:"Pilna uczennica",desc:"Ukończ 10 lekcji.",test:()=>p.lessons>=10},
 {id:"course-master",icon:"👑",name:"Mistrzyni akademii",desc:"Ukończ wszystkie 80 lekcji.",test:()=>p.done.length>=80},
 {id:"first-puzzle",icon:"🧩",name:"Łamigłówka",desc:"Rozwiąż pierwszą zagadkę.",test:()=>p.puzzles>=1},
 {id:"puzzle-ten",icon:"🔍",name:"Sokole oko",desc:"Rozwiąż 10 zagadek.",test:()=>p.puzzles>=10},
 {id:"first-win",icon:"🏆",name:"Pierwsze zwycięstwo",desc:"Wygraj partię z botem.",test:()=>p.wins>=1},
 {id:"five-wins",icon:"♛",name:"Łowczyni matów",desc:"Wygraj 5 partii z botami.",test:()=>p.wins>=5},
 {id:"week-streak",icon:"🔥",name:"Tydzień regularności",desc:"Utrzymaj serię nauki przez 7 dni.",test:()=>p.streak>=7},
 {id:"double-exclamation",icon:"‼️",name:"Ruch na 2 wykrzykniki",desc:"Znajdź i wykonaj najlepszy ruch oznaczony !!.",test:()=>p.achievements.includes("double-exclamation")}
];
function checkAchievements(){achievementDefs.forEach(a=>{if(a.test()&&!p.achievements.includes(a.id))p.achievements.push(a.id)})}
function save(){checkAchievements();if(activeAccount)localStorage.setItem("mamachess-progress-"+activeAccount,JSON.stringify(p));stats()}
function stats(){const set=(id,value)=>{const el=$("#"+id);if(el)el.textContent=value};set("profileElo",p.elo);set("profileStreak",p.streak+" dni");set("profileWins",p.wins);set("profileGames",p.games);set("profileLessons",p.lessons+" / 80");set("profilePuzzles",p.puzzles);set("profileXp",p.xp);const percent=Math.round(p.done.length/80*100);set("profileProgressText",percent+"% ukończone");const pb=$("#profileProgressBar");if(pb)pb.style.width=percent+"%";$("#eloValue").textContent=p.elo;$("#streakValue").textContent=p.streak+" dni";$("#sideStreak").textContent=p.streak+" dni";$("#puzzleValue").textContent=p.puzzles;$("#puzzleTotal").textContent=p.puzzles;$("#lessonValue").textContent=p.lessons;const ac=$("#achievementCount");if(ac)ac.textContent=p.achievements.length+" / "+achievementDefs.length;const meter=$("#achievementMeter");if(meter)meter.style.width=(p.achievements.length/achievementDefs.length*100)+"%";const grid=$("#achievementGrid");if(grid)grid.innerHTML=achievementDefs.map(a=>'<article class="achievement-card '+(p.achievements.includes(a.id)?"earned":"locked")+'"><div class="achievement-icon">'+a.icon+'</div><div><h3>'+a.name+'</h3><p>'+a.desc+'</p><small>'+(p.achievements.includes(a.id)?"ZDOBYTO":"JESZCZE NIEZDOBYTE")+'</small></div><span class="achievement-lock">'+(p.achievements.includes(a.id)?"✓":"🔒")+'</span></article>').join("")}
function practice(){let d=new Date().toLocaleDateString("en-CA");if(p.lastDay!==d){let y=new Date();y.setDate(y.getDate()-1);p.streak=p.lastDay===y.toLocaleDateString("en-CA")?p.streak+1:1;p.lastDay=d;save()}}
document.body.dataset.pieceStyle=p.pieceStyle||"classic";
function renderProfileSettings(){
 $$("[data-piece-style]").forEach(button=>button.classList.toggle("active",button.dataset.pieceStyle===(p.pieceStyle||"classic")));
 $$("[data-trainer]").forEach(button=>button.classList.toggle("active",button.dataset.trainer===(p.coach||"Leon")));
}
$$("[data-piece-style]").forEach(button=>button.addEventListener("click",()=>{
 p.pieceStyle=button.dataset.pieceStyle;document.body.dataset.pieceStyle=p.pieceStyle;save();renderProfileSettings();
}));
$$("[data-trainer]").forEach(button=>button.addEventListener("click",()=>{
 p.coach=button.dataset.trainer;save();renderProfileSettings();
}));
renderProfileSettings();
stats();$("#todayLabel").textContent=new Intl.DateTimeFormat("pl-PL",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
const views=["home","learn","puzzles","play","openings","tests","achievements","profile"];function show(v){views.forEach(x=>$("#view-"+x).classList.toggle("active",x===v));$(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===v));$("#crumb").textContent=({home:"Pulpit",learn:"Nauka",puzzles:"Zagadki",play:"Gra z botem",openings:"Otwarcia",tests:"Sprawdziany",achievements:"Osiągnięcia",profile:"Profil"})[v];if(v==="play")drawGame();if(v==="achievements")stats();window.scrollTo(0,0)}
$$("[data-view]").forEach(b=>b.onclick=()=>show(b.dataset.view));$$("[data-go]").forEach(b=>b.onclick=()=>show(b.dataset.go));

const lessons = [{"id":0,"title":"Pierwszy ruch pionkiem","question":"Zadanie praktyczne: pierwszy ruch pionkiem.","right":"64","wrong":["32","48"],"explain":"Szachownica ma 8 rzędów i 8 kolumn."},{"id":1,"title":"Ruch skoczka","question":"Zadanie praktyczne: ruch skoczka.","right":"Ciemne","wrong":["Jasne","Zielone"],"explain":"Pole a1 jest ciemne."},{"id":2,"title":"Ruch gońca","question":"Zadanie praktyczne: ruch gońca.","right":"Jasne pole","wrong":["Ciemne pole","Pole z królem"],"explain":"Prawy dolny róg planszy musi być jasny."},{"id":3,"title":"Pionek o jedno pole","question":"Zadanie praktyczne: pionek o jedno pole.","right":"Do przodu","wrong":["Do tyłu","Na boki"],"explain":"Pionek idzie do przodu, a bije po skosie."},{"id":4,"title":"Pionek o dwa pola","question":"Zadanie praktyczne: pionek o dwa pola.","right":"Jedno lub dwa","wrong":["Zawsze trzy","Tylko dwa"],"explain":"Ze swojej pozycji początkowej pionek może ruszyć o jedno lub dwa pola."},{"id":5,"title":"Bicie pionkiem","question":"Zadanie praktyczne: bicie pionkiem.","right":"Po skosie","wrong":["Prosto","Ruchem w kształcie L"],"explain":"Pionek bije po skosie o jedno pole."},{"id":6,"title":"Ruch wieży","question":"Zadanie praktyczne: ruch wieży.","right":"Po rzędach i kolumnach","wrong":["Po przekątnych","W kształcie L"],"explain":"Wieża porusza się pionowo i poziomo."},{"id":7,"title":"Ruch gońca po przekątnej","question":"Zadanie praktyczne: ruch gońca po przekątnej.","right":"Po przekątnych","wrong":["Tylko prosto","W kształcie L"],"explain":"Goniec porusza się po przekątnych."},{"id":8,"title":"Skoczek przeskakuje figury","question":"Zadanie praktyczne: skoczek przeskakuje figury.","right":"Skoczek","wrong":["Wieża","Goniec"],"explain":"Skoczek jako jedyny może przeskakiwać inne figury."},{"id":9,"title":"Ruch skoczka w kształcie L","question":"Zadanie praktyczne: ruch skoczka w kształcie l.","right":"Litera L","wrong":["Linia prosta","Przekątna"],"explain":"Skoczek idzie dwa pola w jedną stronę i jedno w bok."},{"id":10,"title":"Ruch hetmana","question":"Zadanie praktyczne: ruch hetmana.","right":"Jak wieża i goniec","wrong":["Jak skoczek","Tylko o jedno pole"],"explain":"Hetman łączy ruch wieży i gońca."},{"id":11,"title":"Ruch króla","question":"Zadanie praktyczne: ruch króla.","right":"O jedno","wrong":["O dwa","O trzy"],"explain":"Król porusza się o jedno pole w dowolnym kierunku."},{"id":12,"title":"Szach skoczkiem","question":"Zadanie praktyczne: szach skoczkiem.","right":"Król jest atakowany","wrong":["Hetman został zbity","Partia się skończyła"],"explain":"Po szachu trzeba usunąć zagrożenie króla."},{"id":13,"title":"Mat hetmanem","question":"Zadanie praktyczne: mat hetmanem.","right":"Król jest szachowany i nie ma obrony","wrong":["Zbity został hetman","Gracz nie ma pionków"],"explain":"Mat kończy partię zwycięstwem atakującego."},{"id":14,"title":"Legalny ruch","question":"Zadanie praktyczne: legalny ruch.","right":"Brak legalnego ruchu, król nie jest szachowany","wrong":["Król jest w szachu","Gracz poddaje partię"],"explain":"Pat oznacza remis."},{"id":15,"title":"Remis","question":"Zadanie praktyczne: remis.","right":"Nie, oznacza remis","wrong":["Tak, białych","Tak, czarnych"],"explain":"Pat jest jednym ze sposobów zakończenia partii remisem."},{"id":16,"title":"Krótka roszada","question":"Zadanie praktyczne: krótka roszada.","right":"Król i wieża","wrong":["Król i hetman","Wieża i goniec"],"explain":"Roszada to specjalny ruch króla i wieży."},{"id":17,"title":"Krótka roszada w praktyce","question":"Zadanie praktyczne: krótka roszada w praktyce.","right":"W stronę królewską","wrong":["W stronę hetmańską","Na środek"],"explain":"Krótka roszada odbywa się w stronę bliższej wieży."},{"id":18,"title":"Promocja pionka","question":"Zadanie praktyczne: promocja pionka.","right":"Awansować na inną figurę","wrong":["Wrócić na start","Zniknąć"],"explain":"Pionek może awansować na hetmana, wieżę, gońca lub skoczka."},{"id":19,"title":"Bicie w przelocie","question":"Zadanie praktyczne: bicie w przelocie.","right":"Od razu po ruchu pionka o dwa pola","wrong":["W dowolnym momencie","Tylko w końcówce"],"explain":"Bicie w przelocie jest możliwe tylko bezpośrednio po ruchu pionka o dwa pola."},{"id":20,"title":"Wartość pionka","question":"Zadanie praktyczne: wartość pionka.","right":"1","wrong":["3","5"],"explain":"Pionek jest umownie wart jeden punkt."},{"id":21,"title":"Wartość skoczka","question":"Zadanie praktyczne: wartość skoczka.","right":"3","wrong":["5","9"],"explain":"Skoczek jest zwykle wart około trzech punktów."},{"id":22,"title":"Wartość gońca","question":"Zadanie praktyczne: wartość gońca.","right":"3","wrong":["1","9"],"explain":"Goniec jest zwykle wart około trzech punktów."},{"id":23,"title":"Wartość wieży","question":"Zadanie praktyczne: wartość wieży.","right":"5","wrong":["3","9"],"explain":"Wieża jest zwykle warta około pięciu punktów."},{"id":24,"title":"Wartość hetmana","question":"Zadanie praktyczne: wartość hetmana.","right":"9","wrong":["5","3"],"explain":"Hetman jest zwykle wart około dziewięciu punktów."},{"id":25,"title":"Rozwój figur","question":"Zadanie praktyczne: rozwój figur.","right":"Rozwinąć lekkie figury","wrong":["Chodzić tylko pionkami","Wyprowadzić króla"],"explain":"Rozwijaj skoczki i gońce, by kontrolować centrum."},{"id":26,"title":"Zajmij centrum","question":"Zadanie praktyczne: zajmij centrum.","right":"Daje figurom więcej możliwości","wrong":["Nie można tam wejść","To pole tylko dla króla"],"explain":"Kontrola centrum ułatwia przemieszczanie figur."},{"id":27,"title":"Bezpieczny król","question":"Zadanie praktyczne: bezpieczny król.","right":"Roszada","wrong":["Spacer królem","Oddanie pionków"],"explain":"Roszada zwykle pomaga schować króla i aktywować wieżę."},{"id":28,"title":"Wymiana pionków","question":"Zadanie praktyczne: wymiana pionków.","right":"Bicie figury za figurę","wrong":["Przesunięcie dwóch figur naraz","Zmiana koloru"],"explain":"Wymiana to seria bić, w której obie strony tracą materiał."},{"id":29,"title":"Widełki skoczkiem","question":"Zadanie praktyczne: widełki skoczkiem.","right":"Atakiem jednej figury na dwa cele","wrong":["Ruchem dwóch pionków","Rodzajem roszady"],"explain":"Widełki tworzą dwa zagrożenia jednocześnie."},{"id":30,"title":"Związanie gońcem","question":"Zadanie praktyczne: związanie gońcem.","right":"Ruch figury odsłoniłby ważniejszą figurę","wrong":["Figura nie może bić pionków","Król i wieża zamieniają się"],"explain":"Związana figura ma ograniczoną możliwość ruchu."},{"id":31,"title":"Podwójny szach","question":"Zadanie praktyczne: podwójny szach.","right":"Dwie figury jednocześnie","wrong":["Tylko pionek","Żadna figura"],"explain":"Przy podwójnym szachu król musi uciekać."},{"id":32,"title":"Atak z odsłony","question":"Zadanie praktyczne: atak z odsłony.","right":"Ruch odsłania atak innej figury","wrong":["Atak pionkiem","Szach po roszadzie"],"explain":"Przesunięta figura odsłania linię ataku innej figury."},{"id":33,"title":"Mat w jednym ruchu","question":"Zadanie praktyczne: mat w jednym ruchu.","right":"Ruch kończący partię matem","wrong":["Sposób na remis","Wymianę pionków"],"explain":"Szukasz jednego ruchu, po którym nie ma obrony przed matem."},{"id":34,"title":"Notacja skoczka N","question":"Zadanie praktyczne: notacja skoczka n.","right":"Skoczek","wrong":["Wieża","Hetman"],"explain":"N pochodzi od angielskiego knight."},{"id":35,"title":"Notacja króla K","question":"Zadanie praktyczne: notacja króla k.","right":"K","wrong":["R","B"],"explain":"K oznacza króla, od angielskiego king."},{"id":36,"title":"Partia włoska","question":"Zadanie praktyczne: partia włoska.","right":"c4","wrong":["b5","h3"],"explain":"Partia włoska rozwija gońca na c4."},{"id":37,"title":"Obrona sycylijska","question":"Zadanie praktyczne: obrona sycylijska.","right":"c5","wrong":["e5","h5"],"explain":"Obrona sycylijska zaczyna się ruchem pionka c7 na c5."},{"id":38,"title":"Gambit hetmański","question":"Zadanie praktyczne: gambit hetmański.","right":"d4 d5 c4","wrong":["e4 e5 f4","Nf3 Nf6"],"explain":"Białe oferują pionka c4, by walczyć o centrum."},{"id":39,"title":"Partia hiszpańska","question":"Zadanie praktyczne: partia hiszpańska.","right":"b5","wrong":["h8","a3"],"explain":"W partii hiszpańskiej goniec idzie na b5."},{"id":40,"title":"Obrona francuska","question":"Zadanie praktyczne: obrona francuska.","right":"e6","wrong":["c5","g5"],"explain":"Obrona francuska zaczyna się ruchem e6."},{"id":41,"title":"Gambit królewski","question":"Zadanie praktyczne: gambit królewski.","right":"Pionek f","wrong":["Pionek a","Pionek h"],"explain":"Po e4 e5 białe grają f4."},{"id":42,"title":"Król w końcówce","question":"Zadanie praktyczne: król w końcówce.","right":"Na planszy pozostało niewiele figur","wrong":["Partia się nie zaczęła","Zawsze jest remis"],"explain":"W końcówce król staje się aktywniejszy."},{"id":43,"title":"Aktywny król","question":"Zadanie praktyczne: aktywny król.","right":"Tak","wrong":["Nie, nigdy","Tylko z hetmanem"],"explain":"W końcówce król często wspiera własne pionki."},{"id":44,"title":"Wolny pionek","question":"Zadanie praktyczne: wolny pionek.","right":"Pionek bez pionków przeciwnika na drodze do promocji","wrong":["Pionek na polu startowym","Pionek w rogu"],"explain":"Wolny pionek ma szansę dojść do promocji."},{"id":45,"title":"Legalność ruchu","question":"Zadanie praktyczne: legalność ruchu.","right":"Nie","wrong":["Tak","Tylko hetmanem"],"explain":"Ruch pozostawiający własnego króla pod atakiem jest nielegalny."},{"id":46,"title":"Skoczek przeskakuje figury","question":"Zadanie praktyczne: skoczek przeskakuje figury.","right":"Skoczek","wrong":["Wieża","Hetman"],"explain":"Skoczek może przeskakiwać inne figury."},{"id":47,"title":"Planowanie ruchu","question":"Zadanie praktyczne: planowanie ruchu.","right":"Groźby przeciwnika","wrong":["Tylko kolor pola","Liczbę pionków na starcie"],"explain":"Sprawdzaj groźby przeciwnika i bezpieczeństwo swoich figur."},{"id":48,"title":"Obrona atakowanej figury","question":"Zadanie praktyczne: obrona atakowanej figury.","right":"Ocenić, czy ją obronić lub przesunąć","wrong":["Zignorować każdy atak","Zawsze ruszyć królem"],"explain":"Nie każdy atak wymaga ucieczki. Oceń pozycję."},{"id":49,"title":"Otwarta kolumna dla wieży","question":"Zadanie praktyczne: otwarta kolumna dla wieży.","right":"Wieża","wrong":["Pionek","Król"],"explain":"Wieże są silne na otwartych kolumnach."},{"id":50,"title":"Para gońców","question":"Zadanie praktyczne: para gońców.","right":"Posiadanie obu gońców","wrong":["Dwa gońce na jednym polu","Goniec i skoczek"],"explain":"Dwa gońce kontrolują przekątne obu kolorów."},{"id":51,"title":"Aktywna figura","question":"Zadanie praktyczne: aktywna figura.","right":"Ma dużo dobrych pól i wpływa na pozycję","wrong":["Stoi w rogu","Nie może się ruszać"],"explain":"Aktywne figury kontrolują ważne pola i tworzą groźby."},{"id":52,"title":"Zyskanie tempa","question":"Zadanie praktyczne: zyskanie tempa.","right":"Ruch z groźbą lub zyskiem czasu","wrong":["Zatrzymanie zegara","Pominięcie ruchu"],"explain":"Ruch z tempem zmusza przeciwnika do reakcji."},{"id":53,"title":"Wymiana w centrum","question":"Zadanie praktyczne: wymiana w centrum.","right":"Oddanie materiału za korzyść","wrong":["Przypadkowe przewrócenie figury","Remis"],"explain":"Ofiara może dać atak lub przewagę pozycyjną."},{"id":54,"title":"Mat korytarzowy","question":"Zadanie praktyczne: mat korytarzowy.","right":"Na ostatnim rzędzie","wrong":["Na środku","Na polu a4"],"explain":"Mat korytarzowy wykorzystuje ograniczoną przestrzeń króla."},{"id":55,"title":"Mat królem i hetmanem","question":"Zadanie praktyczne: mat królem i hetmanem.","right":"Tak","wrong":["Nie","Tylko przy promocji"],"explain":"To podstawowa technika kończenia partii."},{"id":56,"title":"Mat królem i wieżą","question":"Zadanie praktyczne: mat królem i wieżą.","right":"Tak","wrong":["Nie","Tylko w debiucie"],"explain":"Trzeba stopniowo ograniczać przestrzeń króla przeciwnika."},{"id":57,"title":"Reguła 50 ruchów","question":"Zadanie praktyczne: reguła 50 ruchów.","right":"Trzykrotne powtórzenie pozycji","wrong":["Trzy ruchy pionkiem","Zbicie trzech figur"],"explain":"Trzykrotne powtórzenie pozycji może być podstawą do zgłoszenia remisu."},{"id":58,"title":"Powtórzenie pozycji","question":"Zadanie praktyczne: powtórzenie pozycji.","right":"Gdy przez 50 ruchów każdej strony nie było bicia ani ruchu pionkiem","wrong":["Po 50 ruchach zawsze wygrywają białe","Po 50 ruchach partia się kasuje"],"explain":"Reguła dotyczy 50 kolejnych ruchów każdej strony bez bicia i ruchu pionkiem."},{"id":59,"title":"Fair play na planszy","question":"Zadanie praktyczne: fair play na planszy.","right":"Uczciwie i zgodnie z zasadami","wrong":["Przesuwać figury nielegalnie","Ignorować przeciwnika"],"explain":"Uczciwa gra i znajomość zasad są ważniejsze niż szybka wygrana."},{"id":60,"title":"Roszada w praktyce","question":"Najpierw rozwiń figury, a potem bezpiecznie wykonaj krótką roszadę.","right":"Król i wieża","wrong":["Dwie wieże","Król i hetman"],"explain":"Roszada pomaga zabezpieczyć króla i wprowadzić wieżę do gry."},{"id":61,"title":"Jak dać mata","question":"Znajdź ruch, który kończy partię matem.","right":"Szach bez obrony","wrong":["Zwykły szach","Pat"],"explain":"Mat kończy partię. Król jest szachowany i nie ma legalnej obrony."},{"id":62,"title":"Promocja pionka","question":"Doprowadź pionka do ostatniego rzędu i wybierz figurę.","right":"Hetman, wieża, goniec lub skoczek","wrong":["Tylko król","Tylko hetman"],"explain":"Pionek na ostatnim rzędzie musi awansować na jedną z czterech figur."},{"id":63,"title":"Obrona przed matem","question":"Twój król jest szachowany. Znajdź sposób, by usunąć zagrożenie.","right":"Zbić atakującą figurę","wrong":["Zignorować szacha","Ruszyć inną figurą bez obrony króla"],"explain":"Przed matem trzeba najpierw odpowiedzieć na szacha. Można odejść królem, zbić atakującą figurę albo zablokować atak."},{"id":64,"title":"Rozwijanie figur i roszada","question":"Przeprowadź kilka ruchów, rozwiń figury i bezpiecznie schowaj króla.","right":"Plan rozwoju","wrong":["Losowe ruchy","Wczesny atak hetmanem"],"explain":"Dobre otwarcie rozwija figury, walczy o centrum i zabezpiecza króla."},{"id":65,"title":"Mat szewski","question":"Poznaj klasyczny atak na słabe pole f7.","right":"Atak hetmanem i gońcem","wrong":["Atak pionkiem a","Wczesny ruch królem"],"explain":"Hetman i goniec mogą współpracować, by zaatakować f7. Zawsze sprawdzaj, czy przeciwnik może obronić to pole."},{"id":66,"title":"Droga do promocji","question":"Przeprowadź pionka przez kilka pól i zamień go w nową figurę.","right":"Promocja","wrong":["Roszada","Bicie w przelocie"],"explain":"Wolny pionek może stać się bardzo silny, jeśli bezpiecznie dotrze do ostatniego rzędu."},{"id":67,"title":"Rozwój przed roszadą","question":"Wyprowadź figury, a potem wykonaj roszadę.","right":"Najpierw rozwój figur","wrong":["Wielokrotne ruchy królem","Wczesne wyjście hetmanem"],"explain":"Roszada jest zwykle łatwiejsza po rozwinięciu skoczka i gońca."},{"id":68,"title":"Walka o centrum","question":"Zbuduj silne centrum i rozwiń kolejną figurę.","right":"Pionki i skoczki","wrong":["Ruchy samymi wieżami","Wczesny atak królem"],"explain":"Centrum daje figurom więcej przestrzeni i możliwości."},{"id":69,"title":"Obrona przez rozwój","question":"Odpowiedz na atak i rozwiń figurę z tempem.","right":"Rozwój z tempem","wrong":["Ignorowanie zagrożenia","Niepotrzebny ruch pionkiem"],"explain":"Rozwijając figurę, możesz jednocześnie zaatakować figurę przeciwnika."},{"id":70,"title":"Bezpieczny król","question":"Znajdź bezpieczne pola i przeprowadź króla przez kilka ruchów.","right":"Bezpieczne pole","wrong":["Pole pod atakiem","Pole zajęte przez figurę"],"explain":"Król nigdy nie może przejść na pole atakowane przez przeciwnika."},{"id":71,"title":"Pionek zdobywa przestrzeń","question":"Wykorzystaj dwa pola ruchu pionka.","right":"Dwa pola z pozycji startowej","wrong":["Dwa pola w dowolnym momencie","Ruch do tyłu"],"explain":"Pionek może ruszyć o dwa pola tylko ze swojego pola początkowego i jeśli droga jest wolna."},{"id":72,"title":"Rozwijaj figury bez pośpiechu","question":"Wyprowadź lekkie figury i walcz o centrum.","right":"Rozwój i centrum","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Najpierw rozwijaj skoczki i gońce, a potem szukaj planu."},{"id":73,"title":"Wymień się w centrum","question":"Zobacz, jak wymiana pionków zmienia pozycję.","right":"Wymiana","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Wymiana zmienia strukturę pionków i otwiera linie."},{"id":74,"title":"Zagraj o otwartą linię","question":"Otwórz kolumnę i przygotuj aktywność wieży.","right":"Otwarta kolumna","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Wieże zyskują siłę, gdy mają otwarte kolumny."},{"id":75,"title":"Skoczkiem do centrum","question":"Rozwiń skoczka na aktywne pole i wesprzyj centrum.","right":"Aktywne pole","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Skoczek w centrum kontroluje więcej ważnych pól."},{"id":76,"title":"Przygotuj bezpieczną pozycję","question":"Rozwiń figury i zadbaj o bezpieczeństwo króla.","right":"Rozwój przed atakiem","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Bezpieczeństwo króla i rozwój figur są ważne w debiucie."},{"id":77,"title":"Zagraj aktywnie gońcem","question":"Otwórz przekątną i znajdź dobre miejsce dla gońca.","right":"Otwarta przekątna","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Goniec potrzebuje otwartych przekątnych."},{"id":78,"title":"Przygotuj atak w centrum","question":"Wzmocnij centrum i rozwiń kolejną figurę.","right":"Współpraca pionków i figur","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Atak jest skuteczniejszy, gdy figury współpracują."},{"id":79,"title":"Zakończ debiut spokojnie","question":"Dokończ rozwój i przygotuj króla do bezpiecznej gry.","right":"Rozwój i roszada","wrong":["Wczesny ruch królem","Niepotrzebny ruch hetmanem"],"explain":"Po rozwinięciu figur łatwiej przejść do środkowej gry."}];

function lessonUnlocked(id){return id===0||Array.from({length:id},(_,i)=>p.done.includes(i)).every(Boolean)}
function renderLessons(){
 const groups=[["Pierwsze kroki",0,9],["Poznaj zasady",10,19],["Wartość i strategia",20,29],["Taktyka",30,36],["Otwarcia",37,42],["Końcówki i planowanie",43,59],["Specjalne techniki",60,63],["Wieloruchowe lekcje",64,79]];
 $("#courseGrid").innerHTML=groups.map(g=>'<section class="lesson-group"><div class="lesson-group-heading"><span>'+g[0]+'</span><small>'+lessons.slice(g[1],g[2]+1).filter(l=>p.done.includes(l.id)).length+' / '+(g[2]-g[1]+1)+' ukończonych</small></div><div class="course-grid-inner">'+lessons.slice(g[1],g[2]+1).map(l=>{const open=lessonUnlocked(l.id);return '<article class="course-card '+(p.done.includes(l.id)?"completed":"")+' '+(!open?"locked":"")+'"><div class="course-card-top"><span class="lesson-number">LEKCJA '+String(l.id+1).padStart(2,"0")+'</span><span class="lesson-state">'+(p.done.includes(l.id)?"✓":open?"●":"🔒")+'</span></div><div class="course-symbol">'+(p.done.includes(l.id)?"✓":open?"♞":"🔒")+'</div><h3>'+l.title+'</h3><p>'+(open?l.question:"Ukończ poprzednią lekcję, aby ją odblokować.")+'</p><div class="course-progress"><span style="width:'+(p.done.includes(l.id)?100:0)+'%"></span></div><button class="secondary-button" data-lesson="'+l.id+'" '+(!open?"disabled":"")+'>'+(p.done.includes(l.id)?"Powtórz lekcję":"Rozpocznij lekcję")+' →</button></article>'}).join("")+'</div></section>').join("")+'<section class="lesson-group"><div class="lesson-group-heading"><span>Wyzwanie specjalne</span><small>TAKTYKA · !!</small></div><article class="course-card"><div class="course-symbol">‼️</div><h3>Znajdź najlepszy ruch</h3><p>Skoczek na f3 bije pionka na e5.</p><button class="secondary-button" id="bestMoveLesson">Rozpocznij wyzwanie →</button></article></section>';
 $$("[data-lesson]").forEach(b=>b.onclick=()=>lesson(Number(b.dataset.lesson)));
 $("#bestMoveLesson").onclick=()=>bestMoveLesson();
}
// Renderuj katalog lekcji od razu po załadowaniu aplikacji.
renderLessons();

function fenFromPieces(pieces,turn="w",castling="-",ep="-"){
 const board=Array.from({length:8},()=>Array(8).fill(""));
 for(const [sq,color,type] of pieces){const file=sq.charCodeAt(0)-97,rank=Number(sq[1])-1;board[rank][file]=color==="w"?type.toUpperCase():type}
 const rows=board.slice().reverse().map(row=>{let out="",empty=0;for(const cell of row){if(!cell)empty++;else{if(empty){out+=empty;empty=0}out+=cell}}if(empty)out+=empty;return out});
 return rows.join("/")+" "+turn+" "+castling+" "+ep+" 0 1";
}
function lessonTask(id){
 const M=(prompt,why,steps,fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1")=>{
  const game=new Chess(fen);
  const check=new Chess(fen);
  for(const [color,from,to,promotion] of steps){
   if(check.turn()!==color)throw new Error("Nieprawidłowa kolejność ruchów w lekcji "+(id+1));
   const legal=check.moves({square:from,verbose:true}).find(m=>m.to===to&&(!promotion||m.promotion===promotion));
   if(!legal)throw new Error("Nielegalny ruch w sekwencji lekcji "+(id+1)+": "+from+"-"+to+" ("+check.fen()+")");
   check.move({from,to,promotion:promotion||"q"});
  }
  return {game,steps:steps.map(([color,from,to,promotion])=>({color,from,to,promotion})),stepIndex:0,playerColor:"w",playedSAN:[],prompt,why,move:{from:steps[0][1],to:steps[0][2]}};
 };
 const T=(from,to,prompt,why,extra=[],turn="w",castle="-",ep="-",wk="h1",bk="h8",promotion=false)=>{
  const pieces=[[wk,"w","k"],[bk,"b","k"],...extra];
  const game=new Chess(fenFromPieces(pieces,turn,castle,ep));
  const move=game.moves({square:from,verbose:true}).find(m=>m.to===to&&(!promotion||m.promotion==="q"));
  if(!move)throw new Error("Niepoprawne zadanie lekcji "+(id+1)+": "+from+"-"+to+" / "+fenFromPieces(pieces,turn,castle,ep));
  return {game,move,prompt,why,from,to};
 };
 const P="p",N="n",B="b",R="r",Q="q",K="k";
 const tasks=[
  ()=>T("e2","e4","Centrum planszy jest ważne. Pion na polu początkowym ma jeszcze jedną możliwość...","Pionek z pola początkowego może ruszyć o jedno albo dwa wolne pola.",[["e2","w",P]]),
  ()=>T("b1","c3","Skoczek nie przejmuje się figurami stojącymi na drodze. Jego ruch ma kształt litery L.","Skoczek wykonuje ruch w kształcie litery L i może przeskakiwać figury.",[["b1","w",N]]),
  ()=>T("c1","f4","Długa, wolna przekątna to naturalne miejsce dla gońca.","Goniec porusza się po przekątnych. Droga do f4 jest wolna.",[["c1","w",B]]),
  ()=>T("e2","e3","Jeden krok pionka też potrafi mieć znaczenie.","Pionek porusza się do przodu, nigdy do tyłu.",[["e2","w",P]]),
  ()=>T("d2","d4","Na początku pionek może czasem pokonać dwa pola naraz. Droga musi być wolna.","Pionek na polu początkowym może przejść o dwa pola, jeśli oba są wolne.",[["d2","w",P]]),
  ()=>T("e4","d5","Pionki biją po skosie, nie przed siebie.","Pionek bije po skosie o jedno pole. Nie bije prosto.",[["e4","w",P],["d5","b",P]]),
  ()=>T("a1","a4","Otwarta kolumna daje wieży dużo przestrzeni.","Wieża porusza się po rzędach i kolumnach.",[["a1","w",R]]),
  ()=>T("c1","f4","Goniec najlepiej działa na długiej przekątnej.","Goniec porusza się wyłącznie po przekątnych.",[["c1","w",B]]),
  ()=>T("b1","c3","Nawet własne figury nie zatrzymają skoczka.","Skoczek przemieszcza się o dwa pola i jedno w bok.",[["b1","w",N]]),
  ()=>T("b1","c3","Dwa pola w jedną stronę i jedno w bok. To charakterystyczny ruch skoczka.","Ruch skoczka przypomina literę L.",[["b1","w",N]]),
  ()=>T("d1","d4","Hetman porusza się jak wieża i goniec razem.","Hetman łączy ruch wieży i gońca.",[["d1","w",Q]]),
  ()=>T("e1","e2","Król jest ostrożny: tylko jedno pole na raz.","Król porusza się o jedno pole w dowolnym kierunku, ale nie może wejść pod szacha.",[["e1","w",K]],"w","-","-","e1","h8"),
  ()=>T("c3","e4","Skoczek może zaatakować króla z zaskakującego pola.","Po ruchu skoczek na e4 atakuje króla na f6.",[["c3","w",N]],"w","-","-","h1","f6"),
  ()=>T("g6","g7","Czasem mat jest bliżej, niż się wydaje. Spójrz na pola wokół króla.","Hetman daje mata królowi w rogu. Białego króla ustawiono tak, by chronił hetmana na g7.",[["g6","w",Q]],"w","-","-","f6","h8"),
  ()=>T("b1","c3","Król nie może wejść pod atak. Bezpieczeństwo przede wszystkim.","Pat to sytuacja bez legalnego ruchu, gdy król nie jest szachowany. Tutaj ćwiczysz rozpoznawanie legalnych ruchów.",[["b1","w",N]]),
  ()=>T("e1","e2","Nie każda końcówka musi mieć zwycięzcę. Czasem ważne jest utrzymanie równowagi.","Pat oznacza remis, a nie zwycięstwo. Król nadal musi wykonywać legalne ruchy.",[["e1","w",K]],"w","-","-","e1","h8"),
  ()=>T("e1","g1","Roszada pozwala schować króla i wprowadzić wieżę do gry.","W krótkiej roszadzie król przesuwa się o dwa pola w stronę wieży h1, a wieża przeskakuje na f1.",[["e1","w",K],["h1","w",R]],"w","K","-","e1","h8"),
  ()=>T("e1","g1","Krótka roszada łączy bezpieczeństwo króla z aktywnością wieży.","Krótka roszada odbywa się w stronę królewską.",[["e1","w",K],["h1","w",R]],"w","K","-","e1","h8"),
  ()=>T("a7","a8","Na ostatniej linii pionek może zmienić się w silniejszą figurę.","Po dojściu do ostatniej linii pionek musi awansować na hetmana, wieżę, gońca albo skoczka.",[["a7","w",P]],"w","-","-","h1","h8",true),
  ()=>T("e5","d6","Pionek, który przesunął się o dwa pola, może czasem zostać zbity w przelocie.","Bicie w przelocie jest możliwe bezpośrednio po tym, jak przeciwnik przesunie pionka o dwa pola.",[["e5","w",P],["d5","b",P]],"w","-","d6","h1","h8"),
  ()=>T("e2","e3","Nawet pionek może otworzyć drogę do ciekawej gry.","Pionek jest umownie wart około jednego punktu.",[["e2","w",P]]),
  ()=>T("b1","c3","Skoczek w centrum kontroluje wiele ważnych pól.","Skoczek jest umownie wart około trzech punktów.",[["b1","w",N]]),
  ()=>T("c1","f4","Otwarta przekątna pozwala gońcowi rozwinąć skrzydła.","Goniec jest umownie wart około trzech punktów.",[["c1","w",B]]),
  ()=>T("a1","a4","Wieża zyskuje siłę na otwartej kolumnie.","Wieża jest umownie warta około pięciu punktów.",[["a1","w",R]]),
  ()=>T("d1","d4","Hetman jest potężny, ale zbyt wczesna wyprawa może być ryzykowna.","Hetman jest zwykle wart około dziewięciu punktów.",[["d1","w",Q]]),
  ()=>T("b1","c3","Rozwinięte figury szybciej biorą udział w grze.","Rozwijanie figur oznacza wyprowadzanie ich z początkowych pól do aktywnej gry.",[["b1","w",N]]),
  ()=>T("c2","c4","Kontrola centrum daje więcej możliwości w dalszej części partii.","Ruch c4 kontroluje ważne pola centrum i walczy o przestrzeń.",[["c2","w",P]]),
  ()=>T("e1","g1","Bezpieczny król to dobry początek planu.","Roszada zwykle chowa króla za pionkami i rozwija wieżę.",[["e1","w",K],["h1","w",R]],"w","K","-","e1","h8"),
  ()=>T("d4","e5","Wymiana w centrum może zmienić otwarte linie i układ pionków.","Wymiana polega na biciu figury lub pionka przeciwnika, często w odpowiedzi na jego wcześniejsze bicie.",[["d4","w",P],["e5","b",P]]),
  ()=>T("b1","c3","Jednym ruchem skoczek może zagrozić dwóm figurom.","Skoczek na c3 atakuje jednocześnie czarną hetmankę na d5 i wieżę na e4.",[["b1","w",N],["d5","b",Q],["e4","b",R]],"w","-","-","a1","h8"),
  ()=>T("c4","b5","Związanie sprawia, że figura niechętnie opuszcza swoje pole.","Goniec na b5 ustawia się na jednej linii z czarnym skoczkiem c6 i królem d7. Skoczek jest związany.",[["c4","w",B],["c6","b",N]],"w","-","-","a1","d7"),
  ()=>T("e6","f7","Podwójny szach oznacza, że król jest atakowany z dwóch kierunków.","Goniec na f7 i wieża na e1 jednocześnie atakują króla na e8. To podwójny szach.",[["e1","w",R],["e6","w",B]],"w","-","-","h1","e8"),
  ()=>T("b1","c3","Atak może kryć się za figurą, która na pierwszy rzut oka zasłania linię.","Skoczek opuszcza b1 i odsłania linię wieży a1 w kierunku króla h1.",[["a1","w",R],["b1","w",N]],"w","-","-","h8","h1"),
  ()=>T("g6","g7","Król ma niewiele pól ucieczki. Czy któreś z nich jest jeszcze bezpieczne?","Hetman daje mata królowi na h8. Król na f6 chroni pole g7.",[["g6","w",Q]],"w","-","-","f6","h8"),
  ()=>T("b1","c3","Skoczek w notacji szachowej kryje się pod literą N.","W notacji angielskiej litera N oznacza skoczka.",[["b1","w",N]]),
  ()=>T("e1","e2","Król w notacji to K. Jego ruchy są krótkie, ale ważne.","W notacji angielskiej król ma symbol K.",[["e1","w",K]],"w","-","-","e1","h8"),
  ()=>T("f1","c4","W partii włoskiej goniec szybko zajmuje aktywną przekątną.","W partii włoskiej biały goniec rozwija się na c4.",[["f1","w",B],["e4","w",P],["e5","b",P]],"w","-","-","e1","h8"),
  ()=>T("c7","c5","Obrona sycylijska zaczyna się od odpowiedzi c5 na e4.","Po 1.e4 czarne odpowiadają ruchem c7-c5.",[["e4","w",P],["c7","b",P]],"b","-","-","e1","e8"),
  ()=>T("c2","c4","W gambicie hetmańskim pionek c pomaga walczyć o centrum.","Po 1.d4 d5 białe grają c4, oferując pionka i walcząc o centrum.",[["c2","w",P],["d5","b",P]],"w","-","-","e1","e8"),
  ()=>T("f1","b5","W partii hiszpańskiej goniec wywiera presję na skoczka c6.","W partii hiszpańskiej biały goniec przechodzi na b5 i wywiera presję na skoczka c6.",[["f1","w",B],["e4","w",P],["e5","b",P],["c6","b",N]],"w","-","-","e1","e8"),
  ()=>T("e7","e6","Ruch e6 to charakterystyczny początek obrony francuskiej.","Po 1.e4 czarne odpowiadają e6, przygotowując walkę o centrum.",[["e4","w",P],["e7","b",P]],"b","-","-","e1","e8"),
  ()=>T("f2","f4","Gambit królewski otwiera grę kosztem pionka.","Białe oferują pionka f, aby otworzyć linie do ataku.",[["e4","w",P],["e5","b",P],["f2","w",P]],"w","-","-","e1","e8"),
  ()=>T("e1","e2","W końcówce król staje się aktywną figurą.","W końcówce król staje się aktywną figurą i pomaga wspierać pionki.",[["e1","w",K]],"w","-","-","e1","h8"),
  ()=>T("e1","e2","Gdy na planszy jest mniej figur, król może ruszyć bliżej centrum.","W końcówce król może wyjść z bezpiecznego schronienia i wspierać pionki.",[["e1","w",K]],"w","-","-","e1","h8"),
  ()=>T("a4","a5","Wolny pionek ma szansę dotrzeć aż do ostatniej linii.","Wolny pionek nie ma pionków przeciwnika, które mogłyby go zatrzymać lub zbić na drodze do promocji.",[["a4","w",P]]),
  ()=>T("b1","c3","Każdy ruch powinien pozostawiać własnego króla bezpiecznym.","Nie wolno wykonać ruchu, po którym własny król pozostaje pod szachem.",[["b1","w",N]]),
  ()=>T("b1","c3","Skoczek potrafi przeskoczyć zablokowaną drogę.","Skoczek może przeskakiwać figury stojące pomiędzy polem startowym i docelowym.",[["b1","w",N],["c2","w",P],["b2","w",P]]),
  ()=>T("d1","d4","Dobry ruch hetmanem zwykle ma konkretny cel.","Przed ruchem sprawdź, co atakuje przeciwnik i czy Twoja figura będzie bezpieczna.",[["d1","w",Q]]),
  ()=>T("c3","d5","Atakowana figura potrzebuje bezpiecznego pola albo wsparcia.","Gdy przeciwnik atakuje figurę, możesz ją przesunąć na bezpieczne pole. Skoczek z c3 może przejść na d5.",[["c3","w",N],["b5","b",P]]),
  ()=>T("a1","a4","Wieża na otwartej kolumnie może kontrolować całą linię.","Wieże najlepiej działają na otwartych lub półotwartych kolumnach.",[["a1","w",R]]),
  ()=>T("c1","f4","Dwa gońce mogą kontrolować jasne i ciemne przekątne.","Para gońców oznacza posiadanie obu gońców, jasnopolowego i ciemnopolowego.",[["c1","w",B],["f1","w",B]]),
  ()=>T("b1","c3","Aktywna figura wywiera presję na ważne pola.","Aktywna figura kontroluje ważne pola, atakuje lub wspiera własne figury.",[["b1","w",N]]),
  ()=>T("b1","c3","Rozwój z tempem oznacza, że ruch jednocześnie rozwija figurę i tworzy groźbę.","Zyskanie tempa oznacza wykonanie ruchu, który jednocześnie rozwija figurę lub tworzy groźbę.",[["b1","w",N]]),
  ()=>T("f4","e5","Bicie w centrum może otworzyć drogę pozostałym figurom.","Bicie pionka w centrum może otworzyć linię i zmienić układ pionków.",[["f4","w",P],["e5","b",P]]),
  ()=>T("e1","e8","Własne pionki ograniczają królowi pole manewru. Wieża potrafi to wykorzystać.","Czarny król jest ograniczony własnymi pionkami f7, g7 i h7. Wieża na e8 daje mata wzdłuż ósmej linii.",[["e1","w",R],["f7","b",P],["g7","b",P],["h7","b",P]],"w","-","-","g1","g8"),
  ()=>T("b6","b7","Hetman i król potrafią wspólnie ograniczyć ruchy samotnego króla.","Hetman daje mata królowi na a8. Biały król na c6 chroni hetmana na b7.",[["b6","w",Q]],"w","-","-","c6","a8"),
  ()=>T("a1","a8","Wieża może odciąć królowi całą linię ucieczki.","Wieża daje mata wzdłuż ósmej linii. Król przeciwnika jest ograniczony własnymi pionkami g7 i h7.",[["a1","w",R],["g7","b",P],["h7","b",P]],"w","-","-","c6","h8"),
  ()=>T("a2","a3","Ruch pionkiem lub bicie przerywa naliczanie ruchów w regule 50 ruchów.","Ruch pionkiem zeruje licznik reguły 50 ruchów. Reguła dotyczy 50 ruchów każdej strony bez bicia i bez ruchu pionkiem.",[["a2","w",P]]),
  ()=>T("b1","c3","Ta sama pozycja może wrócić na planszę więcej niż raz.","Powtórzenie pozycji może prowadzić do remisu. Tutaj ćwiczysz poprawne wykonanie i zapis legalnego ruchu.",[["b1","w",N]]),
  ()=>T("b1","c3","Każda figura ma swoje zasady. Legalny ruch to podstawa fair play.","Fair play oznacza grę uczciwą, przestrzeganie zasad i szacunek dla przeciwnika.",[["b1","w",N]]),
  ()=>M("Przygotuj i wykonaj krótką roszadę","Najpierw otwórz drogę skoczkowi i gońcowi. Dopiero potem wykonaj roszadę, jeśli król i wieża nadal mogą ją wykonać.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"],["b","b8","c6"],["w","f1","c4"],["b","g8","f6"],["w","e1","g1"]]),
  ()=>T("g6","g7","Król przeciwnika ma mało pól. Czy potrafisz zakończyć partię jednym ruchem?","Mat oznacza, że król jest szachowany i nie ma żadnego legalnego sposobu obrony. Sprawdź nie tylko atak na króla, ale też wszystkie pola ucieczki.",[["g6","w",Q]],"w","-","-","f6","h8"),
  ()=>T("a7","a8","Pion dotarł prawie do końca planszy. Czeka go ważna przemiana.","Gdy pionek dojdzie do ostatniego rzędu, musi awansować na hetmana, wieżę, gońca albo skoczka. Nie musi wybierać figury wcześniej zbitej.",[["a7","w",P]],"w","-","-","h1","h8",true),
  ()=>T("c6","e8","Twój król jest szachowany. Zobacz, czy możesz usunąć atakującą figurę.","Gdy jesteś pod szachem, musisz go zlikwidować: odejść królem, zasłonić linię ataku albo zbić atakującą figurę. W tej pozycji goniec może zbić wieżę dającą szacha.",[["c6","w",B],["e8","b",R]],"w","-","-","e1","a8")  ,
  ()=>M("Rozwijaj figury i przygotuj roszadę","W debiucie warto zająć centrum, wyprowadzić skoczki i gońce, a następnie schować króla. Zobacz, jak ruchy współpracują ze sobą.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"],["b","b8","c6"],["w","f1","b5"],["b","a7","a6"],["w","b5","a4"],["b","g8","f6"],["w","e1","g1"]]),
  ()=>M("Poznaj mata szewskiego","Najpierw wyprowadź pionka i gońca, potem hetmana. Szukaj pola f7, które na początku partii jest słabo bronione.",[["w","e2","e4"],["b","e7","e5"],["w","f1","c4"],["b","b8","c6"],["w","d1","h5"],["b","g8","f6"],["w","h5","f7","q"]]),
  ()=>M("Przeprowadź pionka do promocji","Pionek potrzebuje kilku bezpiecznych kroków. Po każdym ruchu przeciwnika sprawdź, czy droga do końca planszy jest wolna.",[["w","a5","a6"],["b","h8","g8"],["w","a6","a7"],["b","g8","f8"],["w","a7","a8","q"]],"7k/8/8/P7/8/8/8/7K w - - 0 1"),
  ()=>M("Wyprowadź figury i zrób roszadę","Roszada jest łatwiejsza, gdy wcześniej wyprowadzisz skoczka i gońca. Nie ruszaj królem ani wieżą, którą chcesz roszować.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"],["b","b8","c6"],["w","f1","c4"],["b","g8","f6"],["w","e1","g1"]]),
  ()=>M("Wygraj centrum i rozwiń skoczka","Pionki w centrum dają przestrzeń. Rozwijaj figury tak, by wspierały centrum i nie blokowały sobie dróg.",[["w","d2","d4"],["b","d7","d5"],["w","c2","c4"],["b","e7","e6"],["w","b1","c3"]]),
  ()=>M("Odeprzyj atak na pionka","Gdy przeciwnik atakuje, nie musisz od razu wymieniać figur. Rozwijaj własne figury i sprawdzaj, czy atakowana figura jest bezpieczna.",[["w","e2","e4"],["b","d7","d5"],["w","e4","d5"],["b","d8","d5"],["w","b1","c3"]]),
  ()=>M("Znajdź bezpieczne pole dla króla","Król nie może wejść pod atak. Czasem najlepszą obroną jest spokojne odejście na bezpieczne pole.",[["w","e1","f1"],["b","h8","g8"],["w","f1","e2"]],"4r2k/8/8/8/8/8/8/4K3 w - - 0 1"),
  ()=>T("a2","a4","Pionki mogą zdobywać przestrzeń na skrzydle. Sprawdź, czy droga przed pionkiem jest wolna.","Pionek przesuwa się do przodu, a z pola początkowego może wykonać ruch o dwa pola.",[["a2","w",P]]),
  ()=>M("Rozwijaj figury bez pośpiechu","Wykonaj kilka naturalnych ruchów rozwoju i zobacz, jak figury wspierają centrum.",fromSAN(["e4","e5","Nf3","Nc6","Bc4","Bc5","d3","d6"])),
  ()=>M("Wymień się w centrum","Zajmij centrum i przeprowadź wymianę pionków, zwracając uwagę na otwierające się linie.",fromSAN(["d4","d5","c4","e6","cxd5","exd5"])),
  ()=>M("Zagraj o otwartą linię","Rozwiń figury, a następnie przygotuj otwartą kolumnę dla wieży.",fromSAN(["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6"])),
  ()=>M("Skoczkiem do centrum","Rozwiń skoczki i ustaw jednego z nich na aktywnym polu.",fromSAN(["e4","e5","Nf3","Nc6","Nc3","Nf6"])),
  ()=>M("Przygotuj bezpieczną pozycję","Rozwijaj figury, a następnie wykonaj roszadę, jeśli droga jest wolna.",fromSAN(["e4","e5","Nf3","Nc6","Bc4","Bc5","O-O"])),
  ()=>M("Zagraj aktywnie gońcem","Otwórz przekątną, wyprowadź gońca i wesprzyj go ruchem pionka.",fromSAN(["e4","e5","Nf3","Nc6","Bc4","Bc5","d3","d6"])),
  ()=>M("Przygotuj atak w centrum","Zajmij centrum i rozwiń figury, zanim rozpoczniesz dalsze działania.",fromSAN(["d4","d5","c4","e6","Nc3","Nf6","Nf3","Be7"])),
  ()=>M("Zakończ debiut spokojnie","Dokończ rozwój i zabezpiecz króla. Nie wyprowadzaj hetmana bez potrzeby.",fromSAN(["e4","e5","Nf3","Nc6","Bc4","Bc5","O-O","Nf6"]))

 ];
 // Pierwsze lekcje prowadzą od prostych ruchów do krótkich, zrozumiałych planów.
 // Każda sekwencja ma kilka ruchów uczennicy, ale przeciwnik odpowiada spokojnie i przewidywalnie.
 const guided=[
  ()=>M("Zagraj dwa spokojne ruchy pionkiem","Zacznij od zajęcia centrum. Po odpowiedzi przeciwnika wykonaj drugi ruch pionkiem, nie spiesząc się z wyprowadzaniem figur.",[["w","e2","e4"],["b","e7","e5"],["w","d2","d4"]]),
  ()=>M("Otwórz drogę skoczkowi","Najpierw zajmij centrum pionkiem. Potem wyprowadź skoczka na aktywne pole.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"]]),
  ()=>M("Wyprowadź skoczka i gońca","Skoczek i goniec najlepiej czują się poza polami początkowymi. Otwórz drogę pionkiem, a potem rozwiń obie figury.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"],["b","b8","c6"],["w","f1","c4"]]),
  ()=>M("Zajmij centrum dwoma pionkami","Pionki w centrum pomagają zdobyć przestrzeń. Wykonaj dwa naturalne ruchy i zobacz, jak zmienia się pozycja.",[["w","d2","d4"],["b","d7","d5"],["w","e2","e3"]]),
  ()=>M("Przygotuj rozwój figur","Zajmij centrum, a następnie wyprowadź skoczka. Nie trzeba ruszać wieloma figurami naraz.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"],["b","b8","c6"],["w","d2","d4"]]),
  ()=>M("Wykonaj bezpieczne bicie pionkiem","Najpierw ustaw pionka w centrum. Gdy przeciwnik podejdzie swoim pionkiem, odpowiedz biciem po skosie.",[["w","e2","e4"],["b","d7","d5"],["w","e4","d5"]]),
  ()=>M("Otwórz linię dla wieży","Najpierw przesuń pionka z drogi wieży. Potem zobacz, jak wieża może wykorzystać otwartą kolumnę.",[["w","a2","a4"],["b","h7","h6"],["w","a1","a3"]],"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"),
  ()=>M("Rozwiń gońca po przekątnej","Otwórz przekątną ruchem pionka, a potem wyprowadź gońca. To prosty sposób na rozpoczęcie rozwoju.",[["w","e2","e4"],["b","e7","e5"],["w","f1","c4"]]),
  ()=>M("Przeskocz skoczkiem do centrum","Najpierw otwórz drogę pionkiem. Następnie wyprowadź skoczka, który może przeskakiwać inne figury.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"]]),
  ()=>M("Rozwiń oba skoczki","Wyprowadź pierwszego skoczka, odpowiedz na ruch przeciwnika, a potem rozwiń drugiego. Nie musisz atakować od razu.",[["w","e2","e4"],["b","e7","e5"],["w","g1","f3"],["b","b8","c6"],["w","b1","c3"]])
 ];

 const practiceLines=[
  ["e4","e5","Nf3","Nc6","Bc4","Bc5","d3","d6","Nc3","Nf6"],
  ["e4","e5","Nf3","Nc6","Bb5","a6","Ba4","Nf6","O-O","Be7"],
  ["d4","d5","c4","e6","Nc3","Nf6","Bg5","Be7","e3","O-O"],
  ["e4","c5","Nf3","d6","d4","cxd4","Nxd4","Nf6","Nc3","a6"],
  ["e4","e6","d4","d5","Nc3","Bb4","e5","c5","a3","Bxc3+","bxc3"],
  ["e4","e5","f4","exf4","Nf3","g5","h4","g4","Ne5"],
  ["d4","d5","Nf3","Nf6","Bf4","e6","e3","c5","c3","Nc6"],
  ["e4","c6","d4","d5","Nc3","dxe4","Nxe4","Bf5","Ng3","Bg6"],
  ["e4","d5","exd5","Qxd5","Nc3","Qa5","d4","Nf6","Nf3"],
  ["c4","e5","Nc3","Nf6","g3","d5","cxd5","Nxd5","Bg2","Nb6"]
 ];
 const fromSAN=line=>{const game=new Chess(),steps=[];for(const san of line){const move=game.move(san);if(!move)throw new Error("Nielegalny ruch w sekwencji kursu: "+san);steps.push([move.color,move.from,move.to,move.promotion]);}return steps;};
 for(let i=10;i<55;i++){const line=practiceLines[(i-10)%practiceLines.length];guided[i]=()=>M("Przećwicz: "+lessons[i].title,lessons[i].explain+" Wykonaj cały plan, obserwując odpowiedzi przeciwnika. Po każdym ruchu sprawdź, co zmieniło się na planszy.",fromSAN(line));}
 // Każda lekcja korzysta z własnego zadania z tablicy tasks.
 // Nie nadpisujemy ich powtarzalnymi sekwencjami debiutowymi.
 // Zadania T() zawierają też specjalnie przygotowane pozycje środkowej gry i końcówek.
 if(!tasks[id])throw new Error("Brak zadania dla lekcji "+(id+1));
 const challenge=tasks[id]();
 // Lekcja 1: oba podstawowe ruchy pionka z e2 są poprawne.
 if(id===0)challenge.goal=(game,move)=>move.from==="e2"&&(move.to==="e3"||move.to==="e4");
 // Cele specjalnych lekcji oceniamy po regułach szachowych.
 if(id===60)challenge.goal=(game,move)=>move.flags.includes("k")||move.flags.includes("q");
 if(id===61)challenge.goal=(game,move)=>{game.move({from:move.from,to:move.to,promotion:"q"});const ok=game.isCheckmate();game.undo();return ok};
 if(id===62)challenge.goal=(game,move)=>!!move.promotion;
 if(id===63)challenge.goal=(game,move)=>{game.move({from:move.from,to:move.to,promotion:"q"});const ok=!game.isCheck();game.undo();return ok};
 // Cele taktyczne oceniamy po rezultacie ruchu, a nie po zaprogramowanym polu docelowym.
 const rule=challenge.why.toLowerCase();
 if(rule.includes("daje mata")||rule.includes("daje mat")||rule.includes("mat wzdłuż")||rule.includes("hetman daje mata")||rule.includes("wieża daje mata")){
  challenge.goal=(game,move)=>{game.move({from:move.from,to:move.to,promotion:"q"});const ok=game.isCheckmate();game.undo();return ok};
 }else if(rule.includes("szach")&& (rule.includes("atak")||rule.includes("króla")||rule.includes("król jest"))){
  challenge.goal=(game,move)=>{game.move({from:move.from,to:move.to,promotion:"q"});const ok=game.isCheck();game.undo();return ok};
 }
 return challenge;
}


function auditAllLessons(){
 const failures=[];
 for(let id=0;id<80;id++){
  try{
   const challenge=lessonTask(id);
   if(challenge.steps){
    const test=new Chess(challenge.game.fen());
    for(let n=0;n<challenge.steps.length;n++){
     const step=challenge.steps[n];
     if(test.turn()!==step.color)throw new Error("zła kolejność kolorów przy ruchu "+(n+1));
     const move=test.moves({square:step.from,verbose:true}).find(m=>m.to===step.to&&(!step.promotion||m.promotion===step.promotion));
     if(!move)throw new Error("nielegalny ruch "+step.from+"-"+step.to+" przy kroku "+(n+1));
     test.move({from:step.from,to:step.to,promotion:step.promotion||"q"});
    }
    if(!challenge.steps.some(step=>step.color==="w"))throw new Error("brak ruchu uczennicy");
   }else{
    const legal=challenge.game.moves({verbose:true});
    const accepted=legal.some(move=>challenge.goal?challenge.goal(challenge.game,move):(move.from===challenge.move.from&&move.to===challenge.move.to));
    if(!accepted)throw new Error("brak legalnego ruchu zaliczającego zadanie");
   }
  }catch(error){failures.push({lesson:id+1,error:error.message});}
 }
 console.info("[MamaChess] Audyt lekcji: "+(80-failures.length)+"/80 pozycji i rozwiązań poprawnych.",failures);
 return failures;
}
const lessonAuditFailures=auditAllLessons();
const coachSVG='<svg class="coach-avatar" viewBox="0 0 140 150" role="img" aria-label="Trener szachowy MamaChess"><defs><linearGradient id="coachCoat" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#334967"/><stop offset="1" stop-color="#172840"/></linearGradient><linearGradient id="coachSkin" x1="0" x2="1"><stop stop-color="#f2c9a7"/><stop offset="1" stop-color="#d99d79"/></linearGradient></defs><ellipse cx="70" cy="142" rx="48" ry="7" fill="#16263b" opacity=".12"/><path d="M22 137 Q25 92 48 88 L92 88 Q116 97 119 137Z" fill="url(#coachCoat)"/><path d="M51 89 L70 113 L88 89 L80 137 L61 137Z" fill="#f3f0e9"/><path d="M49 90 L70 111 L61 124 L42 97Z M91 90 L70 111 L80 124 L99 97Z" fill="#d2ad68"/><path d="M43 47 Q42 13 70 12 Q100 14 99 49 L95 75 Q88 94 70 95 Q51 92 45 74Z" fill="url(#coachSkin)"/><path d="M42 49 Q34 19 58 8 Q89 -1 103 26 Q109 39 99 54 L93 36 Q75 42 57 29 Q54 43 42 49Z" fill="#5a4438"/><path d="M45 47 Q37 31 44 19 Q33 30 39 49Z M96 45 Q105 29 98 18 Q111 30 101 50Z" fill="#46372f"/><path d="M55 56 Q61 51 66 56 M76 56 Q83 51 88 56" fill="none" stroke="#573d34" stroke-width="2.6" stroke-linecap="round"/><circle cx="61" cy="61" r="2.6" fill="#283448"/><circle cx="82" cy="61" r="2.6" fill="#283448"/><path d="M70 63 L67 73 L73 74" fill="none" stroke="#bd8064" stroke-width="1.8" stroke-linecap="round"/><path d="M61 81 Q70 87 80 80" fill="none" stroke="#8e5148" stroke-width="2.3" stroke-linecap="round"/><path d="M48 43 Q56 34 66 41 M75 41 Q86 33 94 43" fill="none" stroke="#4b3932" stroke-width="3" stroke-linecap="round"/></svg>';
const trainerNames={Leon:"Leon",Magnus:"Magnus",Pawn:"Pawn"};
function trainerAvatar(){
 if(p.coach==="Pawn")return '<div class="coach-pawn-avatar" role="img" aria-label="Pionek Pawn">♟</div>';
 if(p.coach==="Magnus")return '<div class="coach-magnus-avatar" role="img" aria-label="Trener Magnus">♞</div>';
 return coachSVG;
}
function coachSay(box,message,tone=""){
 box.innerHTML=trainerAvatar()+'<div class="coach-speech '+tone+'"><b>Trener '+(trainerNames[p.coach]||"Leon")+'</b><span>'+message+'</span></div>';
}
function finishLesson(id,overlay,scoreText,special=false){
 const first=!special&&!p.done.includes(id);
 const specialFirst=special&&!p.specialBestMoveClaimed;
 if(first){p.done.push(id);p.done.sort((a,b)=>a-b);p.lessons=p.done.length;p.xp+=10;practice();save()}
 else if(specialFirst){p.specialBestMoveClaimed=true;p.xp+=10;practice();save()}
 overlay.innerHTML='<div class="lesson-modal lesson-result"><div class="result-medal">'+(special?'<span class="double-exclaim-badge">!!</span>':"♟")+'</div><span class="tag">LEKCJA UKOŃCZONA</span><h2>Świetny ruch!</h2><p>'+scoreText+'</p><div class="result-xp">+'+((first||specialFirst)?10:0)+' XP</div><button class="primary-button close-result">Wróć do kursu</button></div>';
 overlay.querySelector(".close-result").onclick=()=>{overlay.remove();renderLessons()};
}
function runBoardLesson(id,challenge,special=false){
 let from=null,finished=false;
 const overlay=document.createElement("div");overlay.className="lesson-overlay";
 overlay.innerHTML='<div class="lesson-modal lesson-experience lesson-board-modal"><button class="modal-close" aria-label="Zamknij lekcję">×</button><div class="lesson-modal-top"><span class="lesson-step"></span><span class="lesson-xp">+10 XP</span></div><div class="lesson-progress"><span style="width:0%"></span></div><div class="lesson-kind">ZADANIE PRAKTYCZNE</div><h2 class="lesson-prompt"></h2><div class="lesson-coach"></div><p class="lesson-instruction-text"></p><div class="lesson-board chessboard"></div><section class="lesson-teaching" hidden><div class="lesson-teaching-kicker">WIEDZA Z TEJ LEKCJI</div><h3>Zapamiętaj tę zasadę</h3><p class="lesson-teaching-text"></p><div class="lesson-teaching-example"></div><button type="button" class="primary-button lesson-complete-button">Zrozumiałam, odbierz XP</button></section><div class="lesson-feedback" aria-live="polite"></div><div class="lesson-footer"><span class="lesson-count">Wykonaj zadanie na planszy</span></div></div>';
 document.body.append(overlay);
 const board=overlay.querySelector(".lesson-board"),feedback=overlay.querySelector(".lesson-feedback"),coach=overlay.querySelector(".lesson-coach");
 overlay.querySelector(".lesson-step").textContent=special?"WYZWANIE SPECJALNE · !!":"LEKCJA "+String(id+1).padStart(2,"0");
 overlay.querySelector(".lesson-prompt").textContent=challenge.prompt;
 overlay.querySelector(".lesson-instruction-text").textContent=challenge.steps?"Wykonaj kolejne etapy planu. Po Twoim ruchu przeciwnik odpowie automatycznie.":"Kliknij figurę, a potem jedno z oznaczonych pól. Wszystkie figury poruszają się zgodnie z prawdziwymi zasadami szachów.";
 const sideName=challenge.game.turn()==="w"?"białą":"czarną";
 coachSay(coach,"Cześć! Jestem Leon. Wybierz "+sideName+" figurę na planszy. Pokażę Ci jej legalne ruchy.");
 const close=()=>{selected=null;overlay.remove()};overlay.querySelector(".modal-close").onclick=close;
 function hintSquares(){
  if(challenge.steps)return [challenge.steps[challenge.stepIndex]?.from||challenge.move.from];
  if(!challenge.goal)return [challenge.move.from];
  const hints=[];
  for(let rank=0;rank<8;rank++)for(let file=0;file<8;file++){
   const sq=String.fromCharCode(97+file)+(rank+1),piece=challenge.game.get(sq);
   if(!piece||piece.color!==challenge.game.turn())continue;
   const moves=challenge.game.moves({square:sq,verbose:true});
   if(moves.some(move=>{try{return challenge.goal(challenge.game,move)}catch(e){return false}}))hints.push(sq);
  }
  return hints.length?hints:[challenge.move.from];
 }
 function draw(wrong=null,showHints=false){
  const legal=from?challenge.game.moves({square:from,verbose:true}):[];
  board.innerHTML=boardHTML(challenge.game,wrong,legal,false,from);
  if(showHints)hintSquares().forEach(sq=>board.querySelector('[data-sq="'+sq+'"]')?.classList.add("hint-piece"));
  board.querySelectorAll("[data-sq]").forEach(cell=>cell.onclick=()=>click(cell.dataset.sq));
 }
 function explainWrong(sq,attempt){
  const piece=challenge.game.get(attempt);
  if(!piece)return "To pole jest puste. Wybierz figurę, która stoi na planszy.";
  const names={p:"Pionek",r:"Wieża",n:"Skoczek",b:"Goniec",q:"Hetman",k:"Król"};
  const movement={p:"Pionek idzie do przodu, a bije po skosie.",r:"Wieża porusza się tylko po rzędach i kolumnach.",n:"Skoczek porusza się w kształcie litery L.",b:"Goniec porusza się wyłącznie po przekątnych.",q:"Hetman porusza się po liniach prostych i przekątnych.",k:"Król porusza się o jedno pole i nie może wejść pod szacha."};
  return names[piece.type]+": "+movement[piece.type]+" To pole nie jest legalnym celem.";
 }
 function click(sq){
  if(finished)return;
  if(from){
   const clickedPiece=challenge.game.get(sq);
   if(clickedPiece&&clickedPiece.color===challenge.game.turn()&&sq!==from){from=sq;draw();feedback.textContent="Zaznaczono inną figurę. Kropki pokazują jej legalne ruchy.";feedback.className="lesson-feedback";coachSay(coach,"Możesz zmienić wybraną figurę. Kropki pokazują jej dozwolone ruchy.");return}
   const legal=challenge.game.moves({square:from,verbose:true}),candidate=legal.find(m=>m.to===sq);
   if(candidate){
    if(challenge.steps){
    const expected=challenge.steps[challenge.stepIndex];
    const acceptsEitherOpeningPawn=id===64&&challenge.stepIndex===0&&candidate.from==="e2"&&["e3","e4"].includes(candidate.to);
    if(!expected||(!acceptsEitherOpeningPawn&&(candidate.from!==expected.from||candidate.to!==expected.to))||(expected.promotion&&candidate.promotion!==expected.promotion)){
     from=null;draw(sq,true);feedback.textContent="To legalny ruch, ale w tej lekcji szukamy innego planu. Niebieska figura podpowiada kolejny krok.";feedback.className="lesson-feedback bad";
     coachSay(coach,"Spokojnie. W tej lekcji wykonujemy plan etapami. Niebieskie podświetlenie wskazuje figurę potrzebną do następnego kroku.","error");return;
    }
    const played=challenge.game.move({from:candidate.from,to:candidate.to,promotion:expected.promotion||"q"});
    challenge.playedSAN.push(played.san);challenge.stepIndex++;from=null;selected=null;
    while(challenge.stepIndex<challenge.steps.length&&challenge.steps[challenge.stepIndex].color!=="w"){
     const reply=challenge.steps[challenge.stepIndex];
     const replyMove=challenge.game.moves({square:reply.from,verbose:true}).find(m=>m.to===reply.to);
     if(!replyMove)throw new Error("Nielegalna odpowiedź przeciwnika w lekcji "+(id+1));
     const made=challenge.game.move({from:reply.from,to:reply.to,promotion:reply.promotion||"q"});
     challenge.playedSAN.push(made.san);challenge.stepIndex++;
    }
    const userTotal=challenge.steps.filter(step=>step.color==="w").length;
    const userDone=challenge.steps.slice(0,challenge.stepIndex).filter(step=>step.color==="w").length;
    overlay.querySelector(".lesson-progress span").style.width=Math.round(challenge.stepIndex/challenge.steps.length*100)+"%";
    overlay.querySelector(".lesson-count").textContent="Twój ruch: "+userDone+" / "+userTotal;
    if(challenge.stepIndex>=challenge.steps.length){
     finished=true;coachSay(coach,"Świetnie! Udało Ci się przeprowadzić cały plan. Zobacz, jak kolejne ruchy złożyły się w jedną całość.","success");
     feedback.textContent="Cała sekwencja wykonana poprawnie.";feedback.className="lesson-feedback good";
     draw();const teaching=overlay.querySelector(".lesson-teaching");teaching.hidden=false;
     teaching.querySelector(".lesson-teaching-text").textContent=challenge.why;
     teaching.querySelector(".lesson-teaching-example").textContent="Przebieg: "+challenge.playedSAN.join(" · ")+". Każdy ruch przygotował kolejny etap planu.";
     overlay.querySelector(".lesson-count").textContent="Wszystkie ruchy wykonane · podsumowanie";
     overlay.querySelector(".lesson-complete-button").onclick=()=>finishLesson(id,overlay,challenge.why,special);
    }else{
     feedback.textContent="Dobry ruch: "+played.san+". Przeciwnik odpowiedział. Czas na kolejny etap.";
     feedback.className="lesson-feedback good";coachSay(coach,"Dobrze! Teraz spójrz na nową pozycję i znajdź następny krok planu.");
     draw();
    }
    return;
   }
   const achievesGoal=challenge.goal?challenge.goal(challenge.game,candidate):(candidate.from===challenge.move.from&&candidate.to===challenge.move.to);
    if(achievesGoal){
     const played=challenge.game.move({from:candidate.from,to:candidate.to,promotion:"q"});finished=true;from=null;selected=null;
     const explain=special?"Skoczek z f3 bije pionka na e5. Dzięki temu zdobywa materiał, a jego ruch wykorzystuje taktyczne ustawienie figur.":challenge.why;
     coachSay(coach,"Poprawnie! Zobacz teraz, jaka zasada kryje się za tym ruchem.","success");
     if(special){if(!p.achievements.includes("double-exclamation"))p.achievements.push("double-exclamation");save();const badge=document.createElement("div");badge.className="blue-double-badge";badge.textContent="!!";coach.append(badge)}
     feedback.textContent=(special?"!! Najlepszy ruch! ":"Dobre rozwiązanie! ")+played.san+" · Czas na krótką lekcję.";
     feedback.className="lesson-feedback good";
     draw();
     const teaching=overlay.querySelector(".lesson-teaching");
     teaching.hidden=false;
     teaching.querySelector(".lesson-teaching-text").textContent=explain;
     teaching.querySelector(".lesson-teaching-example").textContent="W tej pozycji: "+played.san+" ("+played.from+" → "+played.to+"). Wartość lekcji: rozpoznawanie tej zasady i szukanie podobnych okazji w kolejnych partiach.";
     overlay.querySelector(".lesson-progress span").style.width="100%";
     overlay.querySelector(".lesson-count").textContent="Zadanie wykonane · podsumowanie";
     overlay.querySelector(".lesson-complete-button").onclick=()=>finishLesson(id,overlay,special?"Najlepszy ruch! Zdobyto osiągnięcie „Ruch na 2 wykrzykniki”.":explain,special);
     return;
    }
    const san=candidate.san,fromSq=candidate.from;
    from=null;draw(sq,true);feedback.textContent="Jeszcze nie. Niebieskie pole pokazuje figurę, którą warto teraz ruszyć.";feedback.className="lesson-feedback bad";
    coachSay(coach,"Spróbuj jeszcze raz. Podświetliłem na niebiesko figurę, która może wykonać ruch potrzebny do rozwiązania zadania.","error");
    return;
   }
   if(sq===from){from=null;draw();coachSay(coach,"Odznaczyłem figurę. Wybierz dowolną własną figurę.");return}
   const attempted=from;from=null;draw(sq,true);feedback.textContent="To pole nie pasuje do zasad. Niebieskie pole podpowiada, którą figurę wybrać.";feedback.className="lesson-feedback bad";
   coachSay(coach,explainWrong(sq,attempted)+" Podświetlona na niebiesko figura ma ruch, którego szukamy.","error");return;
  }
  const pc=challenge.game.get(sq);
  if(pc&&pc.color===challenge.game.turn()){
   from=sq;draw();feedback.textContent="Wybrano "+({p:"pionka",r:"wieżę",n:"skoczka",b:"gońca",q:"hetmana",k:"króla"}[pc.type])+".";
   coachSay(coach,"Dobrze, zaznaczyłaś figurę. Kropki pokazują wszystkie jej legalne ruchy. Zwróć uwagę na cel zadania.");
  }else{
   feedback.textContent="Wybierz własną figurę.";feedback.className="lesson-feedback";
   coachSay(coach,"To pole nie zawiera Twojej figury. Wybierz "+(challenge.game.turn()==="w"?"białą":"czarną")+" figurę, którą chcesz ruszyć.");
  }
 }
 draw();
}
function lesson(id){
  if(!lessonUnlocked(id))return;
  try{runBoardLesson(id,lessonTask(id));}catch(error){console.error("Błąd lekcji "+(id+1)+":",error);const notice=document.createElement("div");notice.className="lesson-overlay";notice.innerHTML='<div class="lesson-modal"><button class="modal-close" aria-label="Zamknij">×</button><h2>Nie udało się uruchomić lekcji</h2><p>Wystąpił problem z przygotowaniem tej pozycji. Postęp nie zostanie zmieniony.</p><p class="lesson-feedback bad"></p></div>';notice.querySelector(".lesson-feedback").textContent="Błąd techniczny lekcji "+(id+1)+". Spróbuj ponownie później.";notice.querySelector(".modal-close").onclick=()=>notice.remove();document.body.append(notice)}
 }
function bestMoveLesson(){
 const fen="rnb1k1r1/p1q2ppp/2p2n2/1p1pp3/4P3/BBP1RN2/P1PP1PPP/R2Q2K1 w - - 0 1";
 const game=new Chess(fen),move=game.moves({square:"f3",verbose:true}).find(m=>m.to==="e5");
 if(!move){console.error("Special best move puzzle position invalid");return}
 runBoardLesson(59,{game,move,prompt:"Znajdź najlepszy ruch! Skoczek na f3 może zbić pionka na e5.",why:"Skoczek z f3 bije pionka na e5. To taktyczne uderzenie i najlepszy ruch w zadanej pozycji."},true);
}
const bots=[["bumbum",1,"Niepokonany 💀","💀"],["Oscar",250,"Początkujący","O"],["David",500,"Łagodny","D"],["Emma",750,"Rekreacyjny","E"],["Adrian",1000,"Średniozaawansowany","A"],["[IM] Dawid",2500,"Ekspert","I"],["Levy",2800,"Mistrz","L"],["[GM] Magnus",3400,"Arcymistrz","M"]];
let bot=0,playerColor="w",chess=new Chess(),flipped=false,selected=null,gameRecorded=false,botTimer=null,gameStarted=false,bumbumWins=false,bumbumKingSquare=null,bumbumAnimationStage=0,bumbumKingStartSquare=null;
function botList(){$("#botList").innerHTML=bots.map((b,i)=>'<button type="button" class="bot-choice '+(bot===i?"selected":"")+'" data-bot="'+i+'"><span class="bot-dot">'+b[3]+'</span><span><b>'+b[0]+'</b><small>'+b[2]+'</small></span><span class="bot-elo">'+b[1]+'</span></button>').join("");$$("[data-bot]").forEach(b=>b.addEventListener("click",()=>{bot=+b.dataset.bot;botList();if(gameStarted)drawGame()}))}botList();
const glyph={w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}};
function boardHTML(g,highlight=null,legalSquares=[],orientation=false,selectedSquare=null,showMateMarks=false){
 const a=g.board();let h="",mateWinner=null,mateLoser=null,checkKing=null,kingSquares={w:null,b:null};
 if(showMateMarks&&g.isCheck()){
  const checkedColor=g.turn();
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const piece=a[r][c];if(piece&&piece.type==="k"&&piece.color===checkedColor)checkKing=String.fromCharCode(97+c)+(8-r)}
 }
 if(showMateMarks&&g.isCheckmate()){
  mateLoser=g.turn();mateWinner=mateLoser==="w"?"b":"w";
  for(let r=0;r<8;r++)for(let c=0;c<8;c++){const piece=a[r][c];if(piece&&piece.type==="k")kingSquares[piece.color]=String.fromCharCode(97+c)+(8-r)}
 }
 const glyph={k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"};
 const labels={k:"król",q:"hetman",r:"wieża",b:"goniec",n:"skoczek",p:"pionek"};
 for(let rr=0;rr<8;rr++){const boardRow=orientation?7-rr:rr;
  for(let cc=0;cc<8;cc++){const boardCol=orientation?7-cc:cc,rank=8-boardRow,sq=String.fromCharCode(97+boardCol)+rank,pc=a[boardRow][boardCol],light=(boardRow+boardCol)%2===0;
   const targets=legalSquares.filter(m=>m.to===sq),isLegal=targets.length>0,isCapture=targets.some(m=>m.captured),isBumbumKing=showMateMarks&&bumbumWins&&sq===bumbumKingSquare,isBumbumTarget=showMateMarks&&sq===bumbumKingSquare&&bumbumAnimationStage>0,isWinnerKing=!!pc&&pc.type==="k"&&pc.color===mateWinner,isLoserKing=!!pc&&pc.type==="k"&&pc.color===mateLoser;
   h+='<button type="button" aria-label="'+sq+(pc?', '+(pc.color==="w"?"białe ":"czarne ")+labels[pc.type]:"")+'" class="square '+(light?'light':'dark')+(selectedSquare===sq?' selected':'')+(highlight===sq?' puzzle-selected wrong-move':'')+(isLegal?' legal-target':'')+(isWinnerKing?' mate-winning-square':'')+(isLoserKing?' mate-losing-square':'')+(checkKing===sq?' king-in-check':'')+'" data-sq="'+sq+'">'+
    ((pc||isBumbumKing)?'<span class="piece-glyph '+((isBumbumKing?playerColor:pc.color)==="w"?"piece-white":"piece-black")+(isLoserKing?" mate-loser-king":"")+(isBumbumKing?" bumbum-captured-king":"")+(isBumbumTarget?" bumbum-target-king":"")+'" aria-hidden="true">'+glyph[isBumbumKing?"k":pc.type]+'</span>':"")+
    (isWinnerKing?'<span class="mate-crown" aria-label="Zielona korona zwycięzcy">♛</span>':"")+
    (isLoserKing?'<span class="mate-loser-mark" aria-label="Przewrócony król">♚</span>':"")+(isBumbumTarget&&bumbumAnimationStage===1?'<span class="bumbum-hand stage-1" aria-label="Bumbum sięga po króla">🫳</span>':"")+(isBumbumKing?'<span class="mate-loser-mark" aria-label="Król zbity przez bumbuma">💥</span>':"")+
    (highlight===sq?'<span class="wrong-x" aria-hidden="true">×</span>':"")+
    (isLegal?'<span class="'+(isCapture?'move-capture':'move-dot')+'" aria-hidden="true"></span>':"")+
    (cc===0?'<span class="coord rank">'+rank+'</span>':"")+(rr===7?'<span class="coord file">'+String.fromCharCode(97+boardCol)+'</span>':"")+'</button>';
  }
 }
 if(showMateMarks&&bumbumWins)h+='<div class="bumbum-mate-banner"><span class="mate-stamp">♚</span><strong>MAT!</strong><small>BUMBUM WYGRYWA 💀</small></div>';
 return h;
}

let analysisWorker=null,analysisBusy=false;
const STOCKFISH_CDN_CANDIDATES=[
 "https://unpkg.com/stockfish@19.0.2/bin/",
 "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/"
];
async function createAnalysisWorker(onStatus){
 onStatus&&onStatus("Pobieram plik Stockfish…");
 let engineSource=null,engineBase=null,lastError=null;
 for(const base of STOCKFISH_CDN_CANDIDATES){
  try{
   const response=await fetch(base+"stockfish-19-lite-single.js",{mode:"cors",cache:"no-cache"});
   if(!response.ok)throw new Error("HTTP "+response.status);
   const source=await response.text();
   if(!source.includes("stockfish")&&!source.includes("Stockfish")&&!source.includes("Module"))
    throw new Error("CDN zwrócił nieprawidłowy plik silnika.");
   engineSource=source;engineBase=base;break;
  }catch(error){lastError=error;}
 }
 if(!engineSource)throw new Error("Nie można pobrać Stockfisha z dostępnych serwerów. "+(lastError&&lastError.message||"Sprawdź połączenie."));
 const bootstrap='var Module={locateFile:function(path){return "'+engineBase+'"+path;},onAbort:function(reason){postMessage("ENGINE_ERROR: "+reason);}};\n';
 const blob=new Blob([bootstrap,engineSource],{type:"text/javascript"});
 const workerUrl=URL.createObjectURL(blob);
 try{
  const worker=new Worker(workerUrl);
  worker._bootstrapUrl=workerUrl;
  return worker;
 }catch(error){URL.revokeObjectURL(workerUrl);throw error;}
}
function waitEngineMessage(worker,match,timeout=30000){
 return new Promise((resolve,reject)=>{
  if(worker._startupError){reject(worker._startupError);return;}
  const cleanup=()=>{clearTimeout(timer);worker.removeEventListener("message",handler);worker.removeEventListener("error",onError);};
  const timer=setTimeout(()=>{cleanup();reject(new Error("Stockfish nie odpowiedział w wyznaczonym czasie. Sprawdź dostęp do jsDelivr oraz pobranie pliku WASM."));},timeout);
  const handler=event=>{
   const line=String(event.data||"");
   if(line.startsWith("ENGINE_ERROR:")){cleanup();reject(new Error(line.slice(13).trim()));return;}
   if(match(line)){cleanup();resolve(line);}
  };
  const onError=event=>{cleanup();reject(new Error("Błąd Workera Stockfish: "+(event.message||"nie udało się załadować silnika")));};
  worker.addEventListener("message",handler);worker.addEventListener("error",onError);
  if(worker._startupError){cleanup();reject(worker._startupError);}
 });
}
async function engineAnalyzeFen(worker,fen,depth=9){
 const result={score:null,mate:null,bestmove:null};
 const done=waitEngineMessage(worker,line=>line.startsWith("bestmove "));
 const onInfo=event=>{
  const line=String(event.data||"");
  const score=line.match(/\bscore (cp|mate) (-?\d+)/);
  if(score){if(score[1]==="cp"){result.score=Number(score[2]);result.mate=null;}else{result.mate=Number(score[2]);result.score=Number(score[2])<0?-30000:30000;}}
 };
 worker.addEventListener("message",onInfo);
 worker.postMessage("position fen "+fen);worker.postMessage("go depth "+depth);
 const line=await done;worker.removeEventListener("message",onInfo);
 result.bestmove=(line.match(/^bestmove (\S+)/)||[])[1]||null;return result;
}
function uciMove(move){return move.from+move.to+(move.promotion||"");}
function formatEval(value,mate){
 if(mate!==null&&mate!==undefined)return "Mat w "+Math.abs(mate);
 const n=(value||0)/100;return (n>0?"+":"")+n.toFixed(1);
}
function qualityLabel(loss,isBest,sacrifice){
 if(isBest&&sacrifice&&loss<=18)return ["!!","brilliant"];
 if(loss<=18)return ["!","good"];
 if(loss<=55)return ["?!","inaccuracy"];
 if(loss<=140)return ["?","mistake"];
 return ["??","blunder"];
}
async function analyzeFinishedGame(){
 if(analysisBusy||!chess.isGameOver())return;
 analysisBusy=true;
 const button=$("#analyzeGameBtn");if(button){button.disabled=true;button.textContent="Analizuję…";}
 const overlay=document.createElement("div");overlay.className="analysis-overlay";
 overlay.innerHTML='<section class="analysis-modal"><button class="modal-close" type="button" aria-label="Zamknij analizę">×</button><div class="eyebrow">MAMACHESS ENGINE</div><h2>Analiza partii</h2><p class="analysis-progress">Uruchamiam silnik szachowy…</p><div class="analysis-results"></div><div class="analysis-legend"><span>!! genialny ruch</span><span>! dobry ruch</span><span>?! niedokładność</span><span>? błąd</span><span>?? poważny błąd</span></div></section>';
 document.body.append(overlay);overlay.querySelector(".modal-close").onclick=()=>overlay.remove();
 const progress=overlay.querySelector(".analysis-progress"),results=overlay.querySelector(".analysis-results");
 try{
  progress.textContent="Ładuję Stockfish (około 2 MB)…";
  const worker=await createAnalysisWorker(message=>{if(progress.isConnected)progress.textContent=message;});analysisWorker=worker;
  worker.addEventListener("message",event=>{
   const message=String(event.data||"");
   if(message.startsWith("ENGINE_STATUS:")&&progress.isConnected)
    progress.textContent=message.slice(14).trim();
  });
  const uciReady=waitEngineMessage(worker,line=>line==="uciok",45000);
  worker.postMessage("uci");await uciReady;
  worker.postMessage("setoption name Hash value 32");
  const engineReady=waitEngineMessage(worker,line=>line==="readyok",45000);
  worker.postMessage("isready");await engineReady;
  const moves=chess.history({verbose:true}),replay=new Chess();
  for(let i=0;i<moves.length;i++){
   const played=moves[i],beforeFen=replay.fen();
   progress.textContent="Analiza ruchu "+(i+1)+" z "+moves.length+"…";
   const best=await engineAnalyzeFen(worker,beforeFen,9);
   const piece=replay.get(played.from);
   replay.move({from:played.from,to:played.to,promotion:played.promotion||"q"});
   const after=await engineAnalyzeFen(worker,replay.fen(),9);
   const loss=best.score===null||after.score===null?0:Math.max(0,best.score+after.score);
   const isBest=best.bestmove===uciMove(played);
   const opponentCanTake=replay.moves({verbose:true}).some(m=>m.to===played.to&&m.captured);
   const values={p:1,n:3,b:3,r:5,q:9,k:100};
   const sacrifice=!!piece&&values[piece.type]>=3&&opponentCanTake;
   const [label,kind]=qualityLabel(loss,isBest,sacrifice);
   const whiteEval=replay.turn()==="w"?(after.score??0):-(after.score??0);
   const row=document.createElement("div");row.className="analysis-row";
   row.innerHTML='<span class="analysis-number">'+(Math.floor(i/2)+1)+(played.color==="w"?".":"…")+'</span><b class="analysis-san"></b><strong class="analysis-mark mark-'+kind+'">'+label+'</strong><span class="analysis-eval">'+formatEval(whiteEval,after.mate)+'</span><small></small>';
   row.querySelector(".analysis-san").textContent=played.san;
   row.querySelector("small").textContent=isBest?"Najlepszy ruch silnika":"Strata ok. "+(loss/100).toFixed(2)+" piona";
   results.append(row);
  }
  progress.textContent="Gotowe. Przeanalizowano "+moves.length+" półruchów. Ocena ruchów jest szacowana na podstawie Stockfish.";
 }catch(error){
  console.error("Analiza partii nie powiodła się:",error);
  progress.textContent="Nie udało się uruchomić analizy: "+error.message;
 }finally{
  if(analysisWorker){analysisWorker.terminate();if(analysisWorker._bootstrapUrl)URL.revokeObjectURL(analysisWorker._bootstrapUrl);analysisWorker=null;}
  analysisBusy=false;if(button){button.disabled=false;button.textContent="Analizuj partię";}
 }
}

function recordGameIfFinished(){
 if(!chess.isGameOver()||gameRecorded)return;
 gameRecorded=true;p.games++;
 if(chess.isCheckmate()&&chess.turn()!==playerColor){p.wins++;p.xp+=20;p.elo+=12;$("#gameStatus").textContent="Mat! Wygrywasz partię. +20 XP";}
 else if(chess.isCheckmate()){$("#gameStatus").textContent="Mat. Tym razem wygrywa bot.";}
 else{p.draws++;$("#gameStatus").textContent="Remis. Dobra partia!";}
 save();
}
function startGame(color){
 clearTimeout(botTimer);
 playerColor=color;flipped=color==="b";chess=new Chess();selected=null;gameRecorded=false;gameStarted=true;bumbumWins=false;bumbumKingSquare=null;bumbumAnimationStage=0;
 const picker=$("#colorPicker"),layout=$("#playLayout");
 if(picker)picker.hidden=true;
 if(layout)layout.hidden=false;
 try{
  drawGame();
  if(chess.turn()!==playerColor)botTimer=setTimeout(()=>{if(gameStarted&&!chess.isGameOver()&&chess.turn()!==playerColor)botMove()},500);
 }catch(error){
  console.error("Nie udało się rozpocząć partii:",error);
  const status=$("#gameStatus");if(status)status.textContent="Nie udało się uruchomić planszy. Odśwież stronę i spróbuj ponownie.";
 }
}
function chooseGameColor(){
 clearTimeout(botTimer);gameStarted=false;selected=null;$("#playLayout").hidden=true;$("#colorPicker").hidden=false;
}
$("#playWhiteBtn").addEventListener("click",event=>{event.preventDefault();startGame("w")});
$("#playBlackBtn").addEventListener("click",event=>{event.preventDefault();startGame("b")});
function drawGame(){
 if(!$("#gameBoard"))return;
 let b=bots[bot];$("#opponentName").textContent=b[0];$("#opponentRating").textContent=b[1]+" ELO · "+b[2];$("#botAvatar").textContent=b[3];
 let legal=selected?chess.moves({square:selected,verbose:true}):[];
 $("#gameBoard").innerHTML=boardHTML(chess,null,legal,flipped,selected,true);
 $$("[data-sq]").forEach(s=>s.onclick=()=>gameClick(s.dataset.sq));
 $("#gameStatus").textContent=bumbumWins?"BUMBUM zbił Twojego króla. MAT! 💀":chess.isGameOver()?(chess.isCheckmate()?(chess.turn()!==playerColor?"Mat! Wygrywasz partię.":"Mat. Tym razem wygrywa bot."):"Partia zakończona remisem."):chess.turn()===playerColor?("Twoja kolej, grasz "+(playerColor==="w"?"białymi":"czarnymi")+"."):"Ruch "+(playerColor==="w"?"czarnych":"białych")+"...";
 const drawBadge=$("#drawResultBadge");if(drawBadge)drawBadge.hidden=!chess.isStalemate();
 const analyzeButton=$("#analyzeGameBtn");if(analyzeButton)analyzeButton.hidden=bumbumWins||!chess.isGameOver();
 recordGameIfFinished();
}
function finishPlayerMove(from,to,promotion="q"){
 try{
  chess.move({from,to,promotion});
  selected=null;drawGame();
  if(!chess.isGameOver()){
   clearTimeout(botTimer);
   botTimer=setTimeout(()=>{if(gameStarted&&!chess.isGameOver()&&chess.turn()!==playerColor)botMove()},400);
  }
 }catch(e){console.warn("Nie udało się wykonać ruchu:",e)}
}
function showPromotionMenu(from,to){
 let menu=$("#promotionMenu");
 if(!menu){
  menu=document.createElement("div");menu.id="promotionMenu";menu.className="promotion-overlay";
  menu.innerHTML='<section class="promotion-dialog" role="dialog" aria-modal="true" aria-labelledby="promotionTitle"><h2 id="promotionTitle">Wybierz figurę</h2><p>Pionek dotarł do ostatniego rzędu. Na co ma awansować?</p><div class="promotion-options"><button type="button" data-promotion="q"><span>♛</span><small>Hetman</small></button><button type="button" data-promotion="r"><span>♜</span><small>Wieża</small></button><button type="button" data-promotion="b"><span>♝</span><small>Goniec</small></button><button type="button" data-promotion="n"><span>♞</span><small>Skoczek</small></button></div></section>';
  document.body.append(menu);
  const style=document.createElement("style");
  style.textContent=".promotion-overlay{position:fixed;inset:0;z-index:30;background:#101b33b8;display:grid;place-items:center;padding:18px}.promotion-dialog{width:min(440px,100%);background:var(--panel,#fff);color:var(--text,#18243a);border-radius:18px;padding:26px;box-shadow:0 24px 80px #0005;text-align:center}.promotion-dialog h2{margin:0 0 8px;font:700 25px 'Playfair Display',serif}.promotion-dialog p{margin:0 0 20px;color:var(--muted,#68758a);font-size:13px;line-height:1.6}.promotion-options{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}.promotion-options button{border:1px solid var(--line,#e3e7ee);border-radius:12px;background:var(--surface,#f7f8fb);padding:12px 5px;cursor:pointer;color:inherit}.promotion-options button:hover,.promotion-options button:focus-visible{border-color:#5c83e8;background:#edf2ff;outline:2px solid #5c83e855}.promotion-options span{display:block;font-size:39px;line-height:1.2}.promotion-options small{display:block;margin-top:6px;font-size:11px;font-weight:700}";
  document.head.append(style);
 }
 menu.querySelectorAll("[data-promotion]").forEach(button=>button.onclick=()=>{
  const choice=button.dataset.promotion;menu.remove();finishPlayerMove(from,to,choice);
 });
 menu.hidden=false;
 menu.querySelector("button")?.focus();
}
function gameClick(sq){
 if(!gameStarted||bumbumWins||chess.isGameOver()||chess.turn()!==playerColor||$("#promotionMenu"))return;
 if(selected===sq){selected=null;drawGame();return}
 if(selected){
  const legal=chess.moves({square:selected,verbose:true});
  const candidate=legal.find(m=>m.to===sq);
  if(candidate){
   if(candidate.promotion){showPromotionMenu(selected,sq);return}
   finishPlayerMove(selected,sq);return;
  }
 }
 const pc=chess.get(sq);
 selected=pc&&pc.color===playerColor?sq:null;
 drawGame();
}
function botMove(){
 if(!gameStarted||bumbumWins||chess.isGameOver()||chess.turn()===playerColor)return;
 if(bot===0){
  const board=chess.board(),botColor=playerColor==="w"?"b":"w";
  for(let row=0;row<8;row++)for(let col=0;col<8;col++){
   const piece=board[row][col],square=String.fromCharCode(97+col)+(8-row);
   if(piece&&piece.type==="k"&&piece.color===playerColor)bumbumKingSquare=square;
   if(piece&&piece.type==="k"&&piece.color===botColor)bumbumKingStartSquare=square;
  }
  if(!bumbumKingSquare||!bumbumKingStartSquare)return;
  selected=null;bumbumAnimationStage=1;drawGame();
  $("#gameStatus").textContent="Bumbum wyciąga rękę po Twojego króla…";
  setTimeout(()=>{
   if(!gameStarted||bot!==0||bumbumWins)return;
   bumbumAnimationStage=2;drawGame();
   $("#gameStatus").textContent="Król Bumbuma rusza w stronę Twojego króla!";
   const boardEl=$("#gameBoard .chessboard"),fromEl=boardEl&&boardEl.querySelector('[data-sq="'+bumbumKingStartSquare+'"]'),toEl=boardEl&&boardEl.querySelector('[data-sq="'+bumbumKingSquare+'"]');
   if(!boardEl||!fromEl||!toEl){finishBumbumCapture();return}
   const pieceEl=fromEl.querySelector(".piece-glyph");
   if(pieceEl)pieceEl.style.opacity="0";
   const moving=document.createElement("span");
   moving.className="bumbum-moving-king piece-glyph "+(botColor==="w"?"piece-white":"piece-black");
   moving.textContent="♚";moving.setAttribute("aria-label","Król Bumbuma");
   const fromRect=fromEl.getBoundingClientRect(),boardRect=boardEl.getBoundingClientRect();
   moving.style.left=(fromRect.left-boardRect.left+boardEl.scrollLeft)+"px";
   moving.style.top=(fromRect.top-boardRect.top+boardEl.scrollTop)+"px";
   boardEl.appendChild(moving);
   const toRect=toEl.getBoundingClientRect();
   const x=toRect.left-fromRect.left,y=toRect.top-fromRect.top;
   const animation=moving.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate("+x+"px,"+y+"px) scale(1.12)"}],{duration:1100,easing:"cubic-bezier(.2,.75,.25,1)",fill:"forwards"});
   animation.onfinish=()=>{moving.remove();finishBumbumCapture()};
  },650);
  function finishBumbumCapture(){
   if(!gameStarted||bot!==0||bumbumWins)return;
   chess.remove(bumbumKingSquare);bumbumWins=true;bumbumAnimationStage=3;drawGame();
   $("#gameStatus").textContent="MAT! Król Bumbuma zbił Twojego króla. 💀";
  }
  return;
 }
 const moves=chess.moves({verbose:true});
 if(!moves.length){drawGame();return}
 // Preferuj mata, potem szacha i bicie. Odrzuć ruchy, po których bot sam pozostaje pod szachem (chess.js filtruje je).
 const scored=moves.map(move=>{
  const before=chess.fen();
  let score=(move.captured?4:0)+(move.san.includes("+")?7:0)+(move.san.includes("#")?1000:0)+(move.promotion?8:0);
  chess.move({from:move.from,to:move.to,promotion:"q"});
  if(chess.isCheckmate())score+=1000;
  chess.undo();
  return {move,score};
 }).sort((a,b)=>b.score-a.score);
 const rating=bots[bot][1],pool=rating<500?scored:rating<1000?scored.slice(0,Math.min(7,scored.length)):rating<2500?scored.slice(0,Math.min(4,scored.length)):scored.slice(0,1);
 const choice=pool[Math.floor(Math.random()*pool.length)].move;
 try{chess.move({from:choice.from,to:choice.to,promotion:"q"});}catch(error){console.error("Bot nie wykonał ruchu:",error);return}
 selected=null;drawGame();
}
$("#analyzeGameBtn").onclick=()=>analyzeFinishedGame();
$("#resetGameBtn").onclick=chooseGameColor;
$("#undoBtn").onclick=()=>{
 clearTimeout(botTimer);
 if(bumbumWins){bumbumWins=false;bumbumAnimationStage=0;if(bumbumKingSquare){chess.put({type:"k",color:playerColor},bumbumKingSquare);bumbumKingSquare=null;}selected=null;drawGame();return;}
 if(chess.history().length&&!gameRecorded){
  chess.undo();
  if(chess.history().length&&chess.turn()!==playerColor)chess.undo();
  selected=null;drawGame();
  if(gameStarted&&chess.turn()!==playerColor)botTimer=setTimeout(botMove,350);
 }
};
$("#flipBtn").onclick=()=>{flipped=!flipped;if(gameStarted)drawGame()};
const puzzles=[{t:"Znajdź szacha",fen:"4k3/8/8/8/8/8/4R3/4K3 w - - 0 1",f:"e2",to:"e8",hint:"Wieża może zaatakować króla wzdłuż kolumny."},{t:"Aktywny skoczek",fen:"4k3/8/8/8/8/2N5/8/4K3 w - - 0 1",f:"c3",to:"d5",hint:"Skoczek porusza się po literze L."},{t:"Ruch gońca",fen:"4k3/8/8/8/8/8/2B5/4K3 w - - 0 1",f:"c2",to:"d3",hint:"Goniec porusza się po przekątnej."}];let pi=0,pg=new Chess(puzzles[0].fen),ps=null,solved=false;
function drawPuzzle(){let q=puzzles[pi];$("#puzzleTitle").textContent=q.t;$("#puzzleHint").textContent="Białe są na ruchu. Wybierz figurę i pole docelowe.";$("#puzzleFeedback").textContent="";pg=new Chess(q.fen);ps=null;solved=false;drawPuzzleBoard()}
function drawPuzzleBoard(){let legal=ps?pg.moves({square:ps,verbose:true}):[];$("#puzzleBoard").innerHTML=boardHTML(pg,ps,legal,false,ps);$$("[data-sq]").forEach(s=>s.onclick=()=>puzzleClick(s.dataset.sq))}
function puzzleClick(sq){if(solved)return;let q=puzzles[pi];if(ps){if(ps===q.f&&sq===q.to){solved=true;$("#puzzleFeedback").textContent="Dobrze! Znalazłeś wskazany ruch.";$("#puzzleFeedback").className="feedback good";p.puzzles++;p.elo+=5;p.xp+=5;practice();save()}else{$("#puzzleFeedback").textContent="To nie ten ruch. Spróbuj jeszcze raz." ;$("#puzzleFeedback").className="feedback bad"}ps=null}else{ps=sq;$("#puzzleFeedback").textContent=sq===q.f?"Teraz wybierz pole docelowe.":"Wybierz białą figurę."}drawPuzzleBoard()}
$("#hintBtn").onclick=()=>$("#puzzleHint").textContent=puzzles[pi].hint;$("#newPuzzleBtn").onclick=()=>{pi=(pi+1)%puzzles.length;drawPuzzle()};drawPuzzle();
const openings=[["♘","Partia włoska","Klasyczne otwarcie. Białe szybko rozwijają skoczka i gońca.","1. e4 e5 2. Nf3 Nc6 3. Bc4"],["♞","Obrona sycylijska","Czarne odpowiadają na e4 ruchem c5 i walczą o centrum.","1. e4 c5 2. Nf3 d6"],["♖","Gambit hetmański","Białe oferują pionka c4, by zdobyć wpływ na centrum.","1. d4 d5 2. c4"],["♙","Partia hiszpańska","Białe rozwijają gońca na b5 i naciskają na skoczka c6.","1. e4 e5 2. Nf3 Nc6 3. Bb5"],["♗","Obrona francuska","Czarne odpowiadają na e4 ruchem e6.","1. e4 e6 2. d4 d5"],["♕","Gambit królewski","Białe oferują pionka f, aby otworzyć linie.","1. e4 e5 2. f4"]];
$("#openingGrid").innerHTML=openings.map(o=>'<article class="opening-card"><div class="course-symbol">'+o[0]+'</div><h3>'+o[1]+'</h3><p>'+o[2]+'</p><div class="moves">'+o[3]+'</div></article>').join("");
const questions=[["Ile pól może przesunąć się król w jednym ruchu?",["Jedno","Dwa","Trzy"],0,"Król porusza się o jedno pole w dowolnym kierunku."],["Która figura porusza się w kształcie litery L?",["Goniec","Skoczek","Wieża"],1,"To skoczek. Może przeskakiwać inne figury."],["Co oznacza mat?",["Król jest atakowany i nie ma obrony","Partia się zaczyna","Gracz traci hetmana"],0,"Mat kończy partię."],["Ile punktów umownie wart jest hetman?",["3","5","9"],2,"Hetman jest zwykle wyceniany na około 9 punktów."],["Co to jest roszada?",["Bicie pionka","Specjalny ruch króla i wieży","Promocja pionka"],1,"Roszada to specjalny ruch króla i wieży."]];
let qi=0,score=0,answered=false;
function question(){let q=questions[qi];$("#quizProgress").textContent="PYTANIE "+(qi+1)+" Z 5";$("#quizScore").textContent="WYNIK: "+score;$("#quizQuestion").textContent=q[0];$("#quizAnswers").innerHTML=q[1].map((a,i)=>'<button class="quiz-answer" data-answer="'+i+'">'+String.fromCharCode(65+i)+'. '+a+'</button>').join("");$("#quizFeedback").textContent="";$("#nextQuestionBtn").disabled=true;$("#nextQuestionBtn").textContent=qi===4?"Zobacz wynik":"Następne pytanie →";answered=false;$$("[data-answer]").forEach(b=>b.onclick=()=>answer(+b.dataset.answer))}
function answer(i){if(answered)return;answered=true;let q=questions[qi];$$("[data-answer]").forEach((b,j)=>{if(j===q[2])b.classList.add("correct");else if(j===i)b.classList.add("wrong");b.disabled=true});if(i===q[2]){score++;$("#quizFeedback").textContent="Poprawnie! "+q[3];$("#quizFeedback").className="feedback good"}else{$("#quizFeedback").textContent="Jeszcze nie. "+q[3];$("#quizFeedback").className="feedback bad"}$("#quizScore").textContent="WYNIK: "+score;$("#nextQuestionBtn").disabled=false}
$("#nextQuestionBtn").onclick=()=>{if(!answered)return;if(qi<4){qi++;question()}else{$("#quizQuestion").textContent="Twój wynik: "+score+" / 5";$("#quizAnswers").innerHTML="";$("#quizFeedback").textContent=score>=4?"Świetny wynik!":"Dobra próba. Wróć do lekcji i spróbuj ponownie.";$("#nextQuestionBtn").textContent="Powtórz sprawdzian";$("#nextQuestionBtn").onclick=()=>{qi=0;score=0;question()};practice()}};

const accountNames={kuba:"Kuba",joanna:"Joanna",admin:"Admin"};
const accountHashes={kuba:"8d48d46fab64ba55ecb059e8f8b164c86f3b111b168bb339c62dbb80489a9ac1",joanna:"64f713e34a020b057d20a96e7a384cc0ee40f5a6a14def4272f35a9c9003fe0f",admin:"8e6ec52552f86395fbc387a619b89cf8e9fd927f8bf953f88b6a5c22c6eb48de"};
function applyAccountName(){if(!activeAccount)return;const name=accountNames[activeAccount]||"Użytkownik";const profileName=$("#profileName");if(profileName)profileName.textContent=name;const mini=$(".profile-mini b");if(mini)mini.textContent="Profil "+name;const large=$(".profile-avatar-large");if(large)large.textContent=name[0];$(".avatar").forEach(el=>el.textContent=name[0]);const tag=$(".profile-identity .tag");if(tag)tag.textContent="KONTO "+name.toUpperCase();}
async function digestPassword(value){const bytes=new TextEncoder().encode(value);const hash=await crypto.subtle.digest("SHA-256",bytes);return Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,"0")).join("");}
const accountGate=$("#accountGate");
if(accountGate){accountGate.hidden=!!activeAccount;const logout=$("#logoutBtn");if(logout)logout.addEventListener("click",event=>{event.preventDefault();localStorage.removeItem("mamachess-account");window.location.reload();});applyAccountName();$("#accountLoginForm").addEventListener("submit",async event=>{event.preventDefault();const account=$("#accountSelect").value,password=$("#accountPassword").value,error=$("#loginError"),button=$("#accountLoginButton");error.textContent="";button.disabled=true;button.textContent="Sprawdzam…";try{if(accountHashes[account]&&await digestPassword(password)===accountHashes[account]){localStorage.setItem("mamachess-account",account);window.location.reload();}else{error.textContent="Nieprawidłowe konto lub hasło.";}}catch(e){error.textContent="Nie udało się sprawdzić hasła. Spróbuj ponownie.";}button.disabled=false;button.textContent="Zaloguj się";});}
question();$("#settingsBtn").onclick=()=>alert("Postęp zapisuje się lokalnie w tej przeglądarce. Konto i synchronizacja będą dodane w kolejnej wersji.");
