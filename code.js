const CATS=["Vocabulary","Phrases","Sentences","Grammar"];
// each item: word | how to say it | meaning
const DATA={
Spanish:{code:"es-ES",c:[
"agua|AH-gwah|water;casa|KAH-sah|house;libro|LEE-broh|book;comida|koh-MEE-dah|food;amigo|ah-MEE-goh|friend;tiempo|TYEM-poh|time, weather",
"Buenos días|BWEH-nohs DEE-ahs|Good morning;Muchas gracias|MOO-chahs GRAH-syahs|Thank you very much;Por favor|pohr fah-BOHR|Please;Lo siento|loh SYEN-toh|I'm sorry;¿Cuánto cuesta?|KWAHN-toh KWEHS-tah|How much is it?;Hasta luego|AHS-tah LWEH-goh|See you later",
"¿Dónde está el baño?|DOHN-deh ehs-TAH ehl BAH-nyoh|Where is the bathroom?;Me llamo Ana.|meh YAH-moh AH-nah|My name is Ana.;No entiendo.|noh ehn-TYEN-doh|I don't understand.;Quiero un café.|KYEH-roh oon kah-FEH|I want a coffee.;Hoy hace calor.|oy AH-seh kah-LOHR|It's hot today.",
"yo soy|yoh soy|I am (identity);tú eres|too EH-rehs|you are (informal);yo estoy|yoh ehs-TOY|I am (state or place);el niño|ehl NEE-nyoh|the boy (masculine);la niña|lah NEE-nyah|the girl (feminine);los libros|lohs LEE-brohs|the books (plural)"]},
French:{code:"fr-FR",c:[
"eau|oh|water;maison|meh-ZOHN|house;livre|LEE-vruh|book;pain|pan (nasal)|bread;ami|ah-MEE|friend;temps|tahn (nasal)|time, weather",
"Bonjour|bohn-ZHOOR|Hello;Merci beaucoup|mehr-SEE boh-KOO|Thank you very much;S'il vous plaît|seel voo PLEH|Please;Je suis désolé|zhuh swee day-zoh-LAY|I'm sorry;C'est combien ?|seh kohm-BYAN|How much is it?;À bientôt|ah byan-TOH|See you soon",
"Où sont les toilettes ?|oo sohn lay twah-LET|Where is the toilet?;Je m'appelle Ana.|zhuh mah-PEL ah-NAH|My name is Ana.;Je ne comprends pas.|zhuh nuh kohm-PRAHN pah|I don't understand.;Je voudrais un café.|zhuh voo-DREH uhn kah-FAY|I would like a coffee.;Il fait chaud.|eel feh SHOH|It's hot.",
"je suis|zhuh SWEE|I am;tu es|too EH|you are (informal);j'ai|zhay|I have;le garçon|luh gar-SOHN|the boy (masculine);la fille|lah FEE-yuh|the girl (feminine);les livres|lay LEE-vruh|the books (plural)"]},
Japanese:{code:"ja-JP",c:[
"水|mizu|water;家|ie|house;本|hon|book;ご飯|gohan|rice, meal;友達|tomodachi|friend;時間|jikan|time",
"こんにちは|konnichiwa|Hello;ありがとうございます|arigatō gozaimasu|Thank you very much;お願いします|onegai shimasu|Please;すみません|sumimasen|Excuse me, sorry;いくらですか|ikura desu ka|How much is it?;またね|mata ne|See you later",
"トイレはどこですか。|toire wa doko desu ka|Where is the toilet?;私はアナです。|watashi wa Ana desu|I am Ana.;分かりません。|wakarimasen|I don't understand.;コーヒーをください。|kōhī o kudasai|Coffee, please.;今日は暑いです。|kyō wa atsui desu|It's hot today.",
"は|wa|topic marker particle;を|o|object marker particle;か|ka|question ending particle;の|no|possessive particle;です|desu|polite “is / am / are”;ではありません|dewa arimasen|polite “is not”"]}};