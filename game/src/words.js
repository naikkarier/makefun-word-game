// Dictionary and letter weights for Heavy Words. Every letter carries
// its weight on the tile; a word weighs the sum of its letters. Gold
// heavy letters (Q, Z, J, X) are power and plank risk at once: over a
// total of 30 the plank snaps, so the best word is heavy, not heaviest.

export const LETTER_WEIGHTS = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5,
  L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4,
  W: 4, X: 8, Y: 4, Z: 10,
};

export const HEAVY_LETTERS = new Set(['Q', 'Z', 'J', 'X']);

export function weighWord(word) {
  let total = 0;
  for (const ch of String(word).toUpperCase()) total += LETTER_WEIGHTS[ch] || 0;
  return total;
}

export function isHeavyLetter(letter) {
  return HEAVY_LETTERS.has(String(letter).toUpperCase());
}


// The dictionary: common English words a player plausibly tries,
// every short Scrabble word, and the heavy-letter words the seesaw
// twist runs on (jazz 29, quartz 24, zigzag 26, jazzy 33...). Racks
// are seeded from this list, so each deal promises a playable word.
const DICTIONARY_TEXT =
  'aaa aaron abaze abc ability able abortion about above abroad absence absolute abstract abuse abuzz academic ' +
  'academy acc accept accepted access accessory accident according account accounts accuracy accurate ace achieve ' +
  'achieved acid acoustic acquire acquired acres acrobat across act acting action actions active activity actor ' +
  'actors acts actual actually acute adam adams adapter adapters add added addiction adding addition additions ' +
  'address addressed addresses adds adequate adfix adjacent adjusted admin admission adobe adopt adopted adoption ' +
  'adoxy ads adult adults advance advanced advantage adventure adverse advertise advice advised advisor advisory ' +
  'advocacy affairs affect affected affiliate affix afford afraid africa african after afternoon again against ' +
  'age aged agencies agency agenda agent agents ages aging ago agree agreed agreement ahead aid aids aim aimed ' +
  'aims air aircraft airline airlines airport ajaja ajax aka alabama alan alarm alaska albany albert alberta ' +
  'album albums alcohol ale alert alerts alex alexander algorithm alice alien alive all allen alliance allocated ' +
  'allow allowed allowing allows almost alone along alpha already also alt alternate although aluminum alumni ' +
  'always amateur amaze amazing amazon amber amd amended amendment amenities america american americans among ' +
  'amount amounts amp ampyx amsterdam amuze amy amzel analog analyses analysis analyst analyze ancient and ' +
  'anderson andrew andy angel angeles angels angle angry animal animals animated animation anime ann anna anne ' +
  'announce announced announces annual annually anonymous another answer answered answers ant antenna anthony ' +
  'anti antique antiques antivirus antonio anxiety any anybody anymore anyone anything anytime anyway anywhere ' +
  'anzac aol apache apart apartment ape api app apparel apparent appeal appeals appear appeared appearing appears ' +
  'appendix apple applicant applied applies apply applying appointed approach approval approve approved approx ' +
  'apr april aquatic arab arabia arabic arc arcade arch archive archived archives are area areas arena argentina ' +
  'argument arguments arising arizona arkansas arm armed arms army around arranged array arrival arrive arrived ' +
  'arrow art arthur article articles artist artists arts artwork ash asia asian aside asin ask asked asking asp ' +
  'aspect aspects assault assembly assess asset assets assigned assist assistant assisted associate assume ' +
  'assumed assumes assurance astronomy ate athens athletic athletics atlanta atlantic atlas atm atom atomic ' +
  'attach attached attack attacks attempt attempts attend attended attending attention attitude attorney ' +
  'attorneys attribute auction auctions aud audience audio audit aug august austin australia austria authentic ' +
  'author authority authors auto automated automatic autos autumn available avatar ave avenue average avg ' +
  'aviation avoid award awarded awards aware awareness away awe awesome axe axis azha azoch azofy azoic azoth ' +
  'azox azoxy aztec azury azyme babe babes babies baby bachelor back backup bad bag bags baiza baize baker ' +
  'balance balanced ball baltimore balza ban band bands bandwidth bang bank banking banks banner bar barbara ' +
  'barcelona bargain bargains barnes barry bars base baseball based baseline basic basically basics basin basis ' +
  'basket baskets bass bat bath bathroom batteries battery battle bay bayz bazar bazoo bbc beach beads beam bear ' +
  'bearing bears beast beat beatles beautiful beauty became because become becomes becoming bed bedding bedroom ' +
  'bedrooms beds bee beef been beer before beg began begin beginning begins behalf behavior behaviour behind ' +
  'beijing being belgium belief believe believed believes bell belong below belt bemix ben bend benefit benefits ' +
  'benjamin benjy benzo berkeley berlin beryx besides best bet beta better betting between beyond bezan bezel ' +
  'bezil bezzi bezzo bible bid bidder bidding bids big bigger biggest bike bikes bikini bill billing billion ' +
  'bills billy bin binary binding bingo bio biography biology bird birds birth birthday bishop bit bits biz ' +
  'bizarre bizel bizen bizes bizet bizz black blackjack blade blair blank blast blaze blazy blend blind blitz ' +
  'blizz block blocks blog blogger blogging blogs blonde blood blow blue blues bluetooth blvd bmw board boards ' +
  'boat boats bob bodies body bold bomb bond bonds bone bonus bonze book booking bookmark books bookstore boost ' +
  'boot boots booty booze boozy border born bortz boss boston both botswana bottle bottom bought bound boundary ' +
  'bouquet bow bowl bowling box boxer boxes boxing boxty boxy boy boys bozal bozos bozze bracelet brad brain ' +
  'brake branch branches brand brands brass braxy braza braze brazil brazilian bread break breakfast breaking ' +
  'breaks breast breath brian bridge brief bright brilliant bring bringing brings bristol britain british britney ' +
  'briza brizz broad broadband broadcast broadway brochure broke broken broker brokers bronze brooklyn brooks ' +
  'brother brothers brought brown browse browser browsing bruce brunswick brush bruzz buaze bud buddy budget ' +
  'buffalo buffer bug bugs build builder builders building buildings built bulgaria bulk bull bulletin bun bunch ' +
  'burden bureau burez burn burning burns bus bush business busy but butter button buttons buxom buy buyer buyers ' +
  'buying buzz buzzy byte bytes cab cabinet cable cables cache cached cad cafe cafiz cahiz cake cal calcium ' +
  'calculate calendar calendars calgary call called calling calls calyx cam cambridge camcorder came camel camera ' +
  'cameras camp campaign campbell camping camps campus cams can canada canadian cancel cancer candidate candle ' +
  'candles candy canon canvas canyon canzo cap capable capacity capax cape capital caps captain capture caque car ' +
  'carbon card cards care career careers careful carefully cargo caribbean carl carol carolina carpet carried ' +
  'carrier carriers carry carrying cars cart carter cartoon cartoons cartridge case cases cash casino casinos ' +
  'cassette cast castle casual cat catalog catalogue catch category catering catherine catholic cats caught cause ' +
  'caused causes causing cbs cds cedar ceiling celebrity cell cells cellular cemetery census cent center centers ' +
  'central centre centres cents century ceo cequi ceramic certain certainly certified ceyx chain chains chair ' +
  'chairman chairs chaja challenge chamber champion chance change changed changes changing channel channels ' +
  'chapter chapters char character charge charged charger charges charity charles charlie charlotte charm chart ' +
  'charter charts chase chat chazy cheap cheat cheats check checked checking checkout checks cheese chef chemical ' +
  'chemicals chemistry cheque cherry chest chevrolet chez chi chicago chicken chief child childhood children ' +
  'chile china chinese chip chips chizz chocolate choice choices choose choosing chose chosen choux chris christ ' +
  'christian christmas chrome chronic chuck chuje church churches cialis cimex cinema circle circuit cisco ' +
  'citation cited cities citizen citizens city civic civil cizar claim claimed claims clark class classes classic ' +
  'classical classics classroom clause clay clean cleaner cleaning clear clearance clearly clerk cleveland click ' +
  'clicking client clients climate climbing clinic clinical clinton clip clips clock clone close closed closely ' +
  'closer closing cloth clothes clothing cloud cloudy cloze club clubs cluster cms cnet coach coaching coal ' +
  'coalition coast coastal coat coaxy cod code codes coding coffee coin coins cold cole collect collected ' +
  'collector college colleges collins colombia color colorado colored colors colour columbia columbus column ' +
  'columns colza com combat combine combined combo come comedy comes comfort comic comics coming command ' +
  'commander commands comment comments commerce commit committed committee common commonly commons community ' +
  'comox comp compact companies company compaq compare compared compete compiled complaint complete completed ' +
  'complex comply component composed composite compound computer computers computing con concept concepts concern ' +
  'concerned concerns concert concluded concrete condition conduct conducted config configure confirm confirmed ' +
  'conflict congo congress connect connected connector consent consider consists console const constant consult ' +
  'consumer consumers contact contacts contain contained container contains content contents contest contests ' +
  'context continue continued continues contract contracts contrast control controls convert converted converter ' +
  'cook cookie cookies cooking cool cooling cooper copies copper copy copyright coque cord core corn corner corp ' +
  'corporate corps correct correctly cosmetic cost costa costs costume cottage cotton could council counsel count ' +
  'counter counters counties countries country counts county couple couples coupon coupons course courses court ' +
  'courtesy courts cover coverage covered covering covers cow coxy coy cozed cozen cozes cozey cozie cozy cpu ' +
  'crack craft crafts craig crash craze crazy cream create created creates creating creation creative creator ' +
  'credit credits creek crew cricket crime crimes criminal crisis criteria critical criticism critics crm croatia ' +
  'crop cross crossing crowd crown croze crucial cruise cruises cry crystal css cst cub cuba cujam cultural ' +
  'culture cultures cunza cup cure currency current currently curve custom customer customers customize customs ' +
  'cut cute cuts cutting cvs cyber cycle cycling cylix cyprus czars czech dab dad daddy daily dakota dale dallas ' +
  'dam damage damaged damages dan dance dancing danger dangerous daniel danish dark data database databases date ' +
  'dated dates dating daughter dave david davis dawn day days dazed dazy dead deadline deal dealer dealers ' +
  'dealing deals dealtime dean dear death deaths debate debian debt debug dec decade decades december decide ' +
  'decided decision decisions deck declared decline decor decrease dedicated deemed deep deer def default defence ' +
  'defendant defense define defined defix degree degrees del delaware delay delayed delays delete deleted delhi ' +
  'deliver delivered delivers delivery dell delta deluxe demand demands demo democracy democrats den denied ' +
  'denmark dennis density dental denver departure depend dependent depending depends deposit depot depth deputy ' +
  'der derived des describe described describes desert design designed designer designers designing designs ' +
  'desire desired desk desktop desktops desperate despite destroy detail detailed details detected detection ' +
  'determine detroit deutsch dev devel develop developed developer devex deviant device devices devil dew dewax ' +
  'diabetes diagnosis diagram dial dialog dialogue diameter diamond diamonds diary dicke did die died diego ' +
  'diesel diet diff differ different difficult dig digest digital dim dimension dining dinner dioxy dip dir ' +
  'direct directed direction directive directly director directors directory dirty disabled disaster disc ' +
  'discharge discount discounts discover discovery discs discuss discussed disease diseases dish disk disney ' +
  'disorder disorders display displayed displays disposal dispute distance distinct district districts diverse ' +
  'diversity divided divine diving division divorce dizz dizzy djave djuka dna doc docs doctor doctors document ' +
  'documents dodge does dog dogs doing doll dollar dollars dolls domain domains domestic don donald donate ' +
  'donation donations done dont door doors doozy dos dose dot double doubt doug douglas down download downloads ' +
  'downtown dozed dozen dozens dozy draft dragon drama draw drawing drawings drawn dream dreams dress drew drink ' +
  'drinking drinks drive driven driver drivers drives driving drop dropped drug drugs drum drunk druxy dry dsl ' +
  'dual dublin due dug duke duration durham during dust dutch duties duty dvd dvds dye dynamic dynamics each ' +
  'eagle ear earlier early earn earned earnings earrings earth ease easier easily east eastern easy eat eating ' +
  'ebay ebony ebook ebooks echo ecize ecology ecommerce economic economics economy edge edinburgh edit edited ' +
  'editing edition editions editor editorial editors edt education edward edwards eel effect effective effects ' +
  'efficient effort efforts egg eggs ego egypt eight either elected election elections electric elegant element ' +
  'elements elf eligible eliminate elite elizabeth elk elm else elsewhere email emails embedded embox emergency ' +
  'emerging eminem emission emissions emotional emphasis empire employed employee employees employer employers ' +
  'empty emu enable enabled enables encoding encourage end ended ending ends enemy energy eng engage engaged ' +
  'engine engineer engineers engines england english enhance enhanced enjoy enjoyed enlarge enough enquiry ensure ' +
  'ensuring ent enter entered entering entire entirely entities entitled entity entrance entries entry enzym ' +
  'enzyme epa epinions episode epoxy epson equal equally equation equations equip equipment equipped equity equiv ' +
  'era eric ericsson error errors escape espn essay essays essential est establish estate estimate estimated ' +
  'estimates etc ethernet ethical ethics ethnic eur euro europe european evaluate evaluated evans eve even ' +
  'evening event events ever every everybody everyday everyone evidence evil evolution ewe exact exactly exam ' +
  'examine examined example examples exceed excel excellent except exception excerpt excess exch exchange ' +
  'exchanges excited exciting exclude excluding exclusive execute execution executive exempt exercise exercises ' +
  'exhaust exhbn exhibit exist existence existing exists exit exlex exody exotic exp expand expanded expansion ' +
  'expansys expect expected expects expense expenses expensive expert expertise experts expired expires explain ' +
  'explained explains explicit explore explorer export exports exposed exposure express expressed expwy expy ' +
  'exquizite exrx ext extend extended extension extensive extent exterior external extra extract extras extreme ' +
  'extremely exxon eye eyes fabric face faced faces facial facility facing fact factor factors factory facts ' +
  'faculty fail failed fails failure fair fairly faith fake fall falling falls false fame familiar families ' +
  'family famous fan fans fantastic fantasy faq faqir faqs far farm farmer farmers farms fashion fast faster fat ' +
  'father fault favor favorite favorites favourite fax faxed faze fazed fazes fda fear feature featured features ' +
  'featuring feaze feb february fed federal fee feed feedback feeding feeds feel feeling feelings feels fees feet ' +
  'feeze fell fellow felt female festival fetish few fewer fezes fezzy fiber fiction field fields fifth fig fight ' +
  'fighting figure figures file filed filename files filing fill filled film films filter filtering filters fin ' +
  'final finally finance financial financing find finder finding findings finds fine finest finger fingers finish ' +
  'finished finland fiqh fique fir fire firefox firewall firm firms first fiscal fish fisher fishing fit fitness ' +
  'fits fitz five fix fixed fixup fizz fizzy fjeld fjord flag flags flash flashing flat flaxy fleet flexible ' +
  'flickr flight flights flood floor floral florence florida florist florists flow flower flowers flows flu fluid ' +
  'fly flying focus focused foe fog fold folder folk folks follow followed following follows font fonts food ' +
  'foods foot football footwear for force forced forces ford forecast foreign forest forever forget forgot ' +
  'forgotten form formal format formation formats formed former formerly forms formula fort forth fortune forum ' +
  'forums forward forz foster foto fotos found founded founder four fourth fox foxed foxly foxy fozy frame framed ' +
  'frames framework france franchise francis francisco frank franklin franz fraud fraze fred free freedom ' +
  'freeware freeze french freq frequency frequent fresh fri friday friend friendly friends fritz friz frize frizz ' +
  'from front froze frozen fruit fruz fry ftp fuel full fully fultz fun function functions fund funded funding ' +
  'funds funeral funny fur furniture further furze furzy fusion future fuze fuzed fuzee fuzes fuzil fuzz fuzzy ' +
  'gab gadgets gag gain gains gal galaxy galleries gallery gambling game gamecube games gaming gamma gang gap ' +
  'garage garden gardening gardens gary gas gate gates gateway gathering gauge gauzy gave gay gazed gazette gazoz ' +
  'gazy gbp gcc gear gel gem gen gender gene genealogy general generally generate generated generator generic ' +
  'genes genetic genetics genre genuine geography george georgia german germany get gets getting ghazi ghost ghuz ' +
  'ghz giant gift gifts gig gin girl girls give given gives giving gizmo gizz glad glance glasgow glass glasses ' +
  'glazy glen global globe glory glossary gloves gmt gnome gnu goal goals god goes going gold golden golf gone ' +
  'gonna good goods google gordon gospel got goto gourmet governing governor gps grace grade grades graduate ' +
  'graham grain grand grant granted grants graph graphic graphics grass gratis gray great greater greatest ' +
  'greatly greece greek green greeting greg grew grey grid grill grocery gross ground grounds group groups grove ' +
  'grow growing grown growth guarantee guard guardian guess guest guestbook guests guidance guide guides guilty ' +
  'guinea guitar gulf gum gun guns guy guys gym habitat hacker had hadji hafiz hair hairy hajib hajj hajji half ' +
  'halifax hall halloween ham hamilton hampshire hamza hand handbook handheld handle handling hands hang hanging ' +
  'hapax happen happened happening happens happy harbor hard hardcover hardware harm harris harrison harry ' +
  'harvard harvest has hat hate hats have haven having hawaii hay hayz hazan hazard hazardous hazards haze hazed ' +
  'hazel hazen hazer hazes hazle hazy hdtv head headed header heading headlines heads headset healing health ' +
  'healthy hear heard hearing heart hearts heat heating heaven heavy heazy heeze heezy height heights heinz heize ' +
  'held helen hello help helped helpful helping helps hen hence henry her herald herbal here herein heritage hero ' +
  'heroes herself hertz hew hewlett hexad hexed hexyl hey hid hidden hide hienz high higher highest highlight ' +
  'highly highway hiking hill hills hilton him himself hip hire his hispanic hist historic history hit hits hiv ' +
  'hizz hobbies hockey hog hold holdem holder holders holding holdings holds hole holes holiday holidays holland ' +
  'hollywood holy home homepage homes hon honda honest honey hong honolulu honor honzo hood hook hop hope ' +
  'hopefully hopes horizon horror horse horses hospital hospitals host hosted hosting hosts hot hotel hotels hour ' +
  'hours house household houses housing houston how howard however hrs html http hub hudson hue hug huge hum ' +
  'human humans humor hundred hundreds hungary hunt hunter hunting hurricane hurt husband hut huzz huzza huzzy ' +
  'hybrid hyrax ian ibm ice iceland icon icons idaho idea ideal ideas identical identify identity ieee ignore iii ' +
  'ill illegal illinois illness image images imagine imaging img immediate immix impact impacts imperial ' +
  'implement import important imports improve improved improving inc inch inches incident include included ' +
  'includes including inclusion inclusive income increase increased increases indeed index indexed india indian ' +
  'indiana indians indicate indicated indicates indicator indonesia indoor induced industry infant infection ' +
  'influence info inform informed ing initial initially injection injuries injury ink inkjet inn inner input ' +
  'inquire inquiry ins insert inside insider insight inspired install installed instance instant instantly ' +
  'instead institute insurance int integer integrity intel intended intensity intensive intent inter interest ' +
  'interests interface interim interior internal internet interval interview into intro introduce inventory ' +
  'invest investing investor investors invite invited involve involved involves involving ion iowa ipod iran iraq ' +
  'iraqi ire ireland irish irk iron isbn islam islamic island islands isle iso isolated isp israel israeli issue ' +
  'issued issues ist italian italy itcze item items its itself ivy izumi izzat izzy jab jacht jack jacket jackets ' +
  'jackie jacko jacks jackson jacky jacob jaggy jahve jakes jakey jakob jakos jakun jam jamaica jambe jambo jambs ' +
  'james jammy jan jane janet january japan japanese japyx jar jarvy jason jasz jatki jauks java jaw jawab jawed ' +
  'jawp jawy jay jazey jazy jazz jazzed jazzer jazzers jazzes jazzier jazzily jazziness jazzlike jazzman jazzmen ' +
  'jazzy jean jeans jeez jeff jefferson jeffrey jehad jehup jelsoft jembe jemez jemmy jennifer jeremy jerez jerks ' +
  'jerky jerry jersey jessica jesus jet jeux jewed jewellery jewelry jewish jewry jews jewy jhow jib jibba jibbs ' +
  'jibby jiff jiffs jiffy jig jiggy jigsaw jihad jim jimbo jimmy jimpy jinja jinks jinx jiqui jived jixie jizya ' +
  'job jobs joch jock jocko jocks jocum joe joel jog john johnny johnson join joined joining joint joked joker ' +
  'jokes jokey jokul joky jon jonathan jones jordan jose joseph joshua jot jough jouks journal journals journey ' +
  'jovy jowed jowly jowpy joy joyce joyed jozy jpg juan jubbe juck judah judex judge judges judgment judicial jug ' +
  'juice juicy juju jujus jukebox jukeboxes juked jukes jul julie july jumba jumbo jumby jumma jump jumping jumps ' +
  'jumpy jun junction jundy june junior junks junky jury just justice justify justin jut jutka juvenile juxta ' +
  'juza kafiz kajar kanji kansas kanzu karen karez kate katrina kazak kazi kazoo kde keep keeping keeps keg keith ' +
  'kelly ken kennedy kenneth kent kentucky kenya kept kernel kerry keryx kevin kexes kexy key keyboard keys ' +
  'keyword keywords khaja khoja khuzi kick kid kids kilij kill killed killer killing kim kin kind kinds king ' +
  'kingdom kings kingston kiss kit kitchen kits kizil klutz knew knez knezi kniaz knife knight know knowing ' +
  'knowledge known knows knyaz kodak koi kong kopje korea korean kouza kozo kudzu kylix lab label labels labor ' +
  'labour labs lack lad ladies lady lag laid lake lakes lam lambda lamp lamps lan land lands landscape lane lang ' +
  'language languages lanka lap laptop laptops large largely larger largest larry las laser last lat late later ' +
  'latest latex latin latina latinas latter laugh launch launched laura law lawn lawrence laws lawyer lawyers ' +
  'lawzy lay layer layout lazy lbs lcd lea lead leader leaders leading leads leaf league learn learned learning ' +
  'lease least leather leave leaves leaving lebanon lecture led lee leeds left leg legacy legal legend legs lei ' +
  'leisure length lens lenses les lesbian lesbians less lesson lessons let lets letter letters level levels lewis ' +
  'lex liability liable lib liberal liberty libraries library licence license licensed licenses licensing lid lie ' +
  'lies life lifestyle lifetime lift light lighting lights like liked likely likes limit limited limits lincoln ' +
  'linda line linear lines lingerie link linked linking links linux lion lip lips liquid lisa list listed listen ' +
  'listening listing listings lists lit lite literacy literary little live livecam lived liver liverpool lives ' +
  'living llc load loaded loading loan loans local locally locate located location locations locator lock locked ' +
  'lodge lodging log logged logic logical login logistics logo logos lol london long longer loo look looked ' +
  'looking looks lookup loop loose lop lopez lord los lose losing loss losses lost lot lots lottery lotus louis ' +
  'louisiana lounge love loved lovely lover lovers loves loving low lower lowest lox ltd luck lucky lug luggage ' +
  'luke lunch lung lux luxury lycos lye lynn lyrics mac machine machinery machines macintosh macro mad made ' +
  'madison madonna madrid magazine magazines magic magnetic mail mailing main maine mainly maintain maize major ' +
  'majority make maker makers makes making malaysia male mall malta man manage managed manager managers managing ' +
  'mandatory manga manhattan manner manqu manual manuals many map maple mapping maps maqui mar marc march ' +
  'margaret margin maria marie marine mario mark marked market marketing markets marks marriage married marriott ' +
  'mars marshall mart martin mary maryland mas mask mason mass massage massive master masters mat match matches ' +
  'matching mate material materials math matrix matt matter matters matthew mature matza matzo maw max maxim ' +
  'maximum may maybe mayor mazda mazed mazel mazer mazes mazic mazur mazut mazy meal meals mean meaning means ' +
  'meant measure measured measures measuring meat mechanism med media median medical medicare medicine medium ' +
  'medline meet meeting meetings meets mega mel melbourne melissa mem member members membrane memorial memories ' +
  'memory memphis men mens mental mention mentioned menu mercedes merchant merchants mercury merely mesh message ' +
  'messages messaging messenger met meta metal meter meters method methods metro metze mew mexican mexico mezzo ' +
  'mhz miami mice michael michelle michigan micro microsoft mid middle midi midnight might migration mike mil ' +
  'mile miles military milk mill miller million millions mills milwaukee mim mimzy min mind minds mine mineral ' +
  'mini minimal minimum mining minister ministry minnesota minor minority mins mint minute minutes miqra mir ' +
  'mirror mirrors mirza mis misc miss missed missing mission missouri mistake mit mitchell mix mixed mixing mizzy ' +
  'mlb mob mobile mobility mod mode model modeling models modem moderate moderator modern modes modified modify ' +
  'module modules mog molecular mom moment moments moms mon monday money monica monitor monitors monkey monster ' +
  'montana month monthly months montreal moo mood moon moore mop mor moral more moreover morgan morning morocco ' +
  'morris mortgage mortgages mos moscow most mostly mot mother mothers motion motor motorola motors mount ' +
  'mountain mountains mounted mounting mouse mouth move moved movement movements moves movie movies moving mow ' +
  'mozilla mpeg mph mrs msg msn much mud mug mujik multi multiple mum mun municipal murder murphy murray mus ' +
  'muscle museum museums music musical musicians muslim must mut mutual muzz muzzy myself mysql mystery nab nag ' +
  'nah naked nam name named names nan nancy nap narrow nasa nascar nashville nation national nations native ' +
  'natural naturally nature nav navigate navy nay nba ncaa near nearby nearest nearly neb nebraska nec necessary ' +
  'neck necklace ned nee need needed needs neg negative neil neither nelson nepal net netscape network networks ' +
  'neutral nevada never new newcastle newest newly newport news newspaper newton next nfl nhl nib nice nick ' +
  'nigeria night nights nike nikon nil nim nine nintendo nip nissan nit nix nizey nob noble nobody nod node nodes ' +
  'nog noise nokia nom non none noo noon nor norfolk normal normally norman north northeast northern northwest ' +
  'norton norway norwegian nos nose not note notebook notebooks noted notes nothing notice noticed notices notify ' +
  'nov nova novel november now nsw nth nub nuclear nudzh null number numbers numerous nun nurse nurses nursing ' +
  'nus nut nutrition nutten nyc nylon oak oakland oar oasis oat obi object objective objects observed obtain ' +
  'obtained obvious obviously oca occasion occasions occur occurred occurs ocean oclc oct october odd odds ode ' +
  'oem oes off offensive offer offered offering offers office officer officers offices official officials offline ' +
  'offset offshore oft often oghuz ohio ohm oho oil oils oka okay oke oklahoma old older oldest ole olive oliver ' +
  'olympic olympus oma omega once one ones ongoing oni online only ono ons ontario onto ony ooh ope open opened ' +
  'opening opens opera operate operated operating operation operator operators opinion opinions opposed opposite ' +
  'ops opt optical optimal option optional options ora oracle oral orange orb orc orchestra order ordered ' +
  'ordering orders ordinary ore oregon orf org organic organized oriented origin original orlando orleans ors ort ' +
  'oryza ose other others otherwise ottawa oud our ourselves out outcome outcomes outdoor outdoors outer outlet ' +
  'outline outlook output outreach outside ova oven over overall overnight overseas overview owe owl own owned ' +
  'owner owners ownership oxbow oxboy oxfly oxford oxo oxy oxygen ozark pac pace pacific pack package packages ' +
  'packaging packard packed packet packs pad page pages pah paid pain paint painted painting paintings pair pairs ' +
  'pakistan pal palace palm pam pan panama panasonic panel panels pants pantyhose pap paper paperback papers par ' +
  'para paradise paragraph parallel parameter parent parenting parents paris parish park parker parking parks ' +
  'part partial parties partly partner partners parts party pas pass passage passed passenger passes passing ' +
  'passion password past pat patch patches patent path patient patients patrick pattern patterns paul paw pax pay ' +
  'payable payday paying payment payments paypal pays pci pcs pda pdas pdf pdt pea peace peak pearl pec ped pee ' +
  'peeing peer peg pei pen penalty pending penn pension pentium people peoples pep pepper per percent perfect ' +
  'perfectly perform performed perfume perhaps period periods perl permalink permanent permit permits permitted ' +
  'perry person personal personals personnel persons peru pes pet pete peter petition petroleum pets pew pharmacy ' +
  'phase phd phi phil philip philips phillips phiz phlox phoenix phone phones photo photos photoshop php phpbb ' +
  'phrase phys physical physician physics pia piano pic pick picked picks pickup pics picture pictures pie piece ' +
  'pieces pierre pig pill pills pilot pin pine pink pioneer pip pipe pipeline pir pis pit pitch piu pix pixels ' +
  'pizz pizza place placed placement places plain plan plane planet planned planner planning plans plant plants ' +
  'plasma plastic plate plates platform platforms platinum play played player players playing plays plaza plc ' +
  'pleasant please pleased pleasure plenty plot plu plug plugin plus ply pmid pocket pod podcast poems poetry poh ' +
  'poi point pointed pointer points poker pol poland pole police policies policy polish political politics poll ' +
  'polls pollution pom pond poo pool poor pop popular port portable portal portfolio portion portions portland ' +
  'portrait ports portugal pos position positions positive possible possibly post postage postal posted poster ' +
  'posters posting posts pot potential potter pottery pound pounds pour poverty pow powder power powered powerful ' +
  'powers pox pozzy practical practice practices prague prayer pre precious precision prefer preferred prefix ' +
  'pregnancy pregnant premier premises premium prepare prepared preparing presence present presented presents ' +
  'president press pressure pretty prev prevent preview previews previous prexy price priced prices pricing pride ' +
  'primarily primary prime prince princess principal principle print printable printed printer printers printing ' +
  'prints prior priority prison privacy private prize prizes pro probably probe problem problems proc procedure ' +
  'proceed process processed processes processor produce produced producer producers produces producing product ' +
  'products professor profile profiles profit profits program programme programs progress project projector ' +
  'projects promise promote promoting promotion prompt proof proper properly property proposal proposals proposed ' +
  'protect protected protein proteins protocol protocols proud prove proved proven provide provided provider ' +
  'providers provides providing province provision proxy pry psi psp pst pub public publish published publisher ' +
  'pubmed pud puerto pug pul pull pulled pulse pump pumps pun punk pup pupils pur purchase purchased purchases ' +
  'pure purple purpose purposes pursuant pus push put puts putting puzzle puzzles pya pye pyrex python pyx pyxes ' +
  'pyxie pyxis qat qis qiyas qoph qophs qty qua quack quaff quake quaky qualified qualify quality quantity ' +
  'quantum quark quarter quarterly quartz quartzes quartzite quash quauk quave quawk quays qubba que queak quebec ' +
  'queen quegh queries query quest question questions queys quick quickly quiet quiff quilt quink quirk quit ' +
  'quite quixote quixotic quiz quizzed quizzer quizzers quizzes quizzing quote quoted quotes quoth qursh race ' +
  'races rachel racing rack rad radar radiation radio rag rah rai rail railway rain rainbow raise raised raising ' +
  'raj raleigh ralph ram ran ranch random range ranges ranging rank ranked ranking rankings rap rapid rapidly ' +
  'rare ras rat rate rated rates rather rating ratings ratio raw rax ray razz reach reached reaching reaction ' +
  'read reader readers reading reads ready real reality realize realized really realty rear reason reasons reb ' +
  'rec recall receipt receive received receiver receives receiving recent recently reception receptor recipe ' +
  'recipes recipient recognize recommend record recorded recorder recording records recover recovery recycling ' +
  'red redeem reduce reduced reducing reduction ree reed ref refer reference referral referred refers refinance ' +
  'refine reflect reform refund refused reg regard regarding regards regime region regional regions register ' +
  'registry regular regularly rei related relating relation relations relative relay release released releases ' +
  'relevant reliable relief religion religious rem remain remained remaining remains remarks remember remote ' +
  'removal remove removed removing renewal rent rental rentals rep repair repairs repeat repeated replace ' +
  'replaced replies reply report reported reporter reporting reports represent republic request requested ' +
  'requests require required requires requiring res rescue research reserve reserved reserves reset residence ' +
  'resident residents resistant resolve resolved resort resorts resource resources respect respond response ' +
  'responses rest restore result resulted resulting results resume ret retail retailer retailers retention ' +
  'retired return returned returning returns reuters rev revealed revenue revenues reverse review reviewed ' +
  'reviewer reviews revised revision rex rfc rho rhode ria rib rica rice rich richard richmond rick rico rid ride ' +
  'ridge riding rif rig right rights rim rin ring rings ringtone ringtones rio rip rise rising risk risks ritzy ' +
  'river rivers road roads rob robert roberts robin robinson robot roc rock rocks rocky rod roe roger rogers rok ' +
  'role roles roll rolling rolls rom roman romance romania romantic rome ron roo roof room rooms root roots rose ' +
  'roses ross rot rough roulette round route router routes routine routing row roy royal rpm rss rub rubber ruby ' +
  'rud rue rug rugby rule rules rum run running runs rural rush russell russia russian rut rya ryan rye sab sac ' +
  'sacred sad sae safari safe safety sag said sailing saint sal salary sale salem sales salmon salon salt sam ' +
  'same sample samples sampling samsung samuel san sand sandy santa sap sarah sat satellite satisfied saturday ' +
  'sauce saudi save saved saver saving savings saw sax say saying says scale scan scanner scanners scenario scene ' +
  'scenes schedule scheduled schedules scheme schemes schiz school schools sci science sciences scope score ' +
  'scored scores scoring scotland scott scottish screen screening screens script scripts sea seal sealed sean ' +
  'search searches searching season seasonal seasons seat seats seattle sec second secondary seconds secret ' +
  'secretary secrets section sections sector sectors secure secured security see seed seeds seeing seek seeker ' +
  'seeking seeks seem seemed seems seen sees seg segment sei sel select selected selecting selection self sell ' +
  'seller sellers selling semester semi seminar seminars sen senate senator send sender sending senior seniors ' +
  'sense sensitive sensor sent sentence seo sep separate separated sept september seqq sequence sequences seqwl ' +
  'ser serial series serious seriously serve served server servers serves service services serving session ' +
  'sessions set sets setting settings setup seven several severe sew sex sexual sey sha shadow shall shape shaped ' +
  'share shared shares shareware sharing sharon sharp shaved she sheet sheets shelf shell shield shift ship ' +
  'shipped shipping ships shirt shirts shock shoe shoes shoot shooting shop shopper shoppers shopping shops shore ' +
  'short shorts shot shots should shoulder show showed shower showing shown shows showtimes shut shy sib sic sick ' +
  'side sides siemens sierra sight sigma sign signal signals signature signed signs signup silent silicon silk ' +
  'silver sim similar similarly simon simple simply simpson sin since sing singapore singer singing single ' +
  'singles sip sir sis sister sisters sit site sitemap sites sitting situated situation six sixth size sized ' +
  'sizes sizz ska ski skiing skill skills skin skip skirt sky skype slave sleep sleeping sleeve slide slideshow ' +
  'slightly slim slip slot slots slow slowly sly small smaller smart smile smith smoke smoking smooth sms snow ' +
  'soap sob soccer social societies society socket sod soe soft software sog soil sol solar sold soldier soldiers ' +
  'sole solely solid solo solution solutions solve solving som some somebody someone something sometimes somewhat ' +
  'somewhere son song songs sons sony soon sop sorry sort sorted sos sot sou sought soul sound sounds soup source ' +
  'sources south southeast southern southwest sow sox soy sozly spa space spaces spain spam spanish spanking ' +
  'spare spatial speak speaker speakers speaking spears spec special specials specialty species specific ' +
  'specified specify specs spectrum speech speed spend spending spent sphex spider spin spirit spiritual split ' +
  'spoke spoken sponsor sponsored sponsors sport sporting sports spot spotlight spots spouse spray spread spring ' +
  'springs spy spyware sql square squaw squiz src sri ssl stability stable stack stadium staff stage stages ' +
  'stainless stamp stamps stand standard standards standing stands stanley star starring stars start started ' +
  'starter starting starts state stated statement states static station stations stats status statutory stay ' +
  'stayed std steam steel steering stem step stephen steps stereo sterling steve steven stewart stick still stock ' +
  'stocks stone stones stood stop stopped storage store stored stores stories storm story straight strange strap ' +
  'strategic strategy stream streaming street streets strength stress stretch strictly strike string strings ' +
  'strip stroke strong strongly struct structure struggle stud student students studied studies studio studios ' +
  'study studying stuff stupid sty style styles stylish sub subject subjects sublime submit submitted subscribe ' +
  'substance success such sucking suddenly sue suffering sugar suggest suggested suggests sui suicide suit ' +
  'suitable suite suites suk sum summary summer summit sun sunday sunny sunset sup super superior supplied ' +
  'supplier suppliers supplies supply support supported supports suppose supposed supreme sur sure surf surface ' +
  'surgery surgical surprise surprised survey surveys survival sus susan suspect suzuki swazi sweden swedish ' +
  'sweet swimming swing swiss switch switches switching swizz sydney symbol symbols symposium symptoms syndicate ' +
  'syndrome syntax synthesis system systems tab table tables tablet tabs tad tae tag tagged tags tai tail taiwan ' +
  'taj take taken takes taking tale talent tales talk talked talking talks tall tam tampa tan tank tanzy tao tap ' +
  'tape tapes tar target targeted targets tas task tasks taste tat tau taught tav taw tax taxes taylor tazza ' +
  'tazze tcp tea teach teacher teachers teaching team teams tears tech technical technique ted tee teen teenage ' +
  'teens teeth teg tel telecom telephone tell telling tells temp template templates temple temporary ten tend ' +
  'tennessee tennis term terminal terms territory terror terrorism terrorist terry test tested testimony testing ' +
  'tests tet tew tex texas text textbooks texts thai thailand than thank thanks that thats the theater theaters ' +
  'theatre theft their them theme themes then theory therapy there therefore thereof thermal these thesis they ' +
  'thick thin thing things think thinking thinks third thirty this tho thomas thompson thomson thongs those thou ' +
  'though thought thoughts thousand thousands thread threaded threads threat threats three threshold throat ' +
  'through throw thru thu thumbnail thumbs thursday thus thy tic ticket tickets tid tie tied ties tiffany tiger ' +
  'tight til till tim time timely times timing tin tiny tion tip tips tired tis tissue tit titans title titles ' +
  'titten tiwaz tix tizzy tobacco tod today todd toe tog together toilet tokyo told toll tom tommy tomorrow ton ' +
  'tone toner tones tongue tonight tons tony too took tool toolbar tools top topic topics tops tor toronto ' +
  'torture toshiba tot total totally totals touch tough tour tourism tourist tours tow toward towards tower town ' +
  'towns township toy toyota toys trace track trackback tracked tracker tracking tracks trade trademark trading ' +
  'tradition traffic trail trailer trailers trails train trained training tramadol trans transfer transfers ' +
  'transit translate transport travel traveler traveling treat treated treatment tree trees trek trembl trend ' +
  'trends tri trial trials tricks tried trim trip triple trips troops tropical trouble truck trucks true truly ' +
  'trunk trust trusted truth try trying tub tube tue tuesday tug tui tuition tun tune tup turbo turkey turkish ' +
  'turn turned turner turning turns tut tutorial tutorials tux tvs twa twelve twenty twice twiki twin two tye ' +
  'type types typical typically udo uds uey ugh uke ukraine ula ule ultimate ultra ulu umm ump ums una unable und ' +
  'undefined under underwear uni uniform union uniprotkb unique unit united units universal universe unix unknown ' +
  'unless unlike unlimited uns until untitled unto unusual upcoming update updated updates upgrade upgrades ' +
  'upload upon upper ups upu upwax urb urban urd ure url urn urp urw usa usage usb usc usd use used useful user ' +
  'username users uses using usr usual usually uta utah utc ute utilities utility utils uts utu uva uzbak uzbeg ' +
  'uzbek vac vacation vacations vacuum val valentine valid valley valuable value values valve van vancouver var ' +
  'variable variables variation variety various vary vas vast vat vau vav vaw vbulletin vector vee veg vegas ' +
  'vehicle vehicles vejoz velocity vendor vendors venezuela venture venue venues verified verify verizon vermont ' +
  'version versions versus vertical very vet veterans vex vhs via vibex vibix vic vice victim victims victor ' +
  'victoria victory vid video videos vie vietnam view viewed viewer viewing views vig vijay villa village villas ' +
  'vim vin vincent vintage vinyl violation violence violent virgin virginia virtual virtually virus vis visa ' +
  'visible vision visit visited visiting visitor visitors visits vista visual vital vitamin vitamins vivax vizir ' +
  'vizor vizzy voe voice voices void voip vol voltage volume voluntary volunteer von voraz vote voted voters ' +
  'votes voting vow vox vug vum wad wae wag wage wait waiting wake wales walk walked walker walking wall ' +
  'wallpaper walls walter waltz wan wanna want wanted wants wanze wap war ward warehouse warm warner warning ' +
  'warranty warren wars was wash waste wat watch watched watches watching water waters wave waves waw wax waxy ' +
  'way wayne ways wazir weak wealth weapon weapons wear wearing weather web webcam weblog webmaster website ' +
  'websites wed wedding weddings wednesday wee week weekend weekends weekly weeks weeze wei weight weird welcome ' +
  'welfare well wellness wells wen went were west western wet wezen wha what whatever wheel wheels when whenever ' +
  'where whereas whether which while whilst white whiz whizz who whole wholesale whom whose whuz why wide widely ' +
  'width wife wig wiki wikipedia wild wildlife will william williams willing wilson win wind window windows winds ' +
  'windz wine wing wings winner winners winning wins winter winze wire wireless wis wisconsin wisdom wise wish ' +
  'wishes wishlist wit with within without witness wiz wizard wizen wizes woe wog wok wolf woman women womens won ' +
  'wonder wonderful wondering woo wood wooden woods wootz woozy wop word words work worked worker workers ' +
  'workforce working workplace works workshop workshops world worlds worldwide worry worse worship worst worth ' +
  'wos wot would wow wrap wrestling wright write writer writers writes writing written wrong wrote wry wud wuzzy ' +
  'www wye wyn wyoming xanax xbox xerox xhtml xicak xis xix xml xxi xxii xxiii xxiv xylem xylic yag yah yahoo yak ' +
  'yam yap yaqui yar yard yards yaw yay yazoo yea yeah year years yeh yellow yen yep yer yes yesterday yet yew ' +
  'yezdi yezzy ygo yid yield yin yip yob yod yoe yog yoga yok yon yoo yop york yorkshire you young younger your ' +
  'yours yourself youth youze yow yquem yuk yum yup yus zach zack zag zakah zakat zambia zambo zanza zanze zap ' +
  'zaque zarfs zas zax zaxes zayat zayin zazen zdnet zea zealand zebec zebra zebub zed zee zek zeke zeks zel ' +
  'zemmi zep zer zero zes zesty zex zhmud zho ziff ziffs zig zigzag zigzagged zigzags zihar zilch zimb zimbabwe ' +
  'zimbi zimme zimmi zimmy zin zincy zingy zink zinke zinky zip zipper zippy zirak zit zizel zizia zizit zizz ' +
  'zloty zmudz zoa zocco zoe zohak zokor zol zombi zone zones zoo zooks zoom zooty zoque zos zou zowie zox ' +
  'zucchini zucchinis zucco zum zus zuz zuza zyga zygal zygon zyme zymes zymic zymin zzz';

export const WORDS = DICTIONARY_TEXT.split(' ');
export const WORD_SET = new Set(WORDS);

export function isValidWord(word) {
  return WORD_SET.has(String(word).toLowerCase());
}

// Words the rack dealer can seed a round from: long enough to be a
// satisfying find, heavy enough to threaten the Professor's target.
export const SEED_WORDS = WORDS.filter(
  (w) => w.length >= 4 && w.length <= 7 && weighWord(w) >= 14 && weighWord(w) <= 30,
);

// Dictionary words whose weight lands near a target: how Professor
// Plank chooses his answer, and how the dealer keeps a rack honest.
export function wordsNearWeight(target, tolerance) {
  return WORDS.filter((w) => Math.abs(weighWord(w) - target) <= tolerance);
}
