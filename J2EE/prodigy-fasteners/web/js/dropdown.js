function buildsearch()
{
	var getyear = $( "#search-year option:selected" ).text();
	var getmake = $( "#search-make option:selected" ).text();
	var getmodel = $( "#search-model option:selected" ).text();
}
var $w = jQuery.noConflict();
$w(document).ready(function () {
	var year='<option value="1999">1999</option><option value="2000">2000</option><option value="2001">2001</option><option value="2002">2002</option><option value="2003">2003</option><option value="2004">2004</option><option value="2005">2005</option><option value="2006">2006</option><option value="2007">2007</option><option value="2008">2008</option><option value="2009">2009</option><option value="2010">2010</option><option value="2011">2011</option><option value="2012">2012</option><option value="2013">2013</option><option value="2014">2014</option><option value="2015">2015</option><option value="2016">2016</option><option value="2017">2017</option><option value="2018">2018</option><option value="2019">2019</option><option value="2020">2020</option>';
	$("#search-year").append(year);
});
	function selectyear()
	{
	var year = $("#search-year").val();
	var make = '<option value="ACURA">ACURA</option><option value="ALFA ROMEO">ALFA ROMEO</option><option value="AM GENERAL">AM GENERAL</option><option value="AMC">AMC</option><option value="AMERICAN GENERAL">AMERICAN GENERAL</option><option value="ASTON MARTIN">ASTON MARTIN</option><option value="AUDI">AUDI</option><option value="AUSTIN HEALEY">AUSTIN HEALEY</option><option value="AVANTI">AVANTI</option><option value="BENTLEY">BENTLEY</option><option value="BMW">BMW</option><option value="BRICKLIN">BRICKLIN</option><option value="BUGATTI">BUGATTI</option><option value="BUICK">BUICK</option><option value="CADILLAC">CADILLAC</option><option value="CARROZZERIA">CARROZZERIA</option><option value="CHEVROLET">CHEVROLET</option><option value="CHRYSLER">CHRYSLER</option><option value="CITROEN">CITROEN</option><option value="DAEWOO">DAEWOO</option><option value="DAIHATSU">DAIHATSU</option><option value="DAIMLER">DAIMLER</option><option value="DATSUN">DATSUN</option><option value="DELOREAN">DELOREAN</option><option value="DESOTO">DESOTO</option><option value="DODGE">DODGE</option><option value="EAGLE">EAGLE</option><option value="FERRARI">FERRARI</option><option value="FIAT">FIAT</option><option value="FISKER">FISKER</option><option value="FORD">FORD</option><option value="GENESIS">GENESIS</option><option value="GEO">GEO</option><option value="GMC">GMC</option><option value="HONDA">HONDA</option><option value="HUDSON">HUDSON</option><option value="HUMMER">HUMMER</option><option value="HYUNDAI">HYUNDAI</option><option value="INFINITI">INFINITI</option><option value="INTERNATIONAL">INTERNATIONAL</option><option value="ISUZU">ISUZU</option><option value="JAGUAR">JAGUAR</option><option value="JEEP">JEEP</option><option value="KARMA">KARMA</option><option value="Kawasaki">Kawasaki</option><option value="KIA">KIA</option><option value="LAMBORGHINI">LAMBORGHINI</option><option value="LANCIA">LANCIA</option><option value="LAND ROVER">LAND ROVER</option><option value="LEXUS">LEXUS</option><option value="LINCOLN">LINCOLN</option><option value="LOTUS">LOTUS</option><option value="MASERATI">MASERATI</option><option value="MAYBACH">MAYBACH</option><option value="MAZDA">MAZDA</option><option value="MCLAREN">MCLAREN</option><option value="MERCEDES BENZ">MERCEDES BENZ</option><option value="MERCURY">MERCURY</option><option value="MERKUR">MERKUR</option><option value="MG">MG</option><option value="MINI">MINI</option><option value="MITSUBISHI">MITSUBISHI</option><option value="NEW">NEW</option><option value="NISSAN">NISSAN</option><option value="NoMake">NoMake</option><option value="OLDSMOBILE">OLDSMOBILE</option><option value="OPEL">OPEL</option><option value="PACKARD">PACKARD</option><option value="PANOZ">PANOZ</option><option value="PEUGEOT">PEUGEOT</option><option value="PININFARINA">PININFARINA</option><option value="PLYMOUTH">PLYMOUTH</option><option value="Polaris">Polaris</option><option value="POLESTAR">POLESTAR</option><option value="PONTIAC">PONTIAC</option><option value="PORSCHE">PORSCHE</option><option value="RAM">RAM</option><option value="RENAULT">RENAULT</option><option value="ROLLS ROYCE">ROLLS ROYCE</option><option value="ROVER">ROVER</option><option value="SAAB">SAAB</option><option value="SATURN">SATURN</option><option value="SCION">SCION</option><option value="SMART">SMART</option><option value="SRT">SRT</option><option value="STERLING">STERLING</option><option value="STUDEBAKER">STUDEBAKER</option><option value="SUBARU">SUBARU</option><option value="SUNBEAM">SUNBEAM</option><option value="SUZUKI">SUZUKI</option><option value="TESLA">TESLA</option><option value="TOYOTA">TOYOTA</option><option value="TRIUMPH">TRIUMPH</option><option value="VOLKSWAGEN">VOLKSWAGEN</option><option value="VOLVO">VOLVO</option><option value="VW">VW</option><option value="Willys">Willys</option><option value="Yamaha">Yamaha</option><option value="YUGO">YUGO</option>';
	$w("#search-make").append(make);
	$("#search-make").removeAttr("disabled");
	}	



 function selectmake()
{	
	var make = $("#search-make").val();
	var ACURA = '<option value="CL">CL</option><option value="TL">TL</option><option value="RL">RL</option><option value="INTEGRA">INTEGRA</option><option value="LEGEND">LEGEND</option><option value="MDX ">MDX </option><option value="NSX">NSX</option><option value="VIGOR">VIGOR</option><option value="EL">EL</option><option value="RSX 2">RSX 2</option><option value="SLX">SLX</option><option value="TSX">TSX</option><option value="RSX">RSX</option><option value="RDX">RDX</option><option value="RLX">RLX</option><option value="ILX">ILX</option><option value="ZDX">ZDX</option><option value="TSX SPORT WAGON">TSX SPORT WAGON</option><option value="TLX">TLX</option>';

	var ALFA_ROMEO='<option value="164">164</option><option value="GTV-6">GTV-6</option><option value="MILANO">MILANO</option><option value="SPIDER QUADRIFOGLIO">SPIDER QUADRIFOGLIO</option><option value="SPIDER">SPIDER</option><option value="SPIDER GRADUATE">SPIDER GRADUATE</option><option value="SPIDER VELOCE">SPIDER VELOCE</option><option value="147">147</option><option value="156">156</option><option value="166">166</option><option value="ALFETTA">ALFETTA</option><option value="GTV6">GTV6</option><option value="4C">4C</option><option value="GIULIA">GIULIA</option><option value="GIULIA QUADRIFOGLIO">GIULIA QUADRIFOGLIO</option><option value="STELVIO">STELVIO</option><option value="8C COMPETIZIONE">8C COMPETIZIONE</option><option value="STELVIO QUADRIFOGLIO">STELVIO QUADRIFOGLIO</option>';

	var AM_GENERAL='<option value="HUMMER">HUMMER</option>';

	var AMC='<option value="CONCORD">CONCORD</option><option value="EAGLE">EAGLE</option><option value="ENCORE">ENCORE</option><option value="GREMLIN">GREMLIN</option><option value="HORNET">HORNET</option><option value="JAVELIN">JAVELIN</option><option value="MATADOR">MATADOR</option><option value="PACER">PACER</option><option value="REBEL">REBEL</option><option value="SCRAMBLER">SCRAMBLER</option><option value="SPIRIT">SPIRIT</option><option value="ALLIANCE">ALLIANCE</option><option value="GTA">GTA</option><option value="RAMBLER">RAMBLER</option><option value="AMX">AMX</option><option value="EAGLE 30">EAGLE 30</option><option value="EAGLE 50">EAGLE 50</option><option value="METROPOLITAN">METROPOLITAN</option>';

	var AMERICAN_GENERAL='<option value="HUMMER">HUMMER</option><option value="AMBASSADOR">AMBASSADOR</option><option value="Jeep DJ">Jeep DJ</option>';

	var ASTON_MARTIN='<option value="DB9">DB9</option><option value="V8 VANTAGE">V8 VANTAGE</option><option value="DB7">DB7</option><option value="V12 VANQUISH">V12 VANQUISH</option><option value="DBS">DBS</option><option value="V12 VANTAGE S">V12 VANTAGE S</option><option value="V12 VANTAGE">V12 VANTAGE</option><option value="RAPIDE">RAPIDE</option><option value="RAPIDE S">RAPIDE S</option><option value="VANQUISH">VANQUISH</option><option value="VIRAGE">VIRAGE</option><option value="DB11">DB11</option><option value="VANQUISH S">VANQUISH S</option><option value="VANTAGE">VANTAGE</option><option value="RAPIDE AMR">RAPIDE AMR</option>';

	var AUDI='<option value="100">100</option><option value="200">200</option><option value="4000">4000</option><option value="5000">5000</option><option value="80">80</option><option value="90">90</option><option value="A4">A4</option><option value="A6">A6</option><option value="A8">A8</option><option value="ALLROAD">ALLROAD</option><option value="CABRIOLET">CABRIOLET</option><option value="GT">GT</option><option value="QUATTRO">QUATTRO</option><option value="S4">S4</option><option value="S6">S6</option><option value="TT">TT</option><option value="COUPE">COUPE</option><option value="S8">S8</option><option value="FOX">FOX</option><option value="A3">A3</option><option value="A5">A5</option><option value="RS 6">RS 6</option><option value="ALLROAD QUATTRO">ALLROAD QUATTRO</option><option value="V8">V8</option><option value="Q7">Q7</option><option value="S5">S5</option><option value="RS4">RS4</option><option value="R8">R8</option><option value="Q5">Q5</option><option value="S7">S7</option><option value="TTS">TTS</option><option value="A7">A7</option><option value="SQ5">SQ5</option><option value="RS7">RS7</option><option value="RS 5">RS 5</option><option value="TT RS">TT RS</option><option value="Q5 HYBRID">Q5 HYBRID</option><option value="Q3">Q3</option><option value="S3">S3</option><option value="RS 7">RS 7</option><option value="A3 SPORTBACK E-TRON">A3 SPORTBACK E-TRON</option><option value="RS 4">RS 4</option><option value="A8 L">A8 L</option><option value="A4 ALLROAD">A4 ALLROAD</option><option value="S8 PLUS">S8 PLUS</option><option value="A5 SPORTBACK">A5 SPORTBACK</option><option value="S5 SPORTBACK">S5 SPORTBACK</option><option value="RS 3">RS 3</option><option value="Q8">Q8</option><option value="RS 5 SPORTBACK">RS 5 SPORTBACK</option><option value="E-TRON">E-TRON</option><option value="A6 ALLROAD">A6 ALLROAD</option><option value="SQ8">SQ8</option><option value="SQ7">SQ7</option><option value="RS Q8">RS Q8</option>';

	var AUSTIN_HEALEY='<option value="SPRITE">SPRITE</option><option value="FX4">FX4</option>';

	var AVANTI='<option value="CONVERTIBLE">CONVERTIBLE</option>';

	var BENTLEY='<option value="BROOKLANDS">BROOKLANDS</option><option value="CONTINENTAL GTC">CONTINENTAL GTC</option><option value="ARNAGE">ARNAGE</option><option value="CONTINENTAL FLYING SPUR">CONTINENTAL FLYING SPUR</option><option value="CONTINENTAL GT SPEED">CONTINENTAL GT SPEED</option><option value="AZURE">AZURE</option><option value="CONTINENTAL GT">CONTINENTAL GT</option><option value="CONTINENTAL">CONTINENTAL</option><option value="CONTINENTAL GT V8">CONTINENTAL GT V8</option><option value="CONTINENTAL GTC V8 S">CONTINENTAL GTC V8 S</option><option value="MULSANNE">MULSANNE</option><option value="CONTINENTAL GTC SPEED">CONTINENTAL GTC SPEED</option><option value="FLYING SPUR">FLYING SPUR</option><option value="AZURE T">AZURE T</option><option value="CONTINENTAL FLYING SPUR S">CONTINENTAL FLYING SPUR S</option><option value="CONTINENTAL SUPERSPORTS">CONTINENTAL SUPERSPORTS</option><option value="CONTINENTAL GT V8 S">CONTINENTAL GT V8 S</option><option value="CONTINENTAL GTC V8">CONTINENTAL GTC V8</option><option value="FLYING SPUR V8">FLYING SPUR V8</option><option value="FLYING SPUR W12">FLYING SPUR W12</option><option value="CONTINENTAL GT3-R">CONTINENTAL GT3-R</option><option value="MULSANNE SPEED">MULSANNE SPEED</option><option value="BENTAYGA W12 FIRST EDITIO">BENTAYGA W12 FIRST EDITIO</option><option value="BENTAYGA W12">BENTAYGA W12</option><option value="MULSANNE EXTENDED WHEELBA">MULSANNE EXTENDED WHEELBA</option><option value="FLYING SPUR W12 S">FLYING SPUR W12 S</option><option value="FLYING SPUR V8 S">FLYING SPUR V8 S</option><option value="BENTAYGA ACTIVITY EDITION">BENTAYGA ACTIVITY EDITION</option><option value="BENTAYGA BLACK EDITION">BENTAYGA BLACK EDITION</option><option value="BENTAYGA ONYX EDITION">BENTAYGA ONYX EDITION</option><option value="BENTAYGA MULLINER EDITION">BENTAYGA MULLINER EDITION</option><option value="BENTAYGA W12 SIGNATURE ED">BENTAYGA W12 SIGNATURE ED</option><option value="BENTAYGA">BENTAYGA</option>';

	var BMW='<option value="1600">1600</option><option value="2002">2002</option><option value="3 SERIES">3 SERIES</option><option value="5 SERIES">5 SERIES</option><option value="6 SERIES">6 SERIES</option><option value="7 SERIES">7 SERIES</option><option value="8 SERIES">8 SERIES</option><option value="ISETTA">ISETTA</option><option value="L7">L7</option><option value="M SERIES">M SERIES</option><option value="X5">X5</option><option value="Z3">Z3</option><option value="L6">L6</option><option value="Z8">Z8</option><option value="M5">M5</option><option value="X6">X6</option><option value="1 SERIES">1 SERIES</option><option value="M3">M3</option><option value="Z4">Z4</option><option value="X3">X3</option><option value="M6">M6</option><option value="ALPINA">ALPINA</option><option value="M">M</option><option value="Z4 M">Z4 M</option><option value="ALPINA B7">ALPINA B7</option><option value="M4">M4</option><option value="I3">I3</option><option value="2 SERIES">2 SERIES</option><option value="4 SERIES">4 SERIES</option><option value="X6 M">X6 M</option><option value="ACTIVEE">ACTIVEE</option><option value="X1">X1</option><option value="X5 M">X5 M</option><option value="X4">X4</option><option value="I8">I8</option><option value="M2">M2</option><option value="ACTIVEHYBRID X6">ACTIVEHYBRID X6</option><option value="X7">X7</option><option value="X2">X2</option><option value="X3 M">X3 M</option><option value="M8">M8</option><option value="X4 M">X4 M</option>';

	var BRICKLIN='<option value="SV-1">SV-1</option>';

	var BUGATTI='<option value="VEYRON 16.4">VEYRON 16.4</option>';

	var BUICK='<option value="APOLLO">APOLLO</option><option value="CENTURION">CENTURION</option><option value="CENTURY">CENTURY</option><option value="ELECTRA">ELECTRA</option><option value="GRAN SPORT">GRAN SPORT</option><option value="HEARSE">HEARSE</option><option value="LE SABRE">LE SABRE</option><option value="PARK AVENUE">PARK AVENUE</option><option value="REATTA">REATTA</option><option value="REGAL">REGAL</option><option value="RIVIERA">RIVIERA</option><option value="ROADMASTER">ROADMASTER</option><option value="SKYHAWK">SKYHAWK</option><option value="SKYLARK">SKYLARK</option><option value="SOMERSET">SOMERSET</option><option value="OPEL">OPEL</option><option value="RENDEZVOUS">RENDEZVOUS</option><option value="ESTATE">ESTATE</option><option value="WILDCAT">WILDCAT</option><option value="INVITICA">INVITICA</option><option value="SPECIAL">SPECIAL</option><option value="TERRAZA">TERRAZA</option><option value="LACROSSE">LACROSSE</option><option value="RAINIER">RAINIER</option><option value="LESABRE">LESABRE</option><option value="ESTATE WAGON">ESTATE WAGON</option><option value="LUCERNE">LUCERNE</option><option value="SOMERSET REGAL">SOMERSET REGAL</option><option value="ENCLAVE">ENCLAVE</option><option value="VERANO">VERANO</option><option value="ENCORE">ENCORE</option><option value="CASCADA">CASCADA</option><option value="ENVISION">ENVISION</option><option value="REGAL SPORTBACK">REGAL SPORTBACK</option><option value="REGAL TOURX">REGAL TOURX</option><option value="ENCORE GX">ENCORE GX</option>';
	
	var CADILLAC='<option value="ALLANTE">ALLANTE</option><option value="CATERA">CATERA</option><option value="CIMARRON">CIMARRON</option><option value="DEVILLE">DEVILLE</option><option value="ELDORADO">ELDORADO</option><option value="ESCALADE">ESCALADE</option><option value="FLEETWOOD">FLEETWOOD</option><option value="FLEETWOOD 75 LIMO">FLEETWOOD 75 LIMO</option><option value="SEVILLE">SEVILLE</option><option value="BROUGHAM">BROUGHAM</option><option value="SIXTY SPECIAL">SIXTY SPECIAL</option><option value="HEARSE">HEARSE</option><option value="ELEGANTE">ELEGANTE</option><option value="SRX">SRX</option><option value="STS-V">STS-V</option><option value="CTS">CTS</option><option value="XLR">XLR</option><option value="CTS-V">CTS-V</option><option value="FLEETWOOD BROUGHAM">FLEETWOOD BROUGHAM</option><option value="ESCALADE ESV">ESCALADE ESV</option><option value="XLR-V">XLR-V</option><option value="DTS">DTS</option><option value="ESCALADE EXT">ESCALADE EXT</option><option value="STS">STS</option><option value="CALAIS">CALAIS</option><option value="ATS">ATS</option><option value="XTS">XTS</option><option value="ESCALADE HYBRID">ESCALADE HYBRID</option><option value="XTS PRO">XTS PRO</option><option value="DTS PRO">DTS PRO</option><option value="ELR">ELR</option><option value="ATS-V">ATS-V</option><option value="CT6">CT6</option><option value="XT5">XT5</option><option value="CT6 HYBRID">CT6 HYBRID</option><option value="CT6 PLUG-IN HYBRID">CT6 PLUG-IN HYBRID</option><option value="XT6">XT6</option><option value="CT6-V">CT6-V</option><option value="XT4">XT4</option><option value="CT5">CT5</option><option value="CT4">CT4</option>';
	
	var CARROZZERIA='<option value="BERTONE">BERTONE</option>';
	
	var CHEVROLET='<option value="ASTROVAN">ASTROVAN</option><option value="BEL AIR">BEL AIR</option><option value="BERETTA">BERETTA</option><option value="BISCAYNE">BISCAYNE</option><option value="BLAZER">BLAZER</option><option value="CAMARO">CAMARO</option><option value="CAPRICE">CAPRICE</option><option value="CAVALIER">CAVALIER</option><option value="CELEBRITY">CELEBRITY</option><option value="CHEVELLE">CHEVELLE</option><option value="CHEVETTE">CHEVETTE</option><option value="CITATION">CITATION</option><option value="CORSICA">CORSICA</option><option value="CORVAIR">CORVAIR</option><option value="CORVETTE">CORVETTE</option><option value="EL CAMINO">EL CAMINO</option><option value="IMPALA">IMPALA</option><option value="LUMINA">LUMINA</option><option value="LUV TRUCK">LUV TRUCK</option><option value="MALIBU">MALIBU</option><option value="MONTE CARLO">MONTE CARLO</option><option value="MONZA">MONZA</option><option value="NOVA">NOVA</option><option value="S-10">S-10</option><option value="S-10 BLAZER">S-10 BLAZER</option><option value="SPECTRUM">SPECTRUM</option><option value="SPRINT">SPRINT</option><option value="SUBURBAN">SUBURBAN</option><option value="SUNBURST">SUNBURST</option><option value="TAHOE">TAHOE</option><option value="TRACKER">TRACKER</option><option value="TRAILBLAZER">TRAILBLAZER</option><option value="VEGA">VEGA</option><option value="VENTURE">VENTURE</option><option value="LUMINA VAN">LUMINA VAN</option><option value="AVALANCHE">AVALANCHE</option><option value="VAN">VAN</option><option value="METRO">METRO</option><option value="PRIZM">PRIZM</option><option value="CAMARO Z28">CAMARO Z28</option><option value="LAGUNA">LAGUNA</option><option value="CONCOURSE">CONCOURSE</option><option value="56 CHEVY">56 CHEVY</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="APACHE">APACHE</option><option value="C/K 10 SERIES">C/K 10 SERIES</option><option value="ASTRO">ASTRO</option><option value="TRAILBLAZER EXT">TRAILBLAZER EXT</option><option value="SSR">SSR</option><option value="R/V 20 SERIES">R/V 20 SERIES</option><option value="EXPRESS CARGO">EXPRESS CARGO</option><option value="SILVERADO 3500HD">SILVERADO 3500HD</option><option value="SILVERADO 3500 CLASSIC">SILVERADO 3500 CLASSIC</option><option value="MALIBU HYBRID">MALIBU HYBRID</option><option value="C/K 30 SERIES">C/K 30 SERIES</option><option value="COBALT">COBALT</option><option value="LUMINA MINIVAN">LUMINA MINIVAN</option><option value="C/K 1500 SERIES">C/K 1500 SERIES</option><option value="EXPRESS CUTAWAY">EXPRESS CUTAWAY</option><option value="SILVERADO 2500HD">SILVERADO 2500HD</option><option value="R/V 2500 SERIES">R/V 2500 SERIES</option><option value="SPORTVAN">SPORTVAN</option><option value="ASTRO CARGO">ASTRO CARGO</option><option value="SILVERADO 1500HD CLASSIC">SILVERADO 1500HD CLASSIC</option><option value="HHR">HHR</option><option value="CHEVY VAN">CHEVY VAN</option><option value="SILVERADO 2500">SILVERADO 2500</option><option value="SILVERADO 1500 CLASSIC">SILVERADO 1500 CLASSIC</option><option value="MALIBU MAXX">MALIBU MAXX</option><option value="R/V 30 SERIES">R/V 30 SERIES</option><option value="LUV">LUV</option><option value="COLORADO">COLORADO</option><option value="UPLANDER">UPLANDER</option><option value="MALIBU CLASSIC">MALIBU CLASSIC</option><option value="C/K 20 SERIES">C/K 20 SERIES</option><option value="EXPRESS">EXPRESS</option><option value="AVEO">AVEO</option><option value="R/V 3500 SERIES">R/V 3500 SERIES</option><option value="SILVERADO 3500">SILVERADO 3500</option><option value="CLASSIC">CLASSIC</option><option value="R/V 10 SERIES">R/V 10 SERIES</option><option value="SILVERADO 1500 SS">SILVERADO 1500 SS</option><option value="SILVERADO 2500HD CLASSIC">SILVERADO 2500HD CLASSIC</option><option value="TAHOE LIMITED/Z71">TAHOE LIMITED/Z71</option><option value="C/K 3500 SERIES">C/K 3500 SERIES</option><option value="C/K 2500 SERIES">C/K 2500 SERIES</option><option value="SILVERADO 1500 SS CLASSIC">SILVERADO 1500 SS CLASSIC</option><option value="EQUINOX">EQUINOX</option><option value="SILVERADO 1500HD">SILVERADO 1500HD</option><option value="SILVERADO 1500">SILVERADO 1500</option><option value="CHEVY VAN CLASSIC">CHEVY VAN CLASSIC</option><option value="FLEETLINE">FLEETLINE</option><option value="SONIC">SONIC</option><option value="TRAVERSE">TRAVERSE</option><option value="BLACK DIAMOND AVALANCHE">BLACK DIAMOND AVALANCHE</option><option value="CAPTIVA SPORT">CAPTIVA SPORT</option><option value="SILVERADO 1500 HYBRID">SILVERADO 1500 HYBRID</option><option value="CORVETTE STINGRAY">CORVETTE STINGRAY</option><option value="TAHOE HYBRID">TAHOE HYBRID</option><option value="CITY EXPRESS CARGO">CITY EXPRESS CARGO</option><option value="SS">SS</option><option value="SILVERADO 3500HD CC">SILVERADO 3500HD CC</option><option value="SPARK EV">SPARK EV</option><option value="CAPTIVA SPORT FLEET">CAPTIVA SPORT FLEET</option><option value="VOLT">VOLT</option><option value="IMPALA LIMITED">IMPALA LIMITED</option><option value="SPARK">SPARK</option><option value="CRUZE">CRUZE</option><option value="IMPALA LIMITED POLICE">IMPALA LIMITED POLICE</option><option value="TRAX">TRAX</option><option value="EXPRESS PASSENGER">EXPRESS PASSENGER</option><option value="CRUZE LIMITED">CRUZE LIMITED</option><option value="MALIBU LIMITED">MALIBU LIMITED</option><option value="BOLT EV">BOLT EV</option><option value="SILVERADO 1500 LD">SILVERADO 1500 LD</option>';
	
	var CHRYSLER='<option value="300M">300M</option><option value="CIRRUS">CIRRUS</option><option value="CONCORDE">CONCORDE</option><option value="CONQUEST">CONQUEST</option><option value="CORDOBA">CORDOBA</option><option value="E CLASS">E CLASS</option><option value="FIFTH AVENUE">FIFTH AVENUE</option><option value="IMPERIAL">IMPERIAL</option><option value="LEBARON">LEBARON</option><option value="NEW YORKER">NEW YORKER</option><option value="NEWPORT">NEWPORT</option><option value="PT CRUISER">PT CRUISER</option><option value="SALON">SALON</option><option value="SEBRING">SEBRING</option><option value="TC">TC</option><option value="LHS">LHS</option><option value="EXECUTIVE">EXECUTIVE</option><option value="LASER">LASER</option><option value="TOWN AND COUNTRY">TOWN AND COUNTRY</option><option value="WINDSOR">WINDSOR</option><option value="CROSSFIRE">CROSSFIRE</option><option value="300C SRT-8">300C SRT-8</option><option value="GRAND VOYAGER">GRAND VOYAGER</option><option value="LE BARON">LE BARON</option><option value="CROSSFIRE SRT-6">CROSSFIRE SRT-6</option><option value="PACIFICA">PACIFICA</option><option value="INTREPID">INTREPID</option><option value="PROWLER">PROWLER</option><option value="ASPEN">ASPEN</option><option value="300">300</option><option value="VOYAGER">VOYAGER</option><option value="200">200</option><option value="200 CONVERTIBLE">200 CONVERTIBLE</option><option value="ASPEN HYBRID">ASPEN HYBRID</option><option value="300C">300C</option><option value="PACIFICA HYBRID">PACIFICA HYBRID</option>';
	
	var CITROEN='<option value="DS">DS</option>';
	
	var DAEWOO='<option value="LEGANZA">LEGANZA</option><option value="NUBIRA">NUBIRA</option><option value="KORRANDO">KORRANDO</option><option value="LANOS">LANOS</option>';
	
	var DAIHATSU='<option value="CHARADE">CHARADE</option><option value="ROCKY">ROCKY</option>';
	
	var DAIMLER='<option value="CONQUEST">CONQUEST</option>';
	
	var DATSUN='<option value="210">210</option><option value="240">240</option><option value="260">260</option><option value="280">280</option><option value="300">300</option><option value="310">310</option><option value="510">510</option><option value="710">710</option><option value="810">810</option><option value="B210">B210</option><option value="1600">1600</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="200">200</option><option value="1200">1200</option><option value="620">620</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="PICKUP">PICKUP</option><option value="PULSAR">PULSAR</option><option value="MAXIMA">MAXIMA</option><option value="STANZA">STANZA</option><option value="SENTRA">SENTRA</option><option value="280ZX">280ZX</option><option value="200SX">200SX</option>';
	
	var DELOREAN='<option value="DMC-12">DMC-12</option>';
	
	var DESOTO='<option value="DIPLOMAT">DIPLOMAT</option>';
	
	var DODGE='<option value="600">600</option><option value="ARIES">ARIES</option><option value="ASPEN">ASPEN</option><option value="AVENGER">AVENGER</option><option value="CARAVAN">CARAVAN</option><option value="CHALLENGER">CHALLENGER</option><option value="CHARGER">CHARGER</option><option value="COLT">COLT</option><option value="CORONET">CORONET</option><option value="DAKOTA">DAKOTA</option><option value="DART">DART</option><option value="DAYTONA">DAYTONA</option><option value="DIPLOMAT">DIPLOMAT</option><option value="DURANGO">DURANGO</option><option value="DYNASTY">DYNASTY</option><option value="INTREPID">INTREPID</option><option value="MAGNUM">MAGNUM</option><option value="MIRADA">MIRADA</option><option value="MONACO">MONACO</option><option value="NEON">NEON</option><option value="OMNI">OMNI</option><option value="POLARA">POLARA</option><option value="RAIDER">RAIDER</option><option value="RAMCHARGER">RAMCHARGER</option><option value="RAMPAGE">RAMPAGE</option><option value="SHADOW">SHADOW</option><option value="ST. REGIS">ST. REGIS</option><option value="STEALTH">STEALTH</option><option value="STRATUS">STRATUS</option><option value="SWINGER">SWINGER</option><option value="VIPER">VIPER</option><option value="400">400</option><option value="SPIRIT">SPIRIT</option><option value="VAN">VAN</option><option value="COLT VISTA">COLT VISTA</option><option value="GRAND CARAVAN">GRAND CARAVAN</option><option value="RAM">RAM</option><option value="24">24</option><option value="CONQUEST">CONQUEST</option><option value="PHOENIX">PHOENIX</option><option value="D-50 PICKUP">D-50 PICKUP</option><option value="DEMON">DEMON</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="CHARGER SRT-8">CHARGER SRT-8</option><option value="MAGNUM SRT-8">MAGNUM SRT-8</option><option value="RAM PICKUP 2500">RAM PICKUP 2500</option><option value="CALIBER">CALIBER</option><option value="RAM 350">RAM 350</option><option value="RAM PICKUP 1500">RAM PICKUP 1500</option><option value="RAM 150">RAM 150</option><option value="RAM 50 PICKUP">RAM 50 PICKUP</option><option value="RAM VAN">RAM VAN</option><option value="RAM 100">RAM 100</option><option value="ARIES K">ARIES K</option><option value="JOURNEY">JOURNEY</option><option value="RAM 250">RAM 250</option><option value="RAM WAGON">RAM WAGON</option><option value="OMNI 024">OMNI 024</option><option value="SPRINTER">SPRINTER</option><option value="NITRO">NITRO</option><option value="RAM CARGO">RAM CARGO</option><option value="ARIES AMERICA">ARIES AMERICA</option><option value="RAM PICKUP 1500 SRT-10">RAM PICKUP 1500 SRT-10</option><option value="RAM PICKUP 3500">RAM PICKUP 3500</option><option value="MINI RAM VAN">MINI RAM VAN</option><option value="NEON SRT-4">NEON SRT-4</option><option value="SPRINTER CARGO">SPRINTER CARGO</option><option value="D-100">D-100</option><option value="CUSTOM">CUSTOM</option><option value="RAM CHASSIS 4500">RAM CHASSIS 4500</option><option value="RAM CHASSIS 3500">RAM CHASSIS 3500</option><option value="LANCER">LANCER</option><option value="SRT VIPER">SRT VIPER</option><option value="SPRINTER CAB CHASSIS">SPRINTER CAB CHASSIS</option><option value="SPRINTER PASSENGER">SPRINTER PASSENGER</option>';
	
	var EAGLE='<option value="MEDALLION">MEDALLION</option><option value="PREMIER">PREMIER</option><option value="SUMMIT">SUMMIT</option><option value="TALON">TALON</option><option value="VISION">VISION</option><option value="EAGLE 30">EAGLE 30</option>';
	
	var FERRARI='<option value="360">360</option><option value="456M">456M</option><option value="612 SCAGLIETTI">612 SCAGLIETTI</option><option value="ENZO">ENZO</option><option value="575M">575M</option><option value="599">599</option><option value="550">550</option><option value="SUPERAMERICA">SUPERAMERICA</option><option value="F430">F430</option><option value="F12BERLINETTA">F12BERLINETTA</option><option value="CALIFORNIA">CALIFORNIA</option><option value="FF">FF</option><option value="F430 SPIDER">F430 SPIDER</option><option value="430 SCUDERIA">430 SCUDERIA</option><option value="458 ITALIA">458 ITALIA</option><option value="458 SPIDER">458 SPIDER</option><option value="599 GTB FIORANO">599 GTB FIORANO</option><option value="599 GTO">599 GTO</option><option value="430 SCUDERIA SPIDER">430 SCUDERIA SPIDER</option><option value="CALIFORNIA T">CALIFORNIA T</option><option value="458 SPECIALE">458 SPECIALE</option><option value="360 SPIDER">360 SPIDER</option><option value="360 CHALLENGE STRADALE">360 CHALLENGE STRADALE</option><option value="360 MODENA">360 MODENA</option><option value="488 GTB">488 GTB</option><option value="488 SPIDER">488 SPIDER</option><option value="LAFERRARI">LAFERRARI</option><option value="458 SPECIALE A">458 SPECIALE A</option><option value="GTC4LUSSO">GTC4LUSSO</option><option value="PORTOFINO">PORTOFINO</option><option value="GTC4LUSSO T">GTC4LUSSO T</option><option value="488 PISTA">488 PISTA</option><option value="812 SUPERFAST">812 SUPERFAST</option><option value="488 PISTA SPIDER">488 PISTA SPIDER</option><option value="430 SCUDERIA SPIDER 16M">430 SCUDERIA SPIDER 16M</option><option value="F8 TRIBUTO">F8 TRIBUTO</option>';
	
	var FIAT='<option value="124CS">124CS</option><option value="STRADA">STRADA</option><option value="X1/9">X1/9</option><option value="1600">1600</option><option value="SPIDER">SPIDER</option><option value="X1/9">X1/9</option><option value="500L">500L</option><option value="500T">500T</option><option value="500C">500C</option><option value="500">500</option><option value="500E">500E</option><option value="500X">500X</option><option value="124 SPIDER">124 SPIDER</option><option value="2000">2000</option>';
	
	var FISKER='<option value="KARMA">KARMA</option>';
	
	var FORD='<option value="AEROSTAR">AEROSTAR</option><option value="ASPIRE">ASPIRE</option><option value="BRONCO">BRONCO</option><option value="BRONCO II">BRONCO II</option><option value="CONTOUR">CONTOUR</option><option value="COURIER">COURIER</option><option value="CROWN VICTORIA">CROWN VICTORIA</option><option value="ESCORT">ESCORT</option><option value="EXP">EXP</option><option value="EXPLORER">EXPLORER</option><option value="FAIRLANE">FAIRLANE</option><option value="FAIRMONT">FAIRMONT</option><option value="FALCON">FALCON</option><option value="FESTIVA">FESTIVA</option><option value="FIESTA">FIESTA</option><option value="FUTURA">FUTURA</option><option value="GALAXY">GALAXY</option><option value="GRAN TORINO">GRAN TORINO</option><option value="GRANADA">GRANADA</option><option value="LTD">LTD</option><option value="MAVERICK">MAVERICK</option><option value="MUSTANG">MUSTANG</option><option value="PINTO">PINTO</option><option value="PROBE">PROBE</option><option value="RANCHERO">RANCHERO</option><option value="RANGER">RANGER</option><option value="TAURUS">TAURUS</option><option value="TEMPO">TEMPO</option><option value="THUNDERBIRD">THUNDERBIRD</option><option value="TORINO">TORINO</option><option value="WINDSTAR">WINDSTAR</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="CLUB WAGON">CLUB WAGON</option><option value="VAN">VAN</option><option value="ESCAPE">ESCAPE</option><option value="EXCURSION">EXCURSION</option><option value="EXPEDITION">EXPEDITION</option><option value="FOCUS">FOCUS</option><option value="ZX2">ZX2</option><option value="COUNTRY SQUIRE">COUNTRY SQUIRE</option><option value="ELITE">ELITE</option><option value="MUSTANG GT">MUSTANG GT</option><option value="MUSTANG COBRA">MUSTANG COBRA</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="CORTINA">CORTINA</option><option value="EXPLORER SPORT">EXPLORER SPORT</option><option value="FOCUS SVT">FOCUS SVT</option><option value="F-150">F-150</option><option value="ECONOLINE CARGO">ECONOLINE CARGO</option><option value="FREESTYLE">FREESTYLE</option><option value="FIVE HUNDRED">FIVE HUNDRED</option><option value="E-450 SUPER DUTY">E-450 SUPER DUTY</option><option value="F-100">F-100</option><option value="F-250 SUPER DUTY">F-250 SUPER DUTY</option><option value="ESCAPE HYBRID">ESCAPE HYBRID</option><option value="TAURUS X">TAURUS X</option><option value="EXPEDITION EL">EXPEDITION EL</option><option value="E-250">E-250</option><option value="E-150">E-150</option><option value="EXPLORER SPORT TRAC">EXPLORER SPORT TRAC</option><option value="SHELBY GT500">SHELBY GT500</option><option value="F-450 SUPER DUTY">F-450 SUPER DUTY</option><option value="EDGE">EDGE</option><option value="FUSION">FUSION</option><option value="E-100">E-100</option><option value="F-150 HERITAGE">F-150 HERITAGE</option><option value="FLEX">FLEX</option><option value="E-350 SUPER DUTY">E-350 SUPER DUTY</option><option value="CONTOUR SVT">CONTOUR SVT</option><option value="F-350">F-350</option><option value="F-550 SUPER DUTY">F-550 SUPER DUTY</option><option value="WINDSTAR CARGO">WINDSTAR CARGO</option><option value="F-350 SUPER DUTY">F-350 SUPER DUTY</option><option value="E-350">E-350</option><option value="ECONOLINE WAGON">ECONOLINE WAGON</option><option value="LTD CROWN VICTORIA">LTD CROWN VICTORIA</option><option value="F-150 SVT LIGHTNING">F-150 SVT LIGHTNING</option><option value="FREESTAR">FREESTAR</option><option value="MUSTANG SVT COBRA">MUSTANG SVT COBRA</option><option value="F-250">F-250</option><option value="GT">GT</option><option value="STARLINER">STARLINER</option><option value="EDSEL RANGER">EDSEL RANGER</option><option value="DELIVERY WAGON">DELIVERY WAGON</option><option value="FUSION ENERGI">FUSION ENERGI</option><option value="TRANSIT CONNECT CARGO">TRANSIT CONNECT CARGO</option><option value="TRANSIT WAGON">TRANSIT WAGON</option><option value="C-MAX ENERGI">C-MAX ENERGI</option><option value="TRANSIT CONNECT">TRANSIT CONNECT</option><option value="TRANSIT CONNECT ELECTRIC">TRANSIT CONNECT ELECTRIC</option><option value="C-MAX HYBRID">C-MAX HYBRID</option><option value="E-SERIES CARGO">E-SERIES CARGO</option><option value="E-SERIES CHASSIS">E-SERIES CHASSIS</option><option value="E-SERIES WAGON">E-SERIES WAGON</option><option value="TRANSIT CARGO">TRANSIT CARGO</option><option value="TRANSIT CONNECT WAGON">TRANSIT CONNECT WAGON</option><option value="FUSION HYBRID">FUSION HYBRID</option><option value="TRANSIT CUTAWAY">TRANSIT CUTAWAY</option><option value="TRANSIT CHASSIS CAB">TRANSIT CHASSIS CAB</option><option value="SHELBY GT350">SHELBY GT350</option><option value="SHELBY GT350R">SHELBY GT350R</option><option value="EXPEDITION MAX">EXPEDITION MAX</option><option value="ECOSPORT">ECOSPORT</option><option value="TRANSIT PASSENGER">TRANSIT PASSENGER</option><option value="ESCAPE PLUG-IN HYBRID">ESCAPE PLUG-IN HYBRID</option><option value="EXPLORER HYBRID">EXPLORER HYBRID</option><option value="TRANSIT CREW">TRANSIT CREW</option><option value="MUSTANG MACH-E">MUSTANG MACH-E</option><option value="BRONCO SPORT">BRONCO SPORT</option>';
	
	var GENESIS='<option value="G80">G80</option><option value="G90">G90</option><option value="G70">G70</option>';
	
	var GEO='<option value="METRO">METRO</option><option value="PRIZM">PRIZM</option><option value="STORM">STORM</option><option value="SPECTRUM">SPECTRUM</option><option value="TRACKER">TRACKER</option><option value="SPRINT">SPRINT</option>';
	
	var GMC='<option value="JIMMY">JIMMY</option><option value="S-15 JIMMY">S-15 JIMMY</option><option value="VAN">VAN</option><option value="CABALLERO">CABALLERO</option><option value="ENVOY">ENVOY</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="SAFARI">SAFARI</option><option value="S-15">S-15</option><option value="SONOMA">SONOMA</option><option value="YUKON">YUKON</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="R/V 3500 SERIES">R/V 3500 SERIES</option><option value="SIERRA 3500HD">SIERRA 3500HD</option><option value="SAVANA">SAVANA</option><option value="YUKON XL">YUKON XL</option><option value="CANYON">CANYON</option><option value="SIERRA 1500">SIERRA 1500</option><option value="SYCLONE">SYCLONE</option><option value="SIERRA CLASSIC 2500">SIERRA CLASSIC 2500</option><option value="RALLY WAGON">RALLY WAGON</option><option value="VANDURA">VANDURA</option><option value="SIERRA 2500HD CLASSIC">SIERRA 2500HD CLASSIC</option><option value="SIERRA 1500HD">SIERRA 1500HD</option><option value="SIERRA CLASSIC 1500">SIERRA CLASSIC 1500</option><option value="C/K 2500 SERIES">C/K 2500 SERIES</option><option value="SAVANA CARGO">SAVANA CARGO</option><option value="C/K 3500 SERIES">C/K 3500 SERIES</option><option value="ENVOY XUV">ENVOY XUV</option><option value="SIERRA 2500">SIERRA 2500</option><option value="SIERRA 1500HD CLASSIC">SIERRA 1500HD CLASSIC</option><option value="SIERRA C3">SIERRA C3</option><option value="SIERRA CLASSIC 3500">SIERRA CLASSIC 3500</option><option value="SAFARI CARGO">SAFARI CARGO</option><option value="SIERRA 2500HD">SIERRA 2500HD</option><option value="ENVOY XL">ENVOY XL</option><option value="SIERRA 3500 CLASSIC">SIERRA 3500 CLASSIC</option><option value="ACADIA">ACADIA</option><option value="TYPHOON">TYPHOON</option><option value="C/K 1500 SERIES">C/K 1500 SERIES</option><option value="SIERRA 3500">SIERRA 3500</option><option value="YUKON DENALI">YUKON DENALI</option><option value="R/V 2500 SERIES">R/V 2500 SERIES</option><option value="SIERRA 1500 CLASSIC">SIERRA 1500 CLASSIC</option><option value="R/V 1500 SERIES">R/V 1500 SERIES</option><option value="SUBURBAN">SUBURBAN</option><option value="SPRINT">SPRINT</option><option value="SAVANA PASSENGER">SAVANA PASSENGER</option><option value="SAVANA CUTAWAY">SAVANA CUTAWAY</option><option value="SIERRA 1500 HYBRID">SIERRA 1500 HYBRID</option><option value="TERRAIN">TERRAIN</option><option value="SIERRA 3500HD CC">SIERRA 3500HD CC</option><option value="ACADIA LIMITED">ACADIA LIMITED</option><option value="SIERRA 2500 CLASSIC">SIERRA 2500 CLASSIC</option><option value="SIERRA 1500 LIMITED">SIERRA 1500 LIMITED</option>';
	
	var HONDA='<option value="ACCORD">ACCORD</option><option value="CIVIC">CIVIC</option><option value="CRX">CRX</option><option value="PASSPORT">PASSPORT</option><option value="PRELUDE">PRELUDE</option><option value="DEL SOL">DEL SOL</option><option value="CR-V">CR-V</option><option value="INSIGHT">INSIGHT</option><option value="ODYSSEY">ODYSSEY</option><option value="S2000">S2000</option><option value="FIT">FIT</option><option value="RIDGELINE">RIDGELINE</option><option value="PILOT">PILOT</option><option value="CIVIC DEL SOL">CIVIC DEL SOL</option><option value="ELEMENT">ELEMENT</option><option value="CIVIC CRX">CIVIC CRX</option><option value="FCX CLARITY">FCX CLARITY</option><option value="CROSSTOUR">CROSSTOUR</option><option value="ACCORD PLUG-IN">ACCORD PLUG-IN</option><option value="CR-Z">CR-Z</option><option value="FIT EV">FIT EV</option><option value="ACCORD HYBRID">ACCORD HYBRID</option><option value="ACCORD CROSSTOUR">ACCORD CROSSTOUR</option><option value="Nighthawk">Nighthawk</option><option value="FourTrax">FourTrax</option><option value="Sportrax">Sportrax</option><option value="Magna">Magna</option><option value="TRX">TRX</option><option value="HR-V">HR-V</option><option value="CLARITY FUEL CELL">CLARITY FUEL CELL</option><option value="CLARITY ELECTRIC">CLARITY ELECTRIC</option><option value="CLARITY PLUG-IN HYBRID">CLARITY PLUG-IN HYBRID</option><option value="CR-V HYBRID">CR-V HYBRID</option>';
	
	var HUDSON='<option value="PACEMAKER">PACEMAKER</option>';
	
	var HUMMER='<option value="H2">H2</option><option value="H2 SUT">H2 SUT</option><option value="H1">H1</option><option value="H3">H3</option><option value="H1 ALPHA">H1 ALPHA</option><option value="H3T">H3T</option>';
	
	var HYUNDAI='<option value="ACCENT">ACCENT</option><option value="ELANTRA">ELANTRA</option><option value="EXCEL">EXCEL</option><option value="SCOUPE">SCOUPE</option><option value="SONATA">SONATA</option><option value="SANTA FE">SANTA FE</option><option value="TIBURON">TIBURON</option><option value="XG300">XG300</option><option value="XG350">XG350</option><option value="TUCSON">TUCSON</option><option value="GENESIS">GENESIS</option><option value="AZERA">AZERA</option><option value="VERACRUZ">VERACRUZ</option><option value="ENTOURAGE">ENTOURAGE</option><option value="ELANTRA GT">ELANTRA GT</option><option value="SONATA HYBRID">SONATA HYBRID</option><option value="ELANTRA COUPE">ELANTRA COUPE</option><option value="EQUUS">EQUUS</option><option value="TUCSON FUEL CELL">TUCSON FUEL CELL</option><option value="ELANTRA TOURING">ELANTRA TOURING</option><option value="SANTA FE SPORT">SANTA FE SPORT</option><option value="VELOSTER TURBO">VELOSTER TURBO</option><option value="VELOSTER">VELOSTER</option><option value="GENESIS COUPE">GENESIS COUPE</option><option value="SONATA PLUG-IN HYBRID">SONATA PLUG-IN HYBRID</option><option value="IONIQ ELECTRIC">IONIQ ELECTRIC</option><option value="IONIQ HYBRID">IONIQ HYBRID</option><option value="KONA">KONA</option><option value="SANTA FE XL">SANTA FE XL</option><option value="VELOSTER N">VELOSTER N</option><option value="IONIQ PLUG-IN HYBRID">IONIQ PLUG-IN HYBRID</option><option value="KONA EV">KONA EV</option><option value="NEXO">NEXO</option><option value="PALISADE">PALISADE</option><option value="VENUE">VENUE</option>';
	
	var INFINITI='<option value="M30">M30</option><option value="G20">G20</option><option value="I30">I30</option><option value="I35">I35</option><option value="J30">J30</option><option value="Q45">Q45</option><option value="QX4">QX4</option><option value="EX35">EX35</option><option value="QX56">QX56</option><option value="M35">M35</option><option value="FX45">FX45</option><option value="G35">G35</option><option value="M45">M45</option><option value="FX35">FX35</option><option value="G37">G37</option><option value="FX50">FX50</option><option value="G37 CONVERTIBLE">G37 CONVERTIBLE</option><option value="Q60 COUPE">Q60 COUPE</option><option value="QX80">QX80</option><option value="Q60 CONVERTIBLE">Q60 CONVERTIBLE</option><option value="Q60 IPL CONVERTIBLE">Q60 IPL CONVERTIBLE</option><option value="G37 SEDAN">G37 SEDAN</option><option value="G25 SEDAN">G25 SEDAN</option><option value="QX70">QX70</option><option value="IPL G COUPE">IPL G COUPE</option><option value="M56">M56</option><option value="QX60">QX60</option><option value="EX37">EX37</option><option value="G37 COUPE">G37 COUPE</option><option value="JX35">JX35</option><option value="Q60 IPL COUPE">Q60 IPL COUPE</option><option value="QX50">QX50</option><option value="M35H">M35H</option><option value="Q50">Q50</option><option value="IPL G CONVERTIBLE">IPL G CONVERTIBLE</option><option value="QX60 HYBRID">QX60 HYBRID</option><option value="FX37">FX37</option><option value="Q50 HYBRID">Q50 HYBRID</option><option value="Q70">Q70</option><option value="Q70 HYBRID">Q70 HYBRID</option><option value="M37">M37</option><option value="Q40">Q40</option><option value="Q70L">Q70L</option><option value="Q60">Q60</option><option value="QX30">QX30</option>';
	
	var INTERNATIONAL='<option value="SCOUT">SCOUT</option><option value="M30">M30</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option>';
	
	var ISUZU='<option value="AMIGO">AMIGO</option><option value="I-MARK">I-MARK</option><option value="IMPULSE">IMPULSE</option><option value="RODEO">RODEO</option><option value="TROOPER">TROOPER</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="AXIOM">AXIOM</option><option value="OASIS">OASIS</option><option value="SPACECAB">SPACECAB</option><option value="STYLUS">STYLUS</option><option value="VEHICROSS">VEHICROSS</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="HOMBRE">HOMBRE</option><option value="I-SERIES">I-SERIES</option><option value="RODEO SPORT">RODEO SPORT</option><option value="TROOPER II">TROOPER II</option><option value="PICKUP">PICKUP</option><option value="ASCENDER">ASCENDER</option>';
	
	var JAGUAR='<option value="S-TYPE">S-TYPE</option><option value="SUPER V8">SUPER V8</option><option value="VANDEN PLAS">VANDEN PLAS</option><option value="X-TYPE">X-TYPE</option><option value="S-TYPE R">S-TYPE R</option><option value="XJR">XJR</option><option value="XK-SERIES">XK-SERIES</option><option value="XJ-SERIES">XJ-SERIES</option><option value="XKR">XKR</option><option value="XF">XF</option><option value="XJL">XJL</option><option value="XJ">XJ</option><option value="F-TYPE">F-TYPE</option><option value="XK">XK</option><option value="F-PACE">F-PACE</option><option value="XE">XE</option><option value="E-PACE">E-PACE</option><option value="I-PACE">I-PACE</option><option value="XJR575">XJR575</option><option value="XF SPORTBRAKE">XF SPORTBRAKE</option>';
	
	var JEEP='<option value="CHEROKEE">CHEROKEE</option><option value="CJ">CJ</option><option value="COMMANCHE">COMMANCHE</option><option value="WAGONEER">WAGONEER</option><option value="WRANGLER">WRANGLER</option><option value="GRAND WAGONEER">GRAND WAGONEER</option><option value="J10">J10</option><option value="J20">J20</option><option value="LIBERTY">LIBERTY</option><option value="GRAND CHEROKEE">GRAND CHEROKEE</option><option value="DJ">DJ</option><option value="J-20 PICKUP">J-20 PICKUP</option><option value="GRAND CHEROKEE SRT-8">GRAND CHEROKEE SRT-8</option><option value="J-10 PICKUP">J-10 PICKUP</option><option value="COMPASS">COMPASS</option><option value="COMANCHE">COMANCHE</option><option value="CJ-5">CJ-5</option><option value="PATRIOT">PATRIOT</option><option value="COMMANDER">COMMANDER</option><option value="CJ-7">CJ-7</option><option value="SCRAMBLER">SCRAMBLER</option><option value="C10">C10</option><option value="WRANGLER UNLIMITED">WRANGLER UNLIMITED</option><option value="RENEGADE">RENEGADE</option><option value="GLADIATOR">GLADIATOR</option><option value="WRANGLER JK">WRANGLER JK</option><option value="WRANGLER JK UNLIMITED">WRANGLER JK UNLIMITED</option>';
	
	var KARMA='<option value="REVERO">REVERO</option>';
	
	var Kawasaki='<option value="Ninja">Ninja</option><option value="KLX">KLX</option><option value="Vulcan">Vulcan</option>';
	
	var KIA='<option value="SEPHIA">SEPHIA</option><option value="OPTIMA">OPTIMA</option><option value="RIO">RIO</option><option value="SEDONA">SEDONA</option><option value="SPECTRA">SPECTRA</option><option value="SPORTAGE">SPORTAGE</option><option value="SUV">SUV</option><option value="RONDO">RONDO</option><option value="AMANTI">AMANTI</option><option value="SORENTO">SORENTO</option><option value="BORREGO">BORREGO</option><option value="FORTE">FORTE</option><option value="CADENZA">CADENZA</option><option value="RIO5">RIO5</option><option value="SOUL">SOUL</option><option value="FORTE KOUP">FORTE KOUP</option><option value="FORTE 5-DOOR">FORTE 5-DOOR</option><option value="K900">K900</option><option value="OPTIMA HYBRID">OPTIMA HYBRID</option><option value="SOUL EV">SOUL EV</option><option value="FORTE5">FORTE5</option><option value="OPTIMA PLUG-IN HYBRID">OPTIMA PLUG-IN HYBRID</option><option value="NIRO">NIRO</option><option value="NIRO EV">NIRO EV</option><option value="TELLURIDE">TELLURIDE</option><option value="STINGER">STINGER</option><option value="RIO 5-DOOR">RIO 5-DOOR</option><option value="NIRO PLUG-IN HYBRID">NIRO PLUG-IN HYBRID</option><option value="SELTOS">SELTOS</option><option value="K5">K5</option>';
	var LAMBORGHINI='<option value="GALLARDO">GALLARDO</option><option value="MURCIELAGO">MURCIELAGO</option><option value="DIABLO">DIABLO</option><option value="AVENTADOR">AVENTADOR</option><option value="HURACAN">HURACAN</option><option value="URUS">URUS</option>';
	var LANCIA='<option value="BETA">BETA</option>';
	var LAND_ROVER='<option value="RANGE ROVER">RANGE ROVER</option><option value="LAND ROVER">LAND ROVER</option><option value="LR2">LR2</option><option value="DISCOVERY">DISCOVERY</option><option value="LR3">LR3</option><option value="RANGE ROVER SPORT">RANGE ROVER SPORT</option><option value="DISCOVERY SERIES II">DISCOVERY SERIES II</option><option value="DEFENDER">DEFENDER</option><option value="FREELANDER">FREELANDER</option><option value="RANGE ROVER EVOQUE COUPE">RANGE ROVER EVOQUE COUPE</option><option value="LR4">LR4</option><option value="RANGE ROVER EVOQUE">RANGE ROVER EVOQUE</option><option value="DISCOVERY SPORT">DISCOVERY SPORT</option><option value="RANGE ROVER EVOQUE CONVERTIBLE">RANGE ROVER EVOQUE CONVERTIBLE</option><option value="RANGE ROVER VELAR">RANGE ROVER VELAR</option>';
	var LEXUS='<option value="ES 300">ES 300</option><option value="GS 300">GS 300</option><option value="GS 400">GS 400</option><option value="GS 430">GS 430</option><option value="IS 300">IS 300</option><option value="LS 400">LS 400</option><option value="LS 430">LS 430</option><option value="LX 450">LX 450</option><option value="LX 470">LX 470</option><option value="RX 300">RX 300</option><option value="SC 300">SC 300</option><option value="SC 400">SC 400</option><option value="SC 430">SC 430</option><option value="ES 250">ES 250</option><option value="RX 350">RX 350</option><option value="ES 330">ES 330</option><option value="GX 470">GX 470</option><option value="RX 400H">RX 400H</option><option value="RX 330">RX 330</option><option value="GS 450H">GS 450H</option><option value="IS 250">IS 250</option><option value="LS 600H L">LS 600H L</option><option value="GS 350">GS 350</option><option value="GS 460">GS 460</option><option value="IS 350">IS 350</option><option value="IS F">IS F</option><option value="LX 570">LX 570</option><option value="LS 460">LS 460</option><option value="ES 350">ES 350</option><option value="ES 300H">ES 300H</option><option value="IS 350C">IS 350C</option><option value="HS 250H">HS 250H</option><option value="RX 450H">RX 450H</option><option value="CT 200H">CT 200H</option><option value="IS 250C">IS 250C</option><option value="LFA">LFA</option><option value="GX 460">GX 460</option><option value="RC F">RC F</option><option value="RC 350">RC 350</option><option value="NX 200T">NX 200T</option><option value="NX 300H">NX 300H</option><option value="GS F">GS F</option><option value="RC 300">RC 300</option><option value="RC 200T">RC 200T</option><option value="GS 200T">GS 200T</option><option value="IS 200T">IS 200T</option><option value="LC 500H">LC 500H</option><option value="LC 500">LC 500</option><option value="NX 300">NX 300</option><option value="UX 250H">UX 250H</option><option value="UX 200">UX 200</option><option value="RX 450HL">RX 450HL</option><option value="LS 500">LS 500</option><option value="LS 500H">LS 500H</option><option value="RX 350L">RX 350L</option>';
	var LINCOLN='<option value="CONTINENTAL">CONTINENTAL</option><option value="MARK V">MARK V</option><option value="MARK VII">MARK VII</option><option value="TOWNCAR">TOWNCAR</option><option value="VERSAILLES">VERSAILLES</option><option value="BLACKWOOD">BLACKWOOD</option><option value="LS">LS</option><option value="MARK VI">MARK VI</option><option value="MARK VIII">MARK VIII</option><option value="NAVIGATOR">NAVIGATOR</option><option value="MARK IV">MARK IV</option><option value="MARK III">MARK III</option><option value="MKS">MKS</option><option value="AVIATOR">AVIATOR</option><option value="NAVIGATOR L">NAVIGATOR L</option><option value="MKZ">MKZ</option><option value="MARK LT">MARK LT</option><option value="MKX">MKX</option><option value="TOWN CAR">TOWN CAR</option><option value="ZEPHYR">ZEPHYR</option><option value="MKC">MKC</option><option value="MKT TOWN CAR">MKT TOWN CAR</option><option value="MKT">MKT</option><option value="MKZ HYBRID">MKZ HYBRID</option><option value="NAUTILUS">NAUTILUS</option><option value="CORSAIR">CORSAIR</option>';
	var LOTUS='<option value="EXIGE">EXIGE</option><option value="ELISE">ELISE</option><option value="ESPRIT">ESPRIT</option><option value="EVORA">EVORA</option><option value="EVORA 400">EVORA 400</option><option value="EVORA GT">EVORA GT</option>';
	var MASERATI='<option value="430">430</option><option value="GRANTURISMO">GRANTURISMO</option><option value="QUATTROPORTE">QUATTROPORTE</option><option value="GRANSPORT">GRANSPORT</option><option value="COUPE">COUPE</option><option value="SPYDER">SPYDER</option><option value="GHIBLI">GHIBLI</option><option value="LEVANTE">LEVANTE</option>';
	var MAYBACH='<option value="62">62</option><option value="57">57</option>';
	var MAZDA='<option value="323">323</option><option value="626">626</option><option value="929">929</option><option value="GLC">GLC</option><option value="MIATA">MIATA</option><option value="MPV">MPV</option><option value="MX-3">MX-3</option><option value="MX-6">MX-6</option><option value="PROTEGE">PROTEGE</option><option value="RX7">RX7</option><option value="SUNDOWNER">SUNDOWNER</option><option value="MILLENIA">MILLENIA</option><option value="MX-5">MX-5</option><option value="NAVAJO">NAVAJO</option><option value="TRIBUTE">TRIBUTE</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="808">808</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="RX8">RX8</option><option value="B-SERIES TRUCK">B-SERIES TRUCK</option><option value="MAZDASPEED MAZDA6">MAZDASPEED MAZDA6</option><option value="MAZDASPEED PROTEGE">MAZDASPEED PROTEGE</option><option value="MX-5 MIATA">MX-5 MIATA</option><option value="MAZDA6">MAZDA6</option><option value="MAZDASPEED MX-5 MIATA">MAZDASPEED MX-5 MIATA</option><option value="CX-9">CX-9</option><option value="B-SERIES PICKUP">B-SERIES PICKUP</option><option value="MAZDA3">MAZDA3</option><option value="TRIBUTE HYBRID">TRIBUTE HYBRID</option><option value="MAZDASPEED MAZDA3">MAZDASPEED MAZDA3</option><option value="CX-7">CX-7</option><option value="PROTEGE5">PROTEGE5</option><option value="RX-8">RX-8</option><option value="MAZDA5">MAZDA5</option><option value="RX-7">RX-7</option><option value="TRUCK">TRUCK</option><option value="MAZDASPEED3">MAZDASPEED3</option><option value="MAZDASPEED6">MAZDASPEED6</option><option value="CX-5">CX-5</option><option value="MAZDA2">MAZDA2</option><option value="MAZDASPEED MX-5">MAZDASPEED MX-5</option><option value="CX-3">CX-3</option><option value="MX-5 MIATA RF">MX-5 MIATA RF</option><option value="MAZDA3 SEDAN">MAZDA3 SEDAN</option><option value="MAZDA3 HATCHBACK">MAZDA3 HATCHBACK</option><option value="CX-30">CX-30</option>';
	var MCLAREN='<option value="MP4-12C">MP4-12C</option><option value="MP4-12C SPIDER">MP4-12C SPIDER</option><option value="650S COUPE">650S COUPE</option><option value="P1">P1</option><option value="650S SPIDER">650S SPIDER</option><option value="675LT">675LT</option><option value="675LT SPIDER">675LT SPIDER</option><option value="570S COUPE">570S COUPE</option><option value="570GT">570GT</option><option value="720S">720S</option><option value="570S">570S</option><option value="570S SPIDER">570S SPIDER</option><option value="SENNA">SENNA</option><option value="600LT SPIDER">600LT SPIDER</option><option value="720S SPIDER">720S SPIDER</option><option value="600LT">600LT</option><option value="GT">GT</option>';
    var MERCEDES_BENZ='<option value="190">190</option><option value="220">220</option><option value="230">230</option><option value="240">240</option><option value="250">250</option><option value="280">280</option><option value="300">300</option><option value="380">380</option><option value="450">450</option><option value="C280">C280</option><option value="260">260</option><option value="350">350</option><option value="400">400</option><option value="420">420</option><option value="500">500</option><option value="560">560</option><option value="600">600</option><option value="C230">C230</option><option value="C240">C240</option><option value="C32">C32</option><option value="C320">C320</option><option value="C36">C36</option><option value="C43">C43</option><option value="CABROLET">CABROLET</option><option value="CL500">CL500</option><option value="CL55">CL55</option><option value="CL600">CL600</option><option value="CLK320">CLK320</option><option value="CLK430">CLK430</option><option value="CLK55">CLK55</option><option value="E300">E300</option><option value="E320">E320</option><option value="E420">E420</option><option value="E430">E430</option><option value="E55">E55</option><option value="G500">G500</option><option value="ML320">ML320</option><option value="ML430">ML430</option><option value="ML500">ML500</option><option value="ML55">ML55</option><option value="S320">S320</option><option value="S350">S350</option><option value="S420">S420</option><option value="S430">S430</option><option value="S500">S500</option><option value="S55">S55</option><option value="S600">S600</option><option value="SL320">SL320</option><option value="SL500">SL500</option><option value="SL600">SL600</option><option value="SLK2">SLK2</option><option value="SLK230">SLK230</option><option value="SLK32">SLK32</option><option value="SLK320">SLK320</option><option value="E500">E500</option><option value="200">200</option><option value="SL65 AMG">SL65 AMG</option><option value="S55 AMG">S55 AMG</option><option value="CL55 AMG">CL55 AMG</option><option value="420-CLASS">420-CLASS</option><option value="C43 AMG">C43 AMG</option><option value="CLK55 AMG">CLK55 AMG</option><option value="CL65 AMG">CL65 AMG</option><option value="G-CLASS">G-CLASS</option><option value="350-CLASS">350-CLASS</option><option value="CLK-CLASS">CLK-CLASS</option><option value="SLK32 AMG">SLK32 AMG</option><option value="M-CLASS">M-CLASS</option><option value="ML55 AMG">ML55 AMG</option><option value="400-CLASS">400-CLASS</option><option value="190-CLASS">190-CLASS</option><option value="240-CLASS">240-CLASS</option><option value="SLR MCLAREN">SLR MCLAREN</option><option value="G55 AMG">G55 AMG</option><option value="CLS55 AMG">CLS55 AMG</option><option value="R-CLASS">R-CLASS</option><option value="300-CLASS">300-CLASS</option><option value="SLK-CLASS">SLK-CLASS</option><option value="560-CLASS">560-CLASS</option><option value="CL-CLASS">CL-CLASS</option><option value="C-CLASS">C-CLASS</option><option value="C55 AMG">C55 AMG</option><option value="GL-CLASS">GL-CLASS</option><option value="C32 AMG">C32 AMG</option><option value="380-CLASS">380-CLASS</option><option value="600-CLASS">600-CLASS</option><option value="S65 AMG">S65 AMG</option><option value="SL55 AMG">SL55 AMG</option><option value="260-CLASS">260-CLASS</option><option value="E55 AMG">E55 AMG</option><option value="S-CLASS">S-CLASS</option><option value="CLS-CLASS">CLS-CLASS</option><option value="SL-CLASS">SL-CLASS</option><option value="500-CLASS">500-CLASS</option><option value="SLK55 AMG">SLK55 AMG</option><option value="280-CLASS">280-CLASS</option><option value="E-CLASS">E-CLASS</option><option value="C36 AMG">C36 AMG</option><option value="GLK-CLASS">GLK-CLASS</option><option value="SPRINTER CARGO">SPRINTER CARGO</option><option value="SLR-CLASS">SLR-CLASS</option><option value="SLS-CLASS">SLS-CLASS</option><option value="CLA-CLASS">CLA-CLASS</option><option value="SPRINTER">SPRINTER</option><option value="B-CLASS">B-CLASS</option><option value="GLA-CLASS">GLA-CLASS</option><option value="AMG GT">AMG GT</option><option value="GLE">GLE</option><option value="METRIS">METRIS</option><option value="CLA">CLA</option><option value="GLC">GLC</option><option value="GLK">GLK</option><option value="GLA">GLA</option><option value="SLR">SLR</option><option value="CLK">CLK</option><option value="CLS">CLS</option><option value="GLS">GLS</option><option value="SLK">SLK</option><option value="SLS">SLS</option><option value="SLS AMG">SLS AMG</option><option value="SLC">SLC</option><option value="SPRINTER WORKER">SPRINTER WORKER</option><option value="SPRINTER CREW">SPRINTER CREW</option><option value="SPRINTER CAB CHASSIS">SPRINTER CAB CHASSIS</option><option value="A-CLASS">A-CLASS</option><option value="SPRINTER PASSENGER">SPRINTER PASSENGER</option><option value="GLB">GLB</option><option value="EQC">EQC</option>';
	var MERCURY='<option value="CAPRI">CAPRI</option><option value="COLONY PARK">COLONY PARK</option><option value="COMET">COMET</option><option value="COUGAR">COUGAR</option><option value="GRAND MARQUIS">GRAND MARQUIS</option><option value="LYNX">LYNX</option><option value="MARQUIS">MARQUIS</option><option value="MONARCH">MONARCH</option><option value="MONTCLAIR">MONTCLAIR</option><option value="MONTEGO">MONTEGO</option><option value="MONTEREY">MONTEREY</option><option value="MOUNTAINEER">MOUNTAINEER</option><option value="MYSTIQUE">MYSTIQUE</option><option value="SABLE">SABLE</option><option value="TOPAZ">TOPAZ</option><option value="TRACER">TRACER</option><option value="VILLAGER">VILLAGER</option><option value="ZEPHYR">ZEPHYR</option><option value="LN7">LN7</option><option value="BOBCAT">BOBCAT</option><option value="METEOR">METEOR</option><option value="MARAUDER">MARAUDER</option><option value="PARK LANE">PARK LANE</option><option value="MARINER HYBRID">MARINER HYBRID</option><option value="MARINER">MARINER</option><option value="MILAN">MILAN</option><option value="MILAN HYBRID">MILAN HYBRID</option>';
	var MERKUR='<option value="SCORPIO">SCORPIO</option><option value="XR4TI">XR4TI</option>';
	var MG='<option value="MG">MG</option><option value="MIDGET">MIDGET</option><option value="MAGANETTE">MAGANETTE</option>';
	var MINI='<option value="COOPER CLUBMAN">COOPER CLUBMAN</option><option value="COOPER">COOPER</option><option value="COOPER COUPE">COOPER COUPE</option><option value="COOPER HARDTOP">COOPER HARDTOP</option><option value="COOPER PACEMAN">COOPER PACEMAN</option><option value="COOPER ROADSTER">COOPER ROADSTER</option><option value="COOPER COUNTRYMAN">COOPER COUNTRYMAN</option><option value="COOPER CONVERTIBLE">COOPER CONVERTIBLE</option><option value="MINI E">MINI E</option><option value="HARDTOP">HARDTOP</option><option value="CONVERTIBLE">CONVERTIBLE</option><option value="PACEMAN">PACEMAN</option><option value="COUPE">COUPE</option><option value="COUNTRYMAN">COUNTRYMAN</option><option value="ROADSTER">ROADSTER</option><option value="CLUBMAN">CLUBMAN</option><option value="COUNTRYMAN PLUG-IN HYBRID">COUNTRYMAN PLUG-IN HYBRID</option><option value="HARDTOP 2 DOOR">HARDTOP 2 DOOR</option><option value="HARDTOP 4 DOOR">HARDTOP 4 DOOR</option>';
	var MITSUBISHI='<option value="LANCER">LANCER</option><option value="CORDIA">CORDIA</option><option value="DIAMANTE">DIAMANTE</option><option value="ECLIPSE">ECLIPSE</option><option value="GALANT">GALANT</option><option value="MIRAGE">MIRAGE</option><option value="MONTERO">MONTERO</option><option value="PRECIS">PRECIS</option><option value="SIGMA">SIGMA</option><option value="SPYDER">SPYDER</option><option value="STARION">STARION</option><option value="TREDIA">TREDIA</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="MINIVAN">MINIVAN</option><option value="3000 GT">3000 GT</option><option value="EXPO">EXPO</option><option value="LANCER">LANCER</option><option value="SPX">SPX</option><option value="WAGON">WAGON</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="VANWAGON">VANWAGON</option><option value="OUTLANDER">OUTLANDER</option><option value="LANCER EVOLUTION">LANCER EVOLUTION</option><option value="ENDEAVOR">ENDEAVOR</option><option value="MIGHTY MAX PICKUP">MIGHTY MAX PICKUP</option><option value="TRUCK">TRUCK</option><option value="ECLIPSE SPYDER">ECLIPSE SPYDER</option><option value="LANCER SPORTBACK">LANCER SPORTBACK</option><option value="3000GT">3000GT</option><option value="MONTERO SPORT">MONTERO SPORT</option><option value="RAIDER">RAIDER</option><option value="I-MIEV">I-MIEV</option><option value="OUTLANDER SPORT">OUTLANDER SPORT</option><option value="MIRAGE G4">MIRAGE G4</option><option value="OUTLANDER PHEV">OUTLANDER PHEV</option><option value="ECLIPSE CROSS">ECLIPSE CROSS</option>';
	var NEW='<option value="NEW">NEW</option>';
	var NISSAN='<option value="200SX">200SX</option><option value="240SX">240SX</option><option value="280ZX">280ZX</option><option value="300ZX">300ZX</option><option value="ALTIMA">ALTIMA</option><option value="MAXIMA">MAXIMA</option><option value="MINIVAN">MINIVAN</option><option value="PATHFINDER">PATHFINDER</option><option value="PULSAR">PULSAR</option><option value="QUEST">QUEST</option><option value="SENTRA">SENTRA</option><option value="STANZA">STANZA</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="AXXESS">AXXESS</option><option value="NX">NX</option><option value="WAGON">WAGON</option><option value="XTERRA">XTERRA</option><option value="210">210</option><option value="310">310</option><option value="300SX">300SX</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="ALTIMA SEDAN">ALTIMA SEDAN</option><option value="FRONTIER">FRONTIER</option><option value="MURANO">MURANO</option><option value="ALTIMA COUPE">ALTIMA COUPE</option><option value="ARMADA">ARMADA</option><option value="ROGUE">ROGUE</option><option value="VERSA">VERSA</option><option value="TITAN">TITAN</option><option value="PICKUP">PICKUP</option><option value="TRUCK">TRUCK</option><option value="ALTIMA HYBRID">ALTIMA HYBRID</option><option value="GT-R">GT-R</option><option value="350Z">350Z</option><option value="VAN">VAN</option><option value="ROGUE SELECT">ROGUE SELECT</option><option value="JUKE">JUKE</option><option value="CUBE">CUBE</option><option value="MURANO CROSSCABRIOLET">MURANO CROSSCABRIOLET</option><option value="NV200">NV200</option><option value="NV CARGO">NV CARGO</option><option value="NV PASSENGER">NV PASSENGER</option><option value="370Z">370Z</option><option value="VERSA NOTE">VERSA NOTE</option><option value="LEAF">LEAF</option><option value="PATHFINDER HYBRID">PATHFINDER HYBRID</option><option value="TITAN XD">TITAN XD</option><option value="MURANO HYBRID">MURANO HYBRID</option><option value="ROGUE HYBRID">ROGUE HYBRID</option><option value="ROGUE SPORT">ROGUE SPORT</option><option value="KICKS">KICKS</option>';
	var NoMake='<option value="NOMODEL">NOMODEL</option><option value="TRUCK">TRUCK</option><option value="VAN">VAN</option>';
	var OLDSMOBILE='<option value="ACHIEVA">ACHIEVA</option><option value="BRAVADA">BRAVADA</option><option value="CALAIS">CALAIS</option><option value="CIERA">CIERA</option><option value="CUSTOM CRUISER">CUSTOM CRUISER</option><option value="CUTLASS">CUTLASS</option><option value="CUTLASS SUPREME">CUTLASS SUPREME</option><option value="DELTA 88">DELTA 88</option><option value="88">88</option><option value="FIRENZA">FIRENZA</option><option value="OMEGA">OMEGA</option><option value="SILHOUETTE">SILHOUETTE</option><option value="STARFIRE">STARFIRE</option><option value="TORONADO">TORONADO</option><option value="VISTA CRUISER WAGON">VISTA CRUISER WAGON</option><option value="98">98</option><option value="ALERO">ALERO</option><option value="AURORA">AURORA</option><option value="INTRIGUE">INTRIGUE</option><option value="LSS">LSS</option><option value="REGENCY">REGENCY</option><option value="JETSTAR">JETSTAR</option><option value="NINETY-EIGHT">NINETY-EIGHT</option><option value="EIGHTY-EIGHT">EIGHTY-EIGHT</option><option value="CUTLASS CIERA">CUTLASS CIERA</option><option value="CUTLASS SALON">CUTLASS SALON</option><option value="DELTA EIGHTY-EIGHT ROYALE">DELTA EIGHTY-EIGHT ROYALE</option><option value="EIGHTY-EIGHT ROYALE">EIGHTY-EIGHT ROYALE</option><option value="DELTA EIGHTY-EIGHT">DELTA EIGHTY-EIGHT</option><option value="CUTLASS CALAIS">CUTLASS CALAIS</option><option value="CUTLASS CRUISER">CUTLASS CRUISER</option>';
	var OPEL='<option value="1900">1900</option><option value="25 MANTA">25 MANTA</option><option value="CADET">CADET</option><option value="KADET">KADET</option><option value="GT">GT</option>';
	var PACKARD='<option value="PATRICIAN">PATRICIAN</option><option value="CARRIBBEAN">CARRIBBEAN</option><option value="CLIPPER">CLIPPER</option><option value="SEDAN">SEDAN</option><option value="COUPE">COUPE</option><option value="CAVALIER">CAVALIER</option><option value="STATIONWAGON">STATIONWAGON</option><option value="CONVERTIBLE">CONVERTIBLE</option>';
	var PANOZ='<option value="ESPERANTE">ESPERANTE</option>';
	var PEUGEOT='<option value="405">405</option><option value="505">505</option><option value="504">504</option><option value="604">604</option><option value="LIBERTE">LIBERTE</option>';
	var PININFARINA='<option value="AZZURRA">AZZURRA</option>';
	var PLYMOUTH='<option value="ACCLAIM">ACCLAIM</option><option value="ARROW">ARROW</option><option value="BARRACUDA">BARRACUDA</option><option value="BELVEDERE">BELVEDERE</option><option value="BREEZE">BREEZE</option><option value="CARAVELLE">CARAVELLE</option><option value="CHAMP">CHAMP</option><option value="COLT VISTA">COLT VISTA</option><option value="DUSTER">DUSTER</option><option value="FURY">FURY</option><option value="HORIZON">HORIZON</option><option value="LASER">LASER</option><option value="RELIANT">RELIANT</option><option value="SAPPORO">SAPPORO</option><option value="SATELLITE">SATELLITE</option><option value="SCAMP">SCAMP</option><option value="SUNDANCE">SUNDANCE</option><option value="TURISMO">TURISMO</option><option value="VALIANT">VALIANT</option><option value="VOLARE">VOLARE</option><option value="VOYAGER">VOYAGER</option><option value="COLT">COLT</option><option value="CONQUEST">CONQUEST</option><option value="LANCER">LANCER</option><option value="NEON">NEON</option><option value="PROWLER">PROWLER</option><option value="TC3">TC3</option><option value="SPECIAL DELUXE">SPECIAL DELUXE</option><option value="VOYAGER WAGON">VOYAGER WAGON</option><option value="GRAN FURY">GRAN FURY</option><option value="GRAND VOYAGER">GRAND VOYAGER</option><option value="RELIANT K">RELIANT K</option><option value="TRAILDUSTER">TRAILDUSTER</option><option value="ARROW PICKUP">ARROW PICKUP</option><option value="RELIANT K AMERICA">RELIANT K AMERICA</option><option value="SUBURBAN">SUBURBAN</option><option value="CAMBRIDGE">CAMBRIDGE</option>';
	var Polaris='<option value="Predator">Predator</option><option value="Sportsman">Sportsman</option>';
	var POLESTAR='<option value="1">1</option><option value="2">2</option>';
	var PONTIAC='<option value="CATALINA">CATALINA</option><option value="1000">1000</option><option value="2000">2000</option><option value="6000">6000</option><option value="ASTRE">ASTRE</option><option value="BONNEVILLE">BONNEVILLE</option><option value="FIERO">FIERO</option><option value="FIREBIRD">FIREBIRD</option><option value="GRAND AM">GRAND AM</option><option value="GRAND PRIX">GRAND PRIX</option><option value="GRANDVILLE">GRANDVILLE</option><option value="J2000">J2000</option><option value="LE MANS">LE MANS</option><option value="PARISIENNE">PARISIENNE</option><option value="PHOENIX">PHOENIX</option><option value="SAFARI WAGON">SAFARI WAGON</option><option value="SUNBIRD">SUNBIRD</option><option value="T1000">T1000</option><option value="TRANS AM">TRANS AM</option><option value="TRANS SPORT">TRANS SPORT</option><option value="VENTURA">VENTURA</option><option value="400">400</option><option value="AZTEK">AZTEK</option><option value="MONTANA">MONTANA</option><option value="SUNFIRE">SUNFIRE</option><option value="TEMPEST">TEMPEST</option><option value="GTO">GTO</option><option value="STAR CHIEF">STAR CHIEF</option><option value="TORRENT">TORRENT</option><option value="MONTANA SV6">MONTANA SV6</option><option value="G6">G6</option><option value="VIBE">VIBE</option><option value="GRAND LE MANS">GRAND LE MANS</option><option value="G5">G5</option><option value="G8">G8</option><option value="SOLSTICE">SOLSTICE</option><option value="SAFARI">SAFARI</option><option value="SUNRUNNER">SUNRUNNER</option><option value="G3">G3</option>';
	var PORSCHE='<option value="911">911</option><option value="924">924</option><option value="928">928</option><option value="944">944</option><option value="968">968</option><option value="996 CARRERA4">996 CARRERA4</option><option value="BOXSTER">BOXSTER</option><option value="914">914</option><option value="912">912</option><option value="CAYMAN S">CAYMAN S</option><option value="CARRERA GT">CARRERA GT</option><option value="CAYMAN">CAYMAN</option><option value="CAYENNE">CAYENNE</option><option value="MACAN">MACAN</option><option value="PANAMERA">PANAMERA</option><option value="918 SPYDER">918 SPYDER</option><option value="718 BOXSTER">718 BOXSTER</option><option value="718 CAYMAN">718 CAYMAN</option><option value="TAYCAN">TAYCAN</option>';
	var RAM='<option value="RAM CHASSIS 3500">RAM CHASSIS 3500</option><option value="RAM CHASSIS 4500">RAM CHASSIS 4500</option><option value="DAKOTA">DAKOTA</option><option value="PROMASTER CAB CHASSIS">PROMASTER CAB CHASSIS</option><option value="PROMASTER CARGO">PROMASTER CARGO</option><option value="PROMASTER CUTAWAY CHASSIS">PROMASTER CUTAWAY CHASSIS</option><option value="RAM PICKUP 2500">RAM PICKUP 2500</option><option value="C/V">C/V</option><option value="RAM PICKUP 3500">RAM PICKUP 3500</option><option value="PROMASTER WINDOW">PROMASTER WINDOW</option><option value="RAM PICKUP 1500">RAM PICKUP 1500</option><option value="PROMASTER CITY CARGO">PROMASTER CITY CARGO</option><option value="PROMASTER CITY WAGON">PROMASTER CITY WAGON</option><option value="RAM PICKUP 1500 CLASSIC">RAM PICKUP 1500 CLASSIC</option>';
	var RENAULT='<option value="ALLIANCE">ALLIANCE</option><option value="FUEGO">FUEGO</option><option value="GTA">GTA</option><option value="LE CAR">LE CAR</option><option value="SPORTWAGON">SPORTWAGON</option><option value="ENCORE">ENCORE</option><option value="MEDALLION">MEDALLION</option><option value="18I">18I</option><option value="10">10</option><option value="LAGUNA CONCORDE ">LAGUNA CONCORDE </option><option value="MAJOR">MAJOR</option>';
	var ROLLS_ROYCE='<option value="PHANTOM DROPHEAD COUPE">PHANTOM DROPHEAD COUPE</option><option value="SILVER SERAPH">SILVER SERAPH</option><option value="CORNICHE">CORNICHE</option><option value="PARK WARD">PARK WARD</option><option value="PHANTOM">PHANTOM</option><option value="SILVER SHADOW">SILVER SHADOW</option><option value="WRAITH">WRAITH</option><option value="PHANTOM COUPE">PHANTOM COUPE</option><option value="GHOST">GHOST</option><option value="GHOST SERIES II">GHOST SERIES II</option><option value="DAWN">DAWN</option><option value="CULLINAN">CULLINAN</option>';
	var ROVER='<option value="3500">3500</option>';
	var SAAB='<option value="900">900</option><option value="9000">9000</option><option value="99LE">99LE</option><option value="COUPE">COUPE</option><option value="44077">44077</option><option value="44079">44079</option><option value="9-7X">9-7X</option><option value="44079">44079</option><option value="44077">44077</option><option value="9-2X">9-2X</option><option value="9-4X">9-4X</option><option value="9-3 GRIFFIN">9-3 GRIFFIN</option><option value="9-3X">9-3X</option>';
	var SATURN='<option value="SC">SC</option><option value="SL">SL</option><option value="SW">SW</option><option value="L">L</option><option value="LS">LS</option><option value="LW">LW</option><option value="VUE">VUE</option><option value="ION">ION</option><option value="AURA">AURA</option><option value="S-SERIES">S-SERIES</option><option value="RELAY">RELAY</option><option value="L300">L300</option><option value="ION RED LINE">ION RED LINE</option><option value="SKY">SKY</option><option value="L-SERIES">L-SERIES</option><option value="ASTRA">ASTRA</option><option value="OUTLOOK">OUTLOOK</option>';
	var SCION='<option value="XB">XB</option><option value="XD">XD</option><option value="XA">XA</option><option value="TC">TC</option><option value="IQ">IQ</option><option value="FR-S">FR-S</option><option value="IQ EV">IQ EV</option><option value="IA">IA</option><option value="IM">IM</option>';
	var SMART='<option value="FORTWO">FORTWO</option><option value="FORTWO ELECTRIC DRIVE">FORTWO ELECTRIC DRIVE</option><option value="EQ FORTWO">EQ FORTWO</option>';
	var SRT='<option value="VIPER">VIPER</option>';
	var STERLING='<option value="825">825</option><option value="925">925</option><option value="827">827</option>';
	var STUDEBAKER='<option value="CHAMPION">CHAMPION</option>';
	var SUBARU='<option value="BRAT">BRAT</option><option value="CL">CL</option><option value="DL">DL</option><option value="GL">GL</option><option value="IMPREZA">IMPREZA</option><option value="JUSTY">JUSTY</option><option value="LEGACY">LEGACY</option><option value="LOYALE">LOYALE</option><option value="TURBO">TURBO</option><option value="WAGON">WAGON</option><option value="XT5">XT5</option><option value="XT6">XT6</option><option value="FORESTER">FORESTER</option><option value="GL-10">GL-10</option><option value="OUTBACK">OUTBACK</option><option value="RX">RX</option><option value="STD">STD</option><option value="SVX">SVX</option><option value="XT">XT</option><option value="GLF">GLF</option><option value="B9 TRIBECA">B9 TRIBECA</option><option value="TRIBECA">TRIBECA</option><option value="STANDARD">STANDARD</option><option value="BAJA">BAJA</option><option value="IMPREZA WRX">IMPREZA WRX</option><option value="IMPREZA WRX STI">IMPREZA WRX STI</option><option value="BRZ">BRZ</option><option value="XV CROSSTREK">XV CROSSTREK</option><option value="WRX">WRX</option><option value="CROSSTREK">CROSSTREK</option><option value="ASCENT">ASCENT</option><option value="STI">STI</option>';
	var SUNBEAM='<option value="ALPINE GT COUPE">ALPINE GT COUPE</option><option value="ALPINE ROADSTER">ALPINE ROADSTER</option><option value="TIGER ROADSTER">TIGER ROADSTER</option><option value="HILLMAN MINX">HILLMAN MINX</option>';
	var SUZUKI='<option value="SAMURAI">SAMURAI</option><option value="SIDEKICK">SIDEKICK</option><option value="SWIFT">SWIFT</option><option value="ESTEEM">ESTEEM</option><option value="GRAND VITARA">GRAND VITARA</option><option value="VITARA">VITARA</option><option value="X-90">X-90</option><option value="XL-7">XL-7</option><option value="FORSA V">FORSA V</option><option value="SX4">SX4</option><option value="AERIO">AERIO</option><option value="XL7">XL7</option><option value="VERONA">VERONA</option><option value="RENO">RENO</option><option value="FORENZA">FORENZA</option><option value="EQUATOR">EQUATOR</option><option value="SX4 CROSSOVER">SX4 CROSSOVER</option><option value="KIZASHI">KIZASHI</option><option value="SX4 SPORTBACK">SX4 SPORTBACK</option><option value="SX4 SPORT">SX4 SPORT</option><option value="Boulevard">Boulevard</option><option value="Marauder">Marauder</option><option value="LT-Z90K8">LT-Z90K8</option>';
	var TESLA='<option value="MODEL S">MODEL S</option><option value="TESLA ROADSTER">TESLA ROADSTER</option><option value="ROADSTER">ROADSTER</option><option value="MODEL X">MODEL X</option><option value="MODEL 3">MODEL 3</option><option value="MODEL Y">MODEL Y</option>';
	var TOYOTA='<option value="CAMRY">CAMRY</option><option value="CELICA">CELICA</option><option value="COROLLA">COROLLA</option><option value="CORONA">CORONA</option><option value="CRESSIDA">CRESSIDA</option><option value="LAND CRUISER">LAND CRUISER</option><option value="MR2">MR2</option><option value="PASEO">PASEO</option><option value="PREVIA">PREVIA</option><option value="STARLET">STARLET</option><option value="SUPRA">SUPRA</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="TERCEL">TERCEL</option><option value="VAN">VAN</option><option value="4 RUNNER">4 RUNNER</option><option value="AVALON">AVALON</option><option value="SOLARA">SOLARA</option><option value="ECHO">ECHO</option><option value="HIGHLANDER">HIGHLANDER</option><option value="PRIUS">PRIUS</option><option value="RAV4">RAV4</option><option value="SEQUOIA">SEQUOIA</option><option value="SIENNA">SIENNA</option><option value="SR5 PICKUP">SR5 PICKUP</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="FJ CRUISER">FJ CRUISER</option><option value="TACOMA">TACOMA</option><option value="CAMRY HYBRID">CAMRY HYBRID</option><option value="YARIS">YARIS</option><option value="MATRIX">MATRIX</option><option value="CAMRY SOLARA">CAMRY SOLARA</option><option value="HIGHLANDER HYBRID">HIGHLANDER HYBRID</option><option value="TUNDRA">TUNDRA</option><option value="MR2 SPYDER">MR2 SPYDER</option><option value="T100">T100</option><option value="PICKUP">PICKUP</option><option value="VENZA">VENZA</option><option value="RAV4 EV">RAV4 EV</option><option value="4RUNNER">4RUNNER</option><option value="PRIUS V">PRIUS V</option><option value="PRIUS PLUG-IN HYBRID">PRIUS PLUG-IN HYBRID</option><option value="AVALON HYBRID">AVALON HYBRID</option><option value="PRIUS C">PRIUS C</option><option value="RAV4 HYBRID">RAV4 HYBRID</option><option value="MIRAI">MIRAI</option><option value="PRIUS PRIME">PRIUS PRIME</option><option value="86">86</option><option value="COROLLA IM">COROLLA IM</option><option value="YARIS IA">YARIS IA</option><option value="C-HR">C-HR</option><option value="COROLLA HATCHBACK">COROLLA HATCHBACK</option><option value="COROLLA HYBRID">COROLLA HYBRID</option><option value="GR SUPRA">GR SUPRA</option><option value="YARIS HATCHBACK">YARIS HATCHBACK</option><option value="RAV4 PRIME">RAV4 PRIME</option>';
	var TRIUMPH='<option value="SPITFIRE">SPITFIRE</option><option value="TR7">TR7</option><option value="TR4">TR4</option><option value="TR6">TR6</option>';
	var VOLKSWAGEN='<option value="PASSAT">PASSAT</option><option value="PHAETON">PHAETON</option><option value="CORRADO">CORRADO</option><option value="PICKUP">PICKUP</option><option value="SCIROCCO">SCIROCCO</option><option value="CABRIOLET">CABRIOLET</option><option value="ROUTAN">ROUTAN</option><option value="TIGUAN">TIGUAN</option><option value="CABRIO">CABRIO</option><option value="GTI">GTI</option><option value="CC">CC</option><option value="DASHER">DASHER</option><option value="JETTA">JETTA</option><option value="GOLF R">GOLF R</option><option value="QUANTUM">QUANTUM</option><option value="TOUAREG">TOUAREG</option><option value="EUROVAN">EUROVAN</option><option value="FOX">FOX</option><option value="GOLF GTI">GOLF GTI</option><option value="R32">R32</option><option value="GLI">GLI</option><option value="GOLF">GOLF</option><option value="NEW BEETLE">NEW BEETLE</option><option value="BEETLE">BEETLE</option><option value="EOS">EOS</option><option value="RABBIT">RABBIT</option><option value="TOUAREG 2">TOUAREG 2</option><option value="VANAGON">VANAGON</option><option value="E-GOLF">E-GOLF</option><option value="GOLF SPORTWAGEN">GOLF SPORTWAGEN</option><option value="GOLF ALLTRACK">GOLF ALLTRACK</option><option value="ATLAS">ATLAS</option><option value="TIGUAN LIMITED">TIGUAN LIMITED</option>';
	var VOLVO='<option value="122">122</option><option value="142">142</option><option value="154">154</option><option value="240">240</option><option value="242">242</option><option value="244">244</option><option value="245">245</option><option value="260">260</option><option value="264">264</option><option value="265">265</option><option value="760">760</option><option value="780">780</option><option value="GLE">GLE</option><option value="SEDAN">SEDAN</option><option value="TURB0">TURB0</option><option value="740">740</option><option value="COUPE">COUPE</option><option value="DL">DL</option><option value="GL">GL</option><option value="WAGON">WAGON</option><option value="850">850</option><option value="940">940</option><option value="960">960</option><option value="C70">C70</option><option value="GLT">GLT</option><option value="S40">S40</option><option value="S60">S60</option><option value="S70">S70</option><option value="S80">S80</option><option value="S90">S90</option><option value="V40">V40</option><option value="V70">V70</option><option value="V90">V90</option><option value="164">164</option><option value="C30">C30</option><option value="S60 R">S60 R</option><option value="XC70">XC70</option><option value="V70 R">V70 R</option><option value="XC90">XC90</option><option value="V50">V50</option><option value="XC">XC</option><option value="145">145</option><option value="XC60">XC60</option><option value="V60">V60</option><option value="V60 CROSS COUNTRY">V60 CROSS COUNTRY</option><option value="S60 CROSS COUNTRY">S60 CROSS COUNTRY</option><option value="V90 CROSS COUNTRY">V90 CROSS COUNTRY</option><option value="XC40">XC40</option>';
	var VW='<option value="BEETLE">BEETLE</option><option value="VANOGAN">VANOGAN</option><option value="DASHER">DASHER</option><option value="GIA">GIA</option><option value="GOLF">GOLF</option><option value="GTI">GTI</option><option value="JETTA">JETTA</option><option value="KARMANN GHIA">KARMANN GHIA</option><option value="PASSAT">PASSAT</option><option value="QUANTUM">QUANTUM</option><option value="RABBIT">RABBIT</option><option value="SCIROCCO">SCIROCCO</option><option value="CABRIOLET">CABRIOLET</option><option value="FOX">FOX</option><option value="EUROVAN">EUROVAN</option><option value="CABRIO">CABRIO</option><option value="CORRADO">CORRADO</option><option value="PICKUP - STANDARD">PICKUP - STANDARD</option><option value="PICKUP - 4X4">PICKUP - 4X4</option><option value="PICKUP - DUALLY">PICKUP - DUALLY</option><option value="TOUAREG">TOUAREG</option><option value="PHAETON">PHAETON</option><option value="NEW BEETLE">NEW BEETLE</option><option value="GLI">GLI</option><option value="PICKUP">PICKUP</option><option value="R32">R32</option><option value="TOUAREG 2">TOUAREG 2</option><option value="TIGUAN">TIGUAN</option><option value="VANAGON">VANAGON</option><option value="EOS">EOS</option><option value="411">411</option><option value="412">412</option><option value="Type 2 Bus">Type 2 Bus</option><option value="Type 2 Camper">Type 2 Camper</option><option value="Type 3 Fastback">Type 3 Fastback</option><option value="Type 3 Notchback">Type 3 Notchback</option><option value="Type 3 Squareback">Type 3 Squareback</option><option value="GOLF R">GOLF R</option><option value="ROUTAN">ROUTAN</option><option value="CC">CC</option><option value="GOLF GTI">GOLF GTI</option><option value="E-GOLF">E-GOLF</option><option value="GOLF SPORTWAGEN">GOLF SPORTWAGEN</option><option value="GOLF ALLTRACK">GOLF ALLTRACK</option><option value="ATLAS">ATLAS</option><option value="TIGUAN LIMITED">TIGUAN LIMITED</option><option value="ARTEON">ARTEON</option><option value="BEETLE CONVERTIBLE">BEETLE CONVERTIBLE</option><option value="NEW BEETLE CONVERTIBLE">NEW BEETLE CONVERTIBLE</option><option value="ATLAS CROSS SPORT">ATLAS CROSS SPORT</option>';
	var Willys='<option value="STATION WAGON">STATION WAGON</option><option value="PICK-UP">PICK-UP</option>';
	var Yamaha='<option value="Virago">Virago</option><option value="V-Star">V-Star</option><option value="Big Bear">Big Bear</option>';
	var YUGO='<option value="GV">GV</option><option value="GVL">GVL</option><option value="CABRIO">CABRIO</option><option value="GVS">GVS</option><option value="GVX">GVX</option><option value="HATCHBACK">HATCHBACK</option>';
	
	switch(make)
	{
		case 'ACURA':
		$("#search-model").html('<option value="">Select Model</option>');			
		$("#search-model").append(ACURA);
		$("#search-model").removeAttr("disabled");
		//$("#search-year").removeAttr("disabled");
		break;

		case "ALFA ROMEO":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(ALFA_ROMEO);
		$("#search-model").removeAttr("disabled");
		break; 

		case "AM GENERAL":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(AM_GENERAL);
		$("#search-model").removeAttr("disabled");

		break; case "AMC":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(AMC);
		$("#search-model").removeAttr("disabled");
		break; 

		case "AMERICAN GENERAL":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(AMERICAN_GENERAL);
		$("#search-model").removeAttr("disabled");
		break; 

		case "ASTON MARTIN":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(ASTON_MARTIN);
		$("#search-model").removeAttr("disabled");
		break;
		
		case "AUDI":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(AUDI);
		$("#search-model").removeAttr("disabled");
		break; 
		
		case "AUSTIN HEALEY":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(AUSTIN_HEALEY);
		$("#search-model").removeAttr("disabled");
		break; 
		
		case "AVANTI":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(AVANTI);
		$("#search-model").removeAttr("disabled");
		break; 
		
		case "BENTLEY":
		$("#search-model").html('<option value="">Select Model</option>');
		$("#search-model").append(BENTLEY);$("#search-model").removeAttr("disabled");
		break; 
		
		case "BMW":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(BMW);
$("#search-model").removeAttr("disabled");
break;

case "BRICKLIN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(BRICKLIN);
$("#search-model").removeAttr("disabled");
break;

case "BUGATTI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(BUGATTI);
$("#search-model").removeAttr("disabled");
break;

case "BUICK":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(BUICK);
$("#search-model").removeAttr("disabled");
break;

case "CADILLAC":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(CADILLAC);
$("#search-model").removeAttr("disabled");
break;

case "CARROZZERIA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(CARROZZERIA);
$("#search-model").removeAttr("disabled");
break;

case "CHEVROLET":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(CHEVROLET);
$("#search-model").removeAttr("disabled");
break;

case "CHRYSLER":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(CHRYSLER);
$("#search-model").removeAttr("disabled");
break;

case "CITROEN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(CITROEN);
$("#search-model").removeAttr("disabled");
break;

case "DAEWOO":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(DAEWOO);
$("#search-model").removeAttr("disabled");
break;

case "DAIHATSU":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(DAIHATSU);
$("#search-model").removeAttr("disabled");
break;

case "DAIMLER":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(DAIMLER);
$("#search-model").removeAttr("disabled");
break;

case "DATSUN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(DATSUN);
$("#search-model").removeAttr("disabled");
break;

case "DELOREAN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(DELOREAN);
$("#search-model").removeAttr("disabled");
break;

case "DESOTO":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(DESOTO);
$("#search-model").removeAttr("disabled");
break;

case "DODGE":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(DODGE);
$("#search-model").removeAttr("disabled");
break;

case "EAGLE":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(EAGLE);
$("#search-model").removeAttr("disabled");
break;

case "FERRARI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(FERRARI);
$("#search-model").removeAttr("disabled");
break;

case "FIAT":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(FIAT);
$("#search-model").removeAttr("disabled");
break;

case "FISKER":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(FISKER);
$("#search-model").removeAttr("disabled");
break;

case "FORD":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(FORD);
$("#search-model").removeAttr("disabled");
break;

case "GENESIS":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(GENESIS);
$("#search-model").removeAttr("disabled");
break;

case "GEO":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(GEO);
$("#search-model").removeAttr("disabled");
break;

case "GMC":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(GMC);
$("#search-model").removeAttr("disabled");
break;

case "HONDA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(HONDA);
$("#search-model").removeAttr("disabled");
break;

case "HUDSON":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(HUDSON);
$("#search-model").removeAttr("disabled");
break;

case "HUMMER":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(HUMMER);
$("#search-model").removeAttr("disabled");
break;

case "HYUNDAI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(HYUNDAI);
$("#search-model").removeAttr("disabled");
break;

case "INFINITI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(INFINITI);
$("#search-model").removeAttr("disabled");
break;

case "INTERNATIONAL":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(INTERNATIONAL);
$("#search-model").removeAttr("disabled");
break;

case "ISUZU":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(ISUZU);
$("#search-model").removeAttr("disabled");
break;

case "JAGUAR":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(JAGUAR);
$("#search-model").removeAttr("disabled");
break;

case "JEEP":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(JEEP);
$("#search-model").removeAttr("disabled");
break;

case "KARMA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(KARMA);
$("#search-model").removeAttr("disabled");
break;

case "Kawasaki":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(Kawasaki);
$("#search-model").removeAttr("disabled");
break;

case "KIA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(KIA);
$("#search-model").removeAttr("disabled");
break;

case "LAMBORGHINI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(LAMBORGHINI);
$("#search-model").removeAttr("disabled");
break;

case "LANCIA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(LANCIA);
$("#search-model").removeAttr("disabled");
break;

case "LAND ROVER":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(LAND_ROVER);
$("#search-model").removeAttr("disabled");
break;

case "LEXUS":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(LEXUS);
$("#search-model").removeAttr("disabled");
break;

case "LINCOLN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(LINCOLN);
$("#search-model").removeAttr("disabled");
break;

case "LOTUS":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(LOTUS);
$("#search-model").removeAttr("disabled");
break;

case "MASERATI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MASERATI);
$("#search-model").removeAttr("disabled");
break;

case "MAYBACH":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MAYBACH);
$("#search-model").removeAttr("disabled");
break;

case "MAZDA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MAZDA);
$("#search-model").removeAttr("disabled");
break;

case "MCLAREN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MCLAREN);
$("#search-model").removeAttr("disabled");
break;

case "MERCEDES BENZ":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MERCEDES_BENZ);
$("#search-model").removeAttr("disabled");
break;

case "MERCURY":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MERCURY);
$("#search-model").removeAttr("disabled");
break;

case "MERKUR":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MERKUR);
$("#search-model").removeAttr("disabled");
break;

case "MG":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MG);
$("#search-model").removeAttr("disabled");
break;

case "MINI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MINI);
$("#search-model").removeAttr("disabled");
break;

case "MITSUBISHI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(MITSUBISHI);
$("#search-model").removeAttr("disabled");
break;

case "NEW":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(NEW);
$("#search-model").removeAttr("disabled");
break;

case "NISSAN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(NISSAN);
$("#search-model").removeAttr("disabled");
break;

case "NoMake":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(NoMake);
$("#search-model").removeAttr("disabled");
break;

case "OLDSMOBILE":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(OLDSMOBILE);
$("#search-model").removeAttr("disabled");
break;

case "OPEL":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(OPEL);
$("#search-model").removeAttr("disabled");
break;

case "PACKARD":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(PACKARD);
$("#search-model").removeAttr("disabled");
break;

case "PANOZ":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(PANOZ);
$("#search-model").removeAttr("disabled");
break;

case "PEUGEOT":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(PEUGEOT);
$("#search-model").removeAttr("disabled");
break;

case "PININFARINA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(PININFARINA);
$("#search-model").removeAttr("disabled");
break;

case "PLYMOUTH":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(PLYMOUTH);
$("#search-model").removeAttr("disabled");
break;

case "Polaris":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(Polaris);
$("#search-model").removeAttr("disabled");
break;

case "POLESTAR":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(POLESTAR);
$("#search-model").removeAttr("disabled");
break;

case "PONTIAC":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(PONTIAC);
$("#search-model").removeAttr("disabled");
break;

case "PORSCHE":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(PORSCHE);
$("#search-model").removeAttr("disabled");
break;

case "RAM":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(RAM);
$("#search-model").removeAttr("disabled");
break;

case "RENAULT":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(RENAULT);
$("#search-model").removeAttr("disabled");
break;

case "ROLLS ROYCE":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(ROLLS_ROYCE);
$("#search-model").removeAttr("disabled");
break;

case "ROVER":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(ROVER);
$("#search-model").removeAttr("disabled");
break;

case "SAAB":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SAAB);
$("#search-model").removeAttr("disabled");
break;

case "SATURN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SATURN);
$("#search-model").removeAttr("disabled");
break;

case "SCION":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SCION);
$("#search-model").removeAttr("disabled");
break;

case "SMART":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SMART);
$("#search-model").removeAttr("disabled");
break;

case "SRT":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SRT);
$("#search-model").removeAttr("disabled");
break;

case "STERLING":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(STERLING);
$("#search-model").removeAttr("disabled");
break;

case "STUDEBAKER":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(STUDEBAKER);
$("#search-model").removeAttr("disabled");
break;

case "SUBARU":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SUBARU);
$("#search-model").removeAttr("disabled");
break;

case "SUNBEAM":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SUNBEAM);
$("#search-model").removeAttr("disabled");
break;

case "SUZUKI":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(SUZUKI);
$("#search-model").removeAttr("disabled");
break;

case "TESLA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(TESLA);
$("#search-model").removeAttr("disabled");
break;

case "TOYOTA":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(TOYOTA);
$("#search-model").removeAttr("disabled");
break;

case "TRIUMPH":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(TRIUMPH);
$("#search-model").removeAttr("disabled");
break;

case "VOLKSWAGEN":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(VOLKSWAGEN);
$("#search-model").removeAttr("disabled");
break;

case "VOLVO":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(VOLVO);
$("#search-model").removeAttr("disabled");
break;

case "VW":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(VW);
$("#search-model").removeAttr("disabled");
break;

case "Willys":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(Willys);
$("#search-model").removeAttr("disabled");
break;

case "Yamaha":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(Yamaha);
$("#search-model").removeAttr("disabled");
break;

case "YUGO":
$("#search-model").html('<option value="">Select Model</option>');
$("#search-model").append(YUGO);
$("#search-model").removeAttr("disabled");
break;

		default:			
			$("#search-model").attr("disabled","disabled");
			break;			
	}
}