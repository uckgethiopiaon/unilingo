/* UniLingo Wave 5 — 500-Word 80/20 Master Vault (160 new items v001-v160 -> 503 unique items / 1,006 neural MP3s) */
(function () {
  "use strict";
  const U = window.UniLingo;
  if (!U) return;

  const VOCAB500 = [{"id":"v001","cat":"verbs","am":"እፈልጋለሁ","tts":"እፈልጋለሁ","tr":"ifelligallehu","ppt":"i-fâ-li-ga-lâu","pen":"ih-fuh-lih-gah-loo","syl":"እ · ፈ · ል · ጋ · ለሁ","pt":"Eu quero / Eu preciso","en":"I want / I need","tag":""},{"id":"v002","cat":"verbs","am":"አውቃለሁ","tts":"አውቃለሁ","tr":"awq'allehu","ppt":"au-k’a-lâu","pen":"ow-k’ah-loo","syl":"አው · ቃ · ለሁ","pt":"Eu sei / Eu conheço","en":"I know","tag":""},{"id":"v003","cat":"verbs","am":"አላውቅም","tts":"አላውቅም","tr":"alawq'im","ppt":"a-lau-k’im","pen":"ah-low-k’im","syl":"አ · ላው · ቅም","pt":"Eu não sei","en":"I don't know","tag":""},{"id":"v004","cat":"verbs","am":"እችላለሁ","tts":"እችላለሁ","tr":"ichilallehu","ppt":"i-tchi-la-lâu","pen":"ih-chih-lah-loo","syl":"እ · ች · ላ · ለሁ","pt":"Eu posso / Eu consigo","en":"I can / I am able","tag":""},{"id":"v005","cat":"verbs","am":"አልችልም","tts":"አልችልም","tr":"alchilim","ppt":"al-tchi-lim","pen":"ahl-chih-lim","syl":"አል · ች · ልም","pt":"Eu não posso / Não consigo","en":"I cannot / I can't","tag":""},{"id":"v006","cat":"verbs","am":"እሠራለሁ","tts":"እሠራለሁ","tr":"iserallehu","ppt":"i-sâ-ra-lâu","pen":"ih-suh-rah-loo","syl":"እ · ሠ · ራ · ለሁ","pt":"Eu trabalho / Eu faço","en":"I work / I do","tag":""},{"id":"v007","cat":"verbs","am":"እበላለሁ","tts":"እበላለሁ","tr":"ibelallehu","ppt":"i-bâ-la-lâu","pen":"ih-buh-lah-loo","syl":"እ · በ · ላ · ለሁ","pt":"Eu como","en":"I eat","tag":""},{"id":"v008","cat":"verbs","am":"እጠጣለሁ","tts":"እጠጣለሁ","tr":"it'et'allehu","ppt":"i-t’â-t’a-lâu","pen":"ih-t’uh-t’ah-loo","syl":"እ · ጠ · ጣ · ለሁ","pt":"Eu bebo","en":"I drink","tag":""},{"id":"v009","cat":"verbs","am":"እተኛለሁ","tts":"እተኛለሁ","tr":"itegnallehu","ppt":"i-tâ-nha-lâu","pen":"ih-tuh-nyah-loo","syl":"እ · ተ · ኛ · ለሁ","pt":"Eu durmo / Vou dormir","en":"I sleep / I go to bed","tag":""},{"id":"v010","cat":"verbs","am":"እነሳለሁ","tts":"እነሳለሁ","tr":"inesallehu","ppt":"i-nâ-sa-lâu","pen":"ih-nuh-sah-loo","syl":"እ · ነ · ሳ · ለሁ","pt":"Eu acordo / Eu me levanto","en":"I wake up / I get up","tag":""},{"id":"v011","cat":"verbs","am":"አያለሁ","tts":"አያለሁ","tr":"ayallehu","ppt":"a-ya-lâu","pen":"ah-yah-loo","syl":"አ · ያ · ለሁ","pt":"Eu vejo / Eu assisto","en":"I see / I watch","tag":""},{"id":"v012","cat":"verbs","am":"እሰማለሁ","tts":"እሰማለሁ","tr":"isemallehu","ppt":"i-sâ-ma-lâu","pen":"ih-suh-mah-loo","syl":"እ · ሰ · ማ · ለሁ","pt":"Eu ouço / Eu escuto","en":"I hear / I listen","tag":""},{"id":"v013","cat":"verbs","am":"አነባለሁ","tts":"አነባለሁ","tr":"anebballehu","ppt":"a-nâ-ba-lâu","pen":"ah-nuh-bah-loo","syl":"አ · ነ · ባ · ለሁ","pt":"Eu leio","en":"I read","tag":""},{"id":"v014","cat":"verbs","am":"እጽፋለሁ","tts":"እጽፋለሁ","tr":"its'ifallehu","ppt":"i-ts’i-fa-lâu","pen":"ih-ts’ih-fah-loo","syl":"እ · ጽ · ፋ · ለሁ","pt":"Eu escrevo","en":"I write","tag":""},{"id":"v015","cat":"verbs","am":"እጠብቃለሁ","tts":"እጠብቃለሁ","tr":"it'ebbiq'allehu","ppt":"i-t’â-bi-k’a-lâu","pen":"ih-t’uh-bih-k’ah-loo","syl":"እ · ጠ · ብ · ቃ · ለሁ","pt":"Eu espero / Eu aguardo","en":"I wait / I expect","tag":""},{"id":"v016","cat":"verbs","am":"እጀምራለሁ","tts":"እጀምራለሁ","tr":"ijemmirallehu","ppt":"i-jâ-mi-ra-lâu","pen":"ih-juh-mih-rah-loo","syl":"እ · ጀ · ም · ራ · ለሁ","pt":"Eu começo","en":"I start / I begin","tag":""},{"id":"v017","cat":"verbs","am":"እጨርሳለሁ","tts":"እጨርሳለሁ","tr":"ich'errisallehu","ppt":"i-tch’â-ri-sa-lâu","pen":"ih-ch’uh-rih-sah-loo","syl":"እ · ጨ · ር · ሳ · ለሁ","pt":"Eu termino / Eu concluo","en":"I finish / I complete","tag":""},{"id":"v018","cat":"verbs","am":"እሰጣለሁ","tts":"እሰጣለሁ","tr":"iset'allehu","ppt":"i-sâ-t’a-lâu","pen":"ih-suh-t’ah-loo","syl":"እ · ሰ · ጣ · ለሁ","pt":"Eu dou","en":"I give","tag":""},{"id":"v019","cat":"verbs","am":"እወስዳለሁ","tts":"እወስዳለሁ","tr":"iwesdallehu","ppt":"i-uâs-da-lâu","pen":"ih-wus-dah-loo","syl":"እ · ወስ · ዳ · ለሁ","pt":"Eu pego / Eu levo","en":"I take","tag":""},{"id":"v020","cat":"verbs","am":"እገዛለሁ","tts":"እገዛለሁ","tr":"igezallehu","ppt":"i-gâ-za-lâu","pen":"ih-guh-zah-loo","syl":"እ · ገ · ዛ · ለሁ","pt":"Eu compro","en":"I buy","tag":""},{"id":"v021","cat":"verbs","am":"እከፍላለሁ","tts":"እከፍላለሁ","tr":"ikeflallehu","ppt":"i-kâf-la-lâu","pen":"ih-kuf-lah-loo","syl":"እ · ከፍ · ላ · ለሁ","pt":"Eu pago","en":"I pay","tag":""},{"id":"v022","cat":"verbs","am":"እከፍታለሁ","tts":"እከፍታለሁ","tr":"ikeftallehu","ppt":"i-kâf-ta-lâu","pen":"ih-kuf-tah-loo","syl":"እ · ከፍ · ታ · ለሁ","pt":"Eu abro","en":"I open","tag":""},{"id":"v023","cat":"verbs","am":"እዘጋለሁ","tts":"እዘጋለሁ","tr":"izegallehu","ppt":"i-zâ-ga-lâu","pen":"ih-zuh-gah-loo","syl":"እ · ዘ · ጋ · ለሁ","pt":"Eu fecho","en":"I close / I shut","tag":""},{"id":"v024","cat":"verbs","am":"እጠይቃለሁ","tts":"እጠይቃለሁ","tr":"it'eyyiq'allehu","ppt":"i-t’â-yi-k’a-lâu","pen":"ih-t’uh-yih-k’ah-loo","syl":"እ · ጠ · ይ · ቃ · ለሁ","pt":"Eu pergunto / Eu visito","en":"I ask / I visit","tag":""},{"id":"v025","cat":"verbs","am":"እመልሳለሁ","tts":"እመልሳለሁ","tr":"imellisallehu","ppt":"i-mâ-li-sa-lâu","pen":"ih-muh-lih-sah-loo","syl":"እ · መ · ል · ሳ · ለሁ","pt":"Eu respondo / Eu devolvo","en":"I answer / I return (something)","tag":""},{"id":"v026","cat":"verbs","am":"እመለሳለሁ","tts":"እመለሳለሁ","tr":"immellesallehu","ppt":"i-mâ-lâ-sa-lâu","pen":"ih-muh-luh-sah-loo","syl":"እ · መ · ለ · ሳ · ለሁ","pt":"Eu volto / Eu retorno","en":"I come back / I return","tag":""},{"id":"v027","cat":"verbs","am":"እረዳለሁ","tts":"እረዳለሁ","tr":"iredallehu","ppt":"i-râ-da-lâu","pen":"ih-ruh-dah-loo","syl":"እ · ረ · ዳ · ለሁ","pt":"Eu ajudo","en":"I help","tag":""},{"id":"v028","cat":"verbs","am":"አስተምራለሁ","tts":"አስተምራለሁ","tr":"astemirallehu","ppt":"as-tâ-mi-ra-lâu","pen":"ahs-tuh-mih-rah-loo","syl":"አስ · ተ · ም · ራ · ለሁ","pt":"Eu ensino","en":"I teach","tag":""},{"id":"v029","cat":"verbs","am":"እማራለሁ","tts":"እማራለሁ","tr":"immarallehu","ppt":"i-ma-ra-lâu","pen":"ih-mah-rah-loo","syl":"እ · ማ · ራ · ለሁ","pt":"Eu aprendo","en":"I learn","tag":""},{"id":"v030","cat":"verbs","am":"እገናኛለሁ","tts":"እገናኛለሁ","tr":"iggenagnallehu","ppt":"i-gâ-na-nha-lâu","pen":"ih-guh-nah-nyah-loo","syl":"እ · ገ · ና · ኛ · ለሁ","pt":"Eu me encontro (com alguém)","en":"I meet (someone)","tag":""},{"id":"v031","cat":"verbs","am":"እደውላለሁ","tts":"እደውላለሁ","tr":"idewwilallehu","ppt":"i-dâ-ui-la-lâu","pen":"ih-duh-wih-lah-loo","syl":"እ · ደ · ው · ላ · ለሁ","pt":"Eu ligo (por telefone)","en":"I call (by phone)","tag":""},{"id":"v032","cat":"verbs","am":"እልካለሁ","tts":"እልካለሁ","tr":"ilikallehu","ppt":"i-li-ka-lâu","pen":"ih-lih-kah-loo","syl":"እ · ል · ካ · ለሁ","pt":"Eu envio / Eu mando","en":"I send","tag":""},{"id":"v033","cat":"verbs","am":"አስታውሳለሁ","tts":"አስታውሳለሁ","tr":"astawwisallehu","ppt":"as-ta-ui-sa-lâu","pen":"ahs-tah-wih-sah-loo","syl":"አስ · ታ · ው · ሳ · ለሁ","pt":"Eu lembro","en":"I remember","tag":""},{"id":"v034","cat":"verbs","am":"ረሳሁ","tts":"ረሳሁ","tr":"ressahu","ppt":"râ-sa-hu","pen":"ruh-sah-hoo","syl":"ረ · ሳ · ሁ","pt":"Eu esqueci","en":"I forgot","tag":""},{"id":"v035","cat":"verbs","am":"ገባኝ","tts":"ገባኝ","tr":"gebbagn","ppt":"gâ-banh","pen":"guh-bahny","syl":"ገ · ባኝ","pt":"Eu entendi","en":"I understood / I get it","tag":""},{"id":"v036","cat":"verbs","am":"እሞክራለሁ","tts":"እሞክራለሁ","tr":"imokkirallehu","ppt":"i-mo-ki-ra-lâu","pen":"ih-moh-kih-rah-loo","syl":"እ · ሞ · ክ · ራ · ለሁ","pt":"Eu tento","en":"I try","tag":""},{"id":"v037","cat":"verbs","am":"እመርጣለሁ","tts":"እመርጣለሁ","tr":"imert'allehu","ppt":"i-mâr-t’a-lâu","pen":"ih-mur-t’ah-loo","syl":"እ · መር · ጣ · ለሁ","pt":"Eu escolho / Eu prefiro","en":"I choose / I prefer","tag":""},{"id":"v038","cat":"verbs","am":"እጠቀማለሁ","tts":"እጠቀማለሁ","tr":"it'eq'emallehu","ppt":"i-t’â-k’â-ma-lâu","pen":"ih-t’uh-k’uh-mah-loo","syl":"እ · ጠ · ቀ · ማ · ለሁ","pt":"Eu uso / Eu utilizo","en":"I use","tag":""},{"id":"v039","cat":"verbs","am":"እቀመጣለሁ","tts":"እቀመጣለሁ","tr":"iq'emmet'allehu","ppt":"i-k’â-mâ-t’a-lâu","pen":"ih-k’uh-muh-t’ah-loo","syl":"እ · ቀ · መ · ጣ · ለሁ","pt":"Eu me sento / Eu fico","en":"I sit down / I stay","tag":""},{"id":"v040","cat":"verbs","am":"እቆማለሁ","tts":"እቆማለሁ","tr":"iq'omallehu","ppt":"i-k’o-ma-lâu","pen":"ih-k’oh-mah-loo","syl":"እ · ቆ · ማ · ለሁ","pt":"Eu fico de pé / Eu paro","en":"I stand / I stop","tag":""},{"id":"v041","cat":"street","am":"ወራጅ አለ!","tts":"ወራጅ አለ!","tr":"weraj alle!","ppt":"uâ-radj a-lâ!","pen":"weh-rahj ah-leh!","syl":"ወ · ራጅ  አ · ለ","pt":"Tem gente descendo! (na van/minibus)","en":"Someone is getting off! (minibus call)","tag":""},{"id":"v042","cat":"street","am":"እዚህ ጋር አቁም","tts":"እዚህ ጋር አቁም","tr":"izzih gar aq'um","ppt":"i-zih gar a-k'um","pen":"ih-zih gahr ah-k’oom","syl":"እ · ዚህ  ጋር  አ · ቁም","pt":"Pare aqui, por favor (homem)","en":"Stop right here (to a man/driver)","tag":"m"},{"id":"v043","cat":"street","am":"ወደ ፒያሳ ይሄዳል?","tts":"ወደ ፒያሳ ይሄዳል?","tr":"wede piyasa yihedal?","ppt":"uâ-dâ pi-ya-sa yi-hê-dal?","pen":"weh-deh pee-yah-sah yih-hay-dahl?","syl":"ወ · ደ  ፒ · ያ · ሳ  ይ · ሄ · ዳል","pt":"Vai para Piassa?","en":"Does this go to Piassa?","tag":""},{"id":"v044","cat":"street","am":"መውረጃው የት ነው?","tts":"መውረጃው የት ነው?","tr":"mewrejaw yet new?","ppt":"mâu-râ-djau yêt nâu?","pen":"meh-oo-reh-jah-oo yet now?","syl":"መው · ረ · ጃው  የት  ነው","pt":"Onde é o ponto de descida?","en":"Where is the drop-off stop?","tag":""},{"id":"v045","cat":"street","am":"ታክሲ ፈልጌ ነበር","tts":"ታክሲ ፈልጌ ነበር","tr":"taksi fellige nebber","ppt":"tak-si fâ-li-guê nâ-bâr","pen":"tahk-see feh-lih-gay neh-ber","syl":"ታክ · ሲ  ፈ · ል · ጌ  ነ · በር","pt":"Estou procurando um táxi","en":"I am looking for a taxi","tag":""},{"id":"v046","cat":"street","am":"ሒሳብ ያዝልኝ","tts":"ሒሳብ ያዝልኝ","tr":"hisab yazilign","ppt":"hi-sab ya-zi-linh","pen":"hee-sahb yah-zih-liny","syl":"ሒ · ሳብ  ያ · ዝ · ልኝ","pt":"Receba a passagem, por favor (no minibus)","en":"Take the fare, please (on a minibus)","tag":"m"},{"id":"v047","cat":"street","am":"መልስ አለኝ","tts":"መልስ አለኝ","tr":"mels allegn","ppt":"mâls a-lânh","pen":"mehls ah-leny","syl":"መልስ  አ · ለኝ","pt":"Eu tenho troco para receber","en":"I have change coming back","tag":""},{"id":"v048","cat":"street","am":"ትራፊክ በጣም ብዙ ነው","tts":"ትራፊክ በጣም ብዙ ነው","tr":"tirafik bet'am bizu new","ppt":"ti-ra-fik bâ-t’am bi-zu nâu","pen":"tih-rah-fik beh-t’ahm bih-zoo now","syl":"ት · ራ · ፊክ  በ · ጣም  ብ · ዙ  ነው","pt":"O trânsito está muito pesado","en":"Traffic is very heavy","tag":""},{"id":"v049","cat":"street","am":"ባቡር ጣቢያው ቅርብ ነው?","tts":"ባቡር ጣቢያው ቅርብ ነው?","tr":"babur t'abiyaw q'irb new?","ppt":"ba-bur t’a-bi-yau k’irb nâu?","pen":"bah-boor t’ah-bee-yah-oo k’irb now?","syl":"ባ · ቡር  ጣ · ቢ · ያው  ቅርብ  ነው","pt":"A estação de trem é perto?","en":"Is the light-rail station nearby?","tag":""},{"id":"v050","cat":"street","am":"እግረኛ መንገድ","tts":"እግረኛ መንገድ","tr":"igregna menged","ppt":"ig-râ-nha mân-gâd","pen":"ig-ren-yah mehn-gehd","syl":"እግ · ረ · ኛ  መን · ገድ","pt":"Calçada / Caminho de pedestres","en":"Sidewalk / Pedestrian walkway","tag":""},{"id":"v051","cat":"street","am":"ቀጥታ ሂድ","tts":"ቀጥታ ሂድ","tr":"q'et'ita hid","ppt":"k’â-t’i-ta hid","pen":"k’eh-t’ih-tah heed","syl":"ቀ · ጥ · ታ  ሂድ","pt":"Siga em frente (homem)","en":"Go straight ahead (to a man)","tag":"m"},{"id":"v052","cat":"street","am":"ወደ ቀኝ ታጠፍ","tts":"ወደ ቀኝ ታጠፍ","tr":"wede q'eny tat'ef","ppt":"uâ-dâ k’ânh ta-t’âf","pen":"weh-deh k’en-y tah-t’ehf","syl":"ወ · ደ  ቀኝ  ታ · ጠፍ","pt":"Vire à direita (homem)","en":"Turn right (to a man)","tag":"m"},{"id":"v053","cat":"street","am":"ወደ ግራ ታጠፍ","tts":"ወደ ግራ ታጠፍ","tr":"wede gira tat'ef","ppt":"uâ-dâ gui-ra ta-t’âf","pen":"weh-deh gih-rah tah-t’ehf","syl":"ወ · ደ  ግ · ራ  ታ · ጠፍ","pt":"Vire à esquerda (homem)","en":"Turn left (to a man)","tag":"m"},{"id":"v054","cat":"street","am":"እዚህ ቅርብ ነው","tts":"እዚህ ቅርብ ነው","tr":"izzih q'irb new","ppt":"i-zih k'irb nâu","pen":"ih-zih k’irb now","syl":"እ · ዚህ  ቅርብ  ነው","pt":"É aqui perto","en":"It is close by here","tag":""},{"id":"v055","cat":"street","am":"በጣም ሩቅ ነው?","tts":"በጣም ሩቅ ነው?","tr":"bet'am ruq' new?","ppt":"bâ-t’am ruk’ nâu?","pen":"beh-t’ahm rook’ now?","syl":"በ · ጣም  ሩቅ  ነው","pt":"É muito longe?","en":"Is it very far?","tag":""},{"id":"v056","cat":"street","am":"አደባባዩ ጋር","tts":"አደባባዩ ጋር","tr":"adebabayu gar","ppt":"a-dâ-ba-ba-yu gar","pen":"ah-deh-bah-bah-yoo gahr","syl":"አ · ደ · ባ · ባ · ዩ  ጋር","pt":"Perto da rotatória","en":"At the roundabout","tag":""},{"id":"v057","cat":"street","am":"ከፊት ለፊት","tts":"ከፊት ለፊት","tr":"kefit lefit","ppt":"kâ-fit lâ-fit","pen":"keh-feet leh-feet","syl":"ከ · ፊት  ለ · ፊት","pt":"Bem na frente","en":"Directly in front","tag":""},{"id":"v058","cat":"street","am":"ከጀርባ","tts":"ከጀርባ","tr":"kejerba","ppt":"kâ-djâr-ba","pen":"keh-jer-bah","syl":"ከ · ጀር · ባ","pt":"Atrás / Nos fundos","en":"Behind / At the back","tag":""},{"id":"v059","cat":"street","am":"ዋናው መንገድ","tts":"ዋናው መንገድ","tr":"wannaw menged","ppt":"ua-nau mân-gâd","pen":"wah-nah-oo mehn-gehd","syl":"ዋ · ናው  መን · ገድ","pt":"A avenida principal","en":"The main road","tag":""},{"id":"v060","cat":"street","am":"መንገዱን ልጠይቅህ?","tts":"መንገዱን ልጠይቅህ?","tr":"mengedun lit'eyyiq'ih?","ppt":"mân-gâ-dun li-t'â-yi-k'ih?","pen":"mehn-geh-doon lih-t’eh-yih-k’ih?","syl":"መን · ገ · ዱን  ል · ጠ · ይ · ቅህ","pt":"Posso pedir uma informação de caminho? (homem)","en":"May I ask you for directions? (to a man)","tag":"m"},{"id":"v061","cat":"street","am":"የመጨረሻ ዋጋ ስንት ነው?","tts":"የመጨረሻ ዋጋ ስንት ነው?","tr":"yemech'eresha waga sint new?","ppt":"yâ-mâ-tch’â-râ-sha ua-ga sint nâu?","pen":"yeh-meh-ch’eh-reh-shah wah-gah sint now?","syl":"የ · መ · ጨ · ረ · ሻ  ዋ · ጋ  ስንት  ነው","pt":"Qual é o preço final?","en":"What is the final price?","tag":""},{"id":"v062","cat":"street","am":"በጣም ውድ ነው","tts":"በጣም ውድ ነው","tr":"bet'am widd new","ppt":"bâ-t’am uid nâu","pen":"beh-t’ahm widd now","syl":"በ · ጣም  ውድ  ነው","pt":"Está muito caro","en":"It is very expensive","tag":""},{"id":"v063","cat":"street","am":"ርካሽ ነው","tts":"ርካሽ ነው","tr":"rikash new","ppt":"ri-kash nâu","pen":"rih-kahsh now","syl":"ር · ካሽ  ነው","pt":"É barato / acessível","en":"It is cheap / affordable","tag":""},{"id":"v064","cat":"street","am":"አንድ ኪሎ ስጠኝ","tts":"አንድ ኪሎ ስጠኝ","tr":"and kilo sit'egn","ppt":"and ki-lô si-t’ânh","pen":"ahnd kee-loh sih-t’en-y","syl":"አንድ  ኪ · ሎ  ስ · ጠኝ","pt":"Me dê um quilo (homem)","en":"Give me one kilo (to a man)","tag":"m"},{"id":"v065","cat":"street","am":"ግማሽ ኪሎ","tts":"ግማሽ ኪሎ","tr":"gimash kilo","ppt":"gui-mash ki-lô","pen":"gih-mahsh kee-loh","syl":"ግ · ማሽ  ኪ · ሎ","pt":"Meio quilo","en":"Half a kilo","tag":""},{"id":"v066","cat":"street","am":"ደረሰኝ ስጠኝ","tts":"ደረሰኝ ስጠኝ","tr":"deresegn sit'egn","ppt":"dâ-râ-sânh si-t’ânh","pen":"deh-reh-seny sih-t’en-y","syl":"ደ · ረ · ሰኝ  ስ · ጠኝ","pt":"Me dê o recibo, por favor (homem)","en":"Give me a receipt, please (to a man)","tag":"m"},{"id":"v067","cat":"street","am":"ዳቦ እና ወተት","tts":"ዳቦ እና ወተት","tr":"dabo inna wetet","ppt":"da-bô i-na uâ-tât","pen":"dah-boh ih-nah weh-teht","syl":"ዳ · ቦ  እ · ና  ወ · ተት","pt":"Pão e leite","en":"Bread and milk","tag":""},{"id":"v068","cat":"street","am":"ፍራፍሬ እና አትክልት","tts":"ፍራፍሬ እና አትክልት","tr":"firafire inna atikilt","ppt":"fi-ra-fi-rê i-na a-ti-kilt","pen":"fih-rah-fih-ray ih-nah ah-tih-kilt","syl":"ፍ · ራ · ፍ · ሬ  እ · ና  አ · ት · ክልት","pt":"Frutas e verduras","en":"Fruits and vegetables","tag":""},{"id":"v069","cat":"street","am":"ጥሬ ገንዘብ አለኝ","tts":"ጥሬ ገንዘብ አለኝ","tr":"t'ire genzeb allegn","ppt":"t’i-rê gân-zâb a-lânh","pen":"t’ih-ray gehn-zehb ah-leny","syl":"ጥ · ሬ  ገን · ዘብ  አ · ለኝ","pt":"Eu tenho dinheiro em espécie","en":"I have cash","tag":""},{"id":"v070","cat":"street","am":"ሱቁ ክፍት ነው?","tts":"ሱቁ ክፍት ነው?","tr":"suq'u kifit new?","ppt":"su-k’u ki-fit nâu?","pen":"soo-k’oo kih-fit now?","syl":"ሱ · ቁ  ክ · ፍት  ነው","pt":"A loja está aberta?","en":"Is the shop open?","tag":""},{"id":"v071","cat":"street","am":"መብራት ጠፍቷል","tts":"መብራት ጠፍቷል","tr":"mebrat t'eftwal","ppt":"mâb-rat t’âf-tual","pen":"mehb-raht t’ehf-twahl","syl":"መብ · ራት  ጠፍ · ቷል","pt":"Acabou a luz / Faltou energia","en":"The electricity is out","tag":""},{"id":"v072","cat":"street","am":"ውሃ የለም","tts":"ውሃ የለም","tr":"wiha yellem","ppt":"u-ha yâ-lâm","pen":"wih-hah yeh-lehm","syl":"ው · ሃ  የ · ለም","pt":"Não tem água","en":"There is no water","tag":""},{"id":"v073","cat":"street","am":"ቁልፉ የት ነው?","tts":"ቁልፉ የት ነው?","tr":"q'ulfu yet new?","ppt":"k’ul-fu yêt nâu?","pen":"k’ool-foo yet now?","syl":"ቁል · ፉ  የት  ነው","pt":"Onde está a chave?","en":"Where is the key?","tag":""},{"id":"v074","cat":"street","am":"በሩን ክፈት","tts":"በሩን ክፈት","tr":"berrun kifet","ppt":"bâ-run ki-fât","pen":"beh-roon kih-feht","syl":"በ · ሩን  ክ · ፈት","pt":"Abra a porta (homem)","en":"Open the door (to a man)","tag":"m"},{"id":"v075","cat":"street","am":"መስኮቱን ዝጋ","tts":"መስኮቱን ዝጋ","tr":"meskotun ziga","ppt":"mâs-kô-tun zi-ga","pen":"mehs-koh-toon zih-gah","syl":"መስ · ኮ · ቱን  ዝ · ጋ","pt":"Feche a janela (homem)","en":"Close the window (to a man)","tag":"m"},{"id":"v076","cat":"street","am":"ወጥ ቤት","tts":"ወጥ ቤት","tr":"wet' bet","ppt":"uât’ bêt","pen":"weht’ bayt","syl":"ወጥ  ቤት","pt":"Cozinha","en":"Kitchen","tag":""},{"id":"v077","cat":"street","am":"መታጠቢያ ቤት የት ነው?","tts":"መታጠቢያ ቤት የት ነው?","tr":"metat'ebiya bet yet new?","ppt":"mâ-ta-t’â-bi-ya bêt yêt nâu?","pen":"meh-tah-t’eh-bee-yah bayt yet now?","syl":"መ · ታ · ጠ · ቢ · ያ  ቤት  የት  ነው","pt":"Onde fica o banheiro?","en":"Where is the bathroom?","tag":""},{"id":"v078","cat":"street","am":"የቤት ኪራይ","tts":"የቤት ኪራይ","tr":"yebet kiray","ppt":"yâ-bêt ki-rai","pen":"yeh-bayt kih-rye","syl":"የ · ቤት  ኪ · ራይ","pt":"Aluguel de casa","en":"House rent","tag":""},{"id":"v079","cat":"street","am":"ኢንተርኔት አይሰራም","tts":"ኢንተርኔት አይሰራም","tr":"internet ayseram","ppt":"in-târ-nêt ai-sâ-ram","pen":"in-ter-net eye-seh-rahm","syl":"ኢን · ተር · ኔት  አይ · ሰ · ራም","pt":"A internet não está funcionando","en":"The internet is not working","tag":""},{"id":"v080","cat":"street","am":"ቆሻሻ መጣያ","tts":"ቆሻሻ መጣያ","tr":"q'oshasha met'aya","ppt":"k’ô-sha-sha mâ-t’a-ya","pen":"k’oh-shah-shah meh-t’ah-yah","syl":"ቆ · ሻ · ሻ  መ · ጣ · ያ","pt":"Lixeira","en":"Trash bin / Garbage can","tag":""},{"id":"v081","cat":"church","am":"መንፈስ ቅዱስ","tts":"መንፈስ ቅዱስ","tr":"Menfes Q'iddus","ppt":"mân-fâs k’i-dus","pen":"men-fes k’ee-doos","syl":"መን · ፈስ  ቅ · ዱስ","pt":"Espírito Santo","en":"Holy Spirit","tag":"Teologia"},{"id":"v082","cat":"church","am":"ጸጋ እና ምሕረት","tts":"ጸጋ እና ምሕረት","tr":"ts'egga inna mihret","ppt":"ts’â-ga i-na mih-rât","pen":"ts’eh-gah in-nah mih-ret","syl":"ጸ · ጋ  እ · ና  ምሕ · ረት","pt":"Graça e misericórdia","en":"Grace and mercy","tag":"Bíblia"},{"id":"v083","cat":"church","am":"መዳን እና አዳኝ","tts":"መዳን እና አዳኝ","tr":"medan inna adagn","ppt":"mâ-dan i-na a-danh","pen":"meh-dahn in-nah ah-dahny","syl":"መ · ዳን  እ · ና  አ · ዳኝ","pt":"Salvação e Salvador","en":"Salvation and Savior","tag":"Raiz ድ-ን"},{"id":"v084","cat":"church","am":"መስቀል","tts":"መስቀል","tr":"mesq'el","ppt":"mâs-k’âl","pen":"mes-k’el","syl":"መስ · ቀል","pt":"Cruz","en":"Cross","tag":"Bíblia"},{"id":"v085","cat":"church","am":"ትንሣኤ","tts":"ትንሣኤ","tr":"tinsa'e","ppt":"tin-sa-ê","pen":"tin-sah-ay","syl":"ትን · ሣ · ኤ","pt":"Ressurreição","en":"Resurrection","tag":"Bíblia"},{"id":"v086","cat":"church","am":"ንስሐ","tts":"ንስሐ","tr":"nisiha","ppt":"ni-si-ha","pen":"nih-sih-hah","syl":"ን · ስ · ሐ","pt":"Arrependimento","en":"Repentance","tag":"Apelo"},{"id":"v087","cat":"church","am":"ይቅርታ","tts":"ይቅርታ","tr":"yiq'irta","ppt":"yi-k’ir-ta","pen":"yih-k’ir-tah","syl":"ይ · ቅር · ታ","pt":"Perdão / Com licença / Desculpe","en":"Forgiveness / Excuse me / Sorry","tag":"Aconselhamento"},{"id":"v088","cat":"church","am":"የዘላለም ሕይወት","tts":"የዘላለም ሕይወት","tr":"ye-zelalem hiywet","ppt":"yâ-zâ-la-lâm hi-uât","pen":"yeh-zeh-lah-lem hih-wet","syl":"የ · ዘ · ላ · ለም  ሕ · ይ · ወት","pt":"Vida eterna","en":"Eternal life","tag":"Bíblia"},{"id":"v089","cat":"church","am":"ቤተ ክርስቲያን","tts":"ቤተ ክርስቲያን","tr":"bete kristiyan","ppt":"bê-tâ kris-ti-an","pen":"bay-teh kris-tee-ahn","syl":"ቤ · ተ  ክርስ · ቲ · ያን","pt":"Igreja","en":"Church","tag":"Igreja"},{"id":"v090","cat":"church","am":"አምልኮ እና መዝሙር","tts":"አምልኮ እና መዝሙር","tr":"amilko inna mezmur","ppt":"a-mil-kô i-na mâz-mur","pen":"ah-mil-koh in-nah mez-moor","syl":"አም · ል · ኮ  እ · ና  መዝ · ሙር","pt":"Adoração e louvor / hino","en":"Worship and praise song / hymn","tag":"Culto"},{"id":"v091","cat":"church","am":"ስብከት","tts":"ስብከት","tr":"sibket","ppt":"sib-kât","pen":"sib-ket","syl":"ስብ · ከት","pt":"Pregação / Sermão","en":"Sermon / Preaching","tag":"Púlpito"},{"id":"v092","cat":"church","am":"ምስክርነት","tts":"ምስክርነት","tr":"misikirnet","ppt":"mi-si-kir-nât","pen":"mih-sih-kir-net","syl":"ም · ስ · ክር · ነት","pt":"Testemunho","en":"Testimony","tag":"Culto"},{"id":"v093","cat":"church","am":"አሥራት እና መባ","tts":"አሥራት እና መባ","tr":"asrat inna meba","ppt":"as-rat i-na mâ-ba","pen":"ahs-raht in-nah meh-bah","syl":"አሥ · ራት  እ · ና  መ · ባ","pt":"Dízimo e oferta","en":"Tithe and offering","tag":"Culto"},{"id":"v094","cat":"church","am":"ጥምቀት","tts":"ጥምቀት","tr":"t'imq'et","ppt":"t’im-k’ât","pen":"t’im-k’et","syl":"ጥም · ቀት","pt":"Batismo","en":"Baptism","tag":"Igreja"},{"id":"v095","cat":"church","am":"ቅዱስ ቁርባን","tts":"ቅዱስ ቁርባን","tr":"q'iddus q'urban","ppt":"k’i-dus k’ur-ban","pen":"k’ee-doos k’oor-bahn","syl":"ቅ · ዱስ  ቁር · ባን","pt":"Santa Ceia","en":"Holy Communion","tag":"Culto"},{"id":"v096","cat":"church","am":"አገልጋይ","tts":"አገልጋይ","tr":"agelgay","ppt":"a-gâl-gai","pen":"ah-gel-gye","syl":"አ · ገል · ጋይ","pt":"Obreiro / Servo / Ministro","en":"Church worker / Servant / Minister","tag":"Ministério"},{"id":"v097","cat":"church","am":"እጃችሁን አንሱ","tts":"እጃችሁን አንሱ","tr":"ijachihun ansu","ppt":"i-dja-tchi-hun an-su","pen":"ih-jah-chee-hoon ahn-soo","syl":"እ · ጃ · ች · ሁን  አን · ሱ","pt":"Levantem as mãos","en":"Raise your hands","tag":"Púlpito"},{"id":"v098","cat":"church","am":"ፈውስ የሚያስፈልገው ማን ነው?","tts":"ፈውስ የሚያስፈልገው ማን ነው?","tr":"fews yemmiyasfelligew man new?","ppt":"fâus yâ-mi-yas-fâ-li-gâu man nâu?","pen":"fews yeh-mee-yahs-feh-lee-gow mahn now?","syl":"ፈውስ  የ · ሚ · ያስ · ፈ · ል · ገው  ማን  ነው","pt":"Quem precisa de cura?","en":"Who needs healing?","tag":"Oração"},{"id":"v099","cat":"church","am":"ክብሩ ለእግዚአብሔር ይሁን","tts":"ክብሩ ለእግዚአብሔር ይሁን","tr":"kibru le-Igziabher yihun","ppt":"kib-ru lâ-ig-zi-ab-hêr yi-hun","pen":"kib-roo leh-ig-zee-ab-hair yih-hoon","syl":"ክብ · ሩ  ለ · እግ · ዚ · አብ · ሔር  ይ · ሁን","pt":"Glória seja a Deus!","en":"Glory be to God!","tag":"Louvor"},{"id":"v100","cat":"church","am":"ዛሬ ስለ እምነት እንነጋገራለን","tts":"ዛሬ ስለ እምነት እንነጋገራለን","tr":"zare sile imnet innegaggerallen","ppt":"za-rê si-lâ im-nât in-nâ-ga-gâ-ra-lân","pen":"zah-ray sih-leh im-net in-neh-gah-geh-rah-len","syl":"ዛ · ሬ  ስ · ለ  እም · ነት  እን · ነ · ጋ · ገ · ራ · ለን","pt":"Hoje vamos falar sobre fé","en":"Today we will talk about faith","tag":"Púlpito"},{"id":"v101","cat":"church","am":"በሚቀጥለው ሳምንት እንገናኝ","tts":"በሚቀጥለው ሳምንት እንገናኝ","tr":"bemiq'et'lew samint ingenagn","ppt":"bâ-mi-k’ât’-lâu sa-mint in-gâ-nanh","pen":"beh-mee-k’et’-low sah-mint in-geh-nahny","syl":"በ · ሚ · ቀጥ · ለው  ሳ · ምንት  እን · ገ · ናኝ","pt":"Nos vemos na próxima semana","en":"See you next week","tag":"Encerramento"},{"id":"v102","cat":"church","am":"ወንጌል","tts":"ወንጌል","tr":"wengel","ppt":"uân-gêl","pen":"wen-gayl","syl":"ወን · ጌል","pt":"Evangelho","en":"Gospel","tag":"Bíblia"},{"id":"v103","cat":"church","am":"መጽሐፍ ቅዱስ","tts":"መጽሐፍ ቅዱስ","tr":"mets'ihaf q'iddus","ppt":"mâ-ts’i-haf k’i-dus","pen":"meh-ts’ih-hahf k’ee-doos","syl":"መጽ · ሐፍ  ቅ · ዱስ","pt":"Bíblia Sagrada","en":"Holy Bible","tag":"Bíblia"},{"id":"v104","cat":"church","am":"ምዕራፍ እና ቁጥር","tts":"ምዕራፍ እና ቁጥር","tr":"mi'iraf inna q'ut'ir","ppt":"mi-i-raf i-na k’u-t’ir","pen":"mih-ih-rahf in-nah k’oo-t’ir","syl":"ምዕ · ራፍ  እ · ና  ቁ · ጥር","pt":"Capítulo e versículo","en":"Chapter and verse","tag":"Bíblia"},{"id":"v105","cat":"church","am":"አሜን፣ ሃሌሉያ","tts":"አሜን፣ ሃሌሉያ","tr":"amen, haleluya","ppt":"a-mên, ha-lê-lu-ya","pen":"ah-mayn, hah-lay-loo-yah","syl":"አ · ሜን  ሃ · ሌ · ሉ · ያ","pt":"Amém, Aleluia!","en":"Amen, Hallelujah!","tag":"Oração"},{"id":"v106","cat":"church","am":"ጌታ ሆይ፣ ምሕረትህን ስጠን","tts":"ጌታ ሆይ፣ ምሕረትህን ስጠን","tr":"Geta hoy, mihretihin sit'en","ppt":"gê-ta hôi, mih-râ-ti-hin si-t’ân","pen":"gay-tah hoy, mih-reh-tih-hin sih-t’en","syl":"ጌ · ታ  ሆይ  ምሕ · ረ · ት · ህን  ስ · ጠን","pt":"Ó Senhor, dá-nos a Tua misericórdia","en":"O Lord, give us Your mercy","tag":"Oração"},{"id":"v107","cat":"church","am":"በኢየሱስ ደም","tts":"በኢየሱስ ደም","tr":"be-Iyesus dem","ppt":"bâ-i-yâ-sus dâm","pen":"beh-ee-yeh-soos dem","syl":"በ · ኢ · የ · ሱስ  ደም","pt":"Pelo sangue de Jesus","en":"By the blood of Jesus","tag":"Oração"},{"id":"v108","cat":"church","am":"ነፃነት እና ድል","tts":"ነፃነት እና ድል","tr":"nets'anet inna dil","ppt":"nâ-ts’a-nât i-na dil","pen":"neh-ts’ah-net in-nah dil","syl":"ነ · ፃ · ነት  እ · ና  ድል","pt":"Libertação / liberdade e vitória","en":"Deliverance / freedom and victory","tag":"Oração"},{"id":"v109","cat":"church","am":"ጠላት እና ጨለማ","tts":"ጠላት እና ጨለማ","tr":"t'elat inna ch'ellema","ppt":"t’â-lat i-na tch’â-lâ-ma","pen":"t’eh-laht in-nah ch’eh-leh-mah","syl":"ጠ · ላት  እ · ና  ጨ · ለ · ማ","pt":"Inimigo e trevas","en":"Enemy and darkness","tag":"Ejetivas"},{"id":"v110","cat":"church","am":"ብርሃን እና ሰላም","tts":"ብርሃን እና ሰላም","tr":"birhan inna selam","ppt":"bir-han i-na sâ-lam","pen":"bir-hahn in-nah seh-lahm","syl":"ብር · ሃን  እ · ና  ሰ · ላም","pt":"Luz e paz","en":"Light and peace","tag":"Bíblia"},{"id":"v111","cat":"church","am":"በረከት እና ኃይል","tts":"በረከት እና ኃይል","tr":"bereket inna hayl","ppt":"bâ-râ-kât i-na hail","pen":"beh-reh-ket in-nah hyle","syl":"በ · ረ · ከት  እ · ና  ኃይል","pt":"Bênção e poder","en":"Blessing and power","tag":"Oração"},{"id":"v112","cat":"church","am":"እግዚአብሔር ይፈውስሃል","tts":"እግዚአብሔር ይፈውስሃል","tr":"Igziabher yifewisihal","ppt":"ig-zi-ab-hêr yi-fâ-ui-si-hal","pen":"ig-zee-ab-hair yih-feh-wih-sih-hahl","syl":"እግ · ዚ · አብ · ሔር  ይ · ፈ · ው · ስ · ሃል","pt":"Deus vai curar você (m)","en":"God will heal you (m)","tag":"Cura"},{"id":"v113","cat":"church","am":"ተስፋ አትቁረጥ","tts":"ተስፋ አትቁረጥ","tr":"tesfa atiq'uret'","ppt":"tâs-fa a-ti-k’u-rât’","pen":"tes-fah ah-tih-k’oo-ret’","syl":"ተስ · ፋ  አት · ቁ · ረጥ","pt":"Não perca a esperança (m)","en":"Do not lose hope (m)","tag":"Aconselhamento"},{"id":"v114","cat":"church","am":"እግዚአብሔር ከአንተ ጋር ነው","tts":"እግዚአብሔር ከአንተ ጋር ነው","tr":"Igziabher ke-ante gar new","ppt":"ig-zi-ab-hêr kâ-an-tâ gar nâu","pen":"ig-zee-ab-hair keh-ahn-teh gahr now","syl":"እግ · ዚ · አብ · ሔር  ከ · አን · ተ  ጋር  ነው","pt":"Deus está com você (m)","en":"God is with you (m)","tag":"Aconselhamento"},{"id":"v115","cat":"church","am":"ልብህን ክፈት","tts":"ልብህን ክፈት","tr":"libihin kifet","ppt":"li-bi-hin ki-fât","pen":"lih-bih-hin kih-fet","syl":"ል · ብ · ህን  ክ · ፈት","pt":"Abra o seu coração (m)","en":"Open your heart (m)","tag":"Apelo"},{"id":"v116","cat":"church","am":"ሰላም ለቤትህ ይሁን","tts":"ሰላም ለቤትህ ይሁን","tr":"selam le-betih yihun","ppt":"sâ-lam lâ-bê-tih yi-hun","pen":"seh-lahm leh-bay-tih yih-hoon","syl":"ሰ · ላም  ለ · ቤ · ትህ  ይ · ሁን","pt":"Paz seja sobre a sua casa (m)","en":"Peace be upon your house (m)","tag":"Visita"},{"id":"v117","cat":"church","am":"እግዚአብሔር ያጽናናችሁ","tts":"እግዚአብሔር ያጽናናችሁ","tr":"Igziabher yats'nanachihu","ppt":"ig-zi-ab-hêr yats’-na-na-tchi-hu","pen":"ig-zee-ab-hair yahts’-nah-nah-chee-hoo","syl":"እግ · ዚ · አብ · ሔር  ያጽ · ና · ና · ች · ሁ","pt":"Que Deus os console (usado em casa de luto)","en":"May God comfort you (used at a house of mourning)","tag":"Consolo"},{"id":"v118","cat":"church","am":"ርስት","tts":"ርስት","tr":"rist","ppt":"rist","pen":"rist","syl":"ርስት","pt":"Herança (ponte bíblica e cultural etíope)","en":"Inheritance (Biblical & Ethiopian cultural bridge)","tag":"Púlpito"},{"id":"v119","cat":"church","am":"ሽምግልና","tts":"ሽምግልና","tr":"shimgilna","ppt":"shim-gil-na","pen":"shim-gil-nah","syl":"ሽም · ግል · ና","pt":"Mediação de anciãos / reconciliação","en":"Elder mediation / reconciliation","tag":"Ponte cultural"},{"id":"v120","cat":"church","am":"ወንጌላውያን እና አማኞች","tts":"ወንጌላውያን እና አማኞች","tr":"wengelawiyan inna amagnoch","ppt":"uân-gê-la-ui-an i-na a-ma-nhôtch","pen":"wen-gay-lah-wee-ahn in-nah ah-mah-nyohch","syl":"ወን · ጌ · ላ · ው · ያን  እ · ና  አ · ማ · ኞች","pt":"Evangélicos e crentes (termo respeitoso)","en":"Evangelicals and believers (respectful term)","tag":"Ponte cultural"},{"id":"v121","cat":"people","am":"ደስታ","tts":"ደስታ","tr":"desta","ppt":"dâs-ta","pen":"dus-tah","syl":"ደስ · ታ","pt":"Alegria / Felicidade","en":"Joy / Happiness","tag":"feeling"},{"id":"v122","cat":"people","am":"ፍቅር","tts":"ፍቅር","tr":"fiq'ir","ppt":"fi-k’ir","pen":"fih-k’ir","syl":"ፍ · ቅር","pt":"Amor","en":"Love","tag":"feeling"},{"id":"v123","cat":"people","am":"ትዕግሥት","tts":"ትዕግሥት","tr":"ti'igist","ppt":"ti-i-guist","pen":"tih-ih-gist","syl":"ት · ዕ · ግሥት","pt":"Paciência","en":"Patience","tag":"feeling"},{"id":"v124","cat":"people","am":"አዝኛለሁ","tts":"አዝኛለሁ","tr":"azignallehu","ppt":"a-zi-nha-lâ-hu","pen":"ah-zih-nyah-luh-hoo","syl":"አ · ዝ · ኛ · ለ · ሁ","pt":"Estou triste / Sinto muito","en":"I am sad / I am sorry","tag":"feeling"},{"id":"v125","cat":"people","am":"ናፍቀኸኛል","tts":"ናፍቀኸኛል","tr":"nafq'ehegnal","ppt":"naf-k’â-hâ-nhal","pen":"nahf-k’uh-huh-nyahl","syl":"ናፍ · ቀ · ኸ · ኛል","pt":"Senti saudades de você (para homem)","en":"I missed you (to a man)","tag":"feeling"},{"id":"v126","cat":"people","am":"አትጨነቅ","tts":"አትጨነቅ","tr":"atich'eneq'","ppt":"a-ti-tch’â-nâk’","pen":"ah-tih-ch’uh-nuk’","syl":"አት · ጨ · ነቅ","pt":"Não se preocupe (para homem)","en":"Don't worry (to a man)","tag":"feeling"},{"id":"v127","cat":"people","am":"እግዚአብሔር ይስጥልኝ","tts":"እግዚአብሔር ይስጥልኝ","tr":"Igziabher yist'ilign","ppt":"ig-zi-ab-hêr yis-t’i-linh","pen":"ig-zee-ab-hair yihs-t’ih-liny","syl":"እግ · ዚ · አብ · ሔር  ይስ · ጥ · ልኝ","pt":"Deus lhe pague / Muito obrigado (caloroso)","en":"May God reward you / Warm thank you","tag":"hospitality"},{"id":"v128","cat":"people","am":"ይቅርታ አድርግልኝ","tts":"ይቅርታ አድርግልኝ","tr":"yiq'irta adirgilign","ppt":"yi-k’ir-ta a-dir-gui-linh","pen":"yih-k’ir-tah ah-dir-gih-liny","syl":"ይ · ቅር · ታ  አድ · ር · ግ · ልኝ","pt":"Por favor, me perdoe / Desculpe (m)","en":"Please forgive me / Excuse me (m)","tag":"feeling"},{"id":"v129","cat":"people","am":"ባለቤቴ","tts":"ባለቤቴ","tr":"balebete","ppt":"ba-lâ-bê-tê","pen":"bah-luh-bay-tay","syl":"ባ · ለ · ቤ · ቴ","pt":"Meu cônjuge (esposo / esposa)","en":"My spouse (husband / wife)","tag":"family"},{"id":"v130","cat":"people","am":"አያት","tts":"አያት","tr":"ayat","ppt":"a-yat","pen":"ah-yaht","syl":"አ · ያት","pt":"Avô / Avó","en":"Grandparent (grandfather / grandmother)","tag":"family"},{"id":"v131","cat":"people","am":"አጎት እና አክስት","tts":"አጎት እና አክስት","tr":"agot inna akist","ppt":"a-gôt in-na a-kist","pen":"ah-goht in-nah ah-kist","syl":"አ · ጎት  እ · ና  አክ · ስት","pt":"Tio e tia","en":"Uncle and aunt","tag":"family"},{"id":"v132","cat":"people","am":"ጓደኛዬ","tts":"ጓደኛዬ","tr":"gwaddenyaye","ppt":"gua-dâ-nha-yê","pen":"gwah-duh-nyah-yay","syl":"ጓ · ደ · ኛ · ዬ","pt":"Meu amigo / Minha amiga","en":"My friend","tag":"family"},{"id":"v133","cat":"people","am":"ጎረቤት","tts":"ጎረቤት","tr":"gorebet","ppt":"gô-râ-bêt","pen":"goh-ruh-bayt","syl":"ጎ · ረ · ቤት","pt":"Vizinho / Vizinha","en":"Neighbor","tag":"family"},{"id":"v134","cat":"people","am":"ሽማግሌ","tts":"ሽማግሌ","tr":"shimagile","ppt":"shi-ma-gui-lê","pen":"shih-mah-gih-lay","syl":"ሽ · ማ · ግ · ሌ","pt":"Ancião / Pessoa mais velha respeitada","en":"Elder / Respected senior","tag":"family"},{"id":"v135","cat":"people","am":"ሕፃን","tts":"ሕፃን","tr":"hits'an","ppt":"hi-ts’an","pen":"hih-ts’ahn","syl":"ሕ · ፃን","pt":"Bebê / Criança pequena","en":"Baby / Infant","tag":"family"},{"id":"v136","cat":"people","am":"ሙሽራ","tts":"ሙሽራ","tr":"mushira","ppt":"mu-shi-ra","pen":"moo-shih-rah","syl":"ሙ · ሽ · ራ","pt":"Noivo / Noiva","en":"Bride / Groom","tag":"family"},{"id":"v137","cat":"people","am":"ብሉ ብሉ","tts":"ብሉ ብሉ","tr":"bilu bilu","ppt":"bi-lu bi-lu","pen":"bih-loo bih-loo","syl":"ብ · ሉ  ብ · ሉ","pt":"Comam, comam! (insistência calorosa do anfitrião)","en":"Eat, eat! (warm host insistence)","tag":"hospitality"},{"id":"v138","cat":"people","am":"እንግዳ","tts":"እንግዳ","tr":"ingida","ppt":"in-gui-da","pen":"in-gih-dah","syl":"እን · ግ · ዳ","pt":"Hóspede / Visitante","en":"Guest / Visitor","tag":"hospitality"},{"id":"v139","cat":"people","am":"ጀበና","tts":"ጀበና","tr":"jebena","ppt":"djâ-bâ-na","pen":"juh-buh-nah","syl":"ጀ · በ · ና","pt":"Jebena (bule de barro da cerimônia do café)","en":"Jebena (traditional clay coffee pot)","tag":"coffee"},{"id":"v140","cat":"people","am":"ሲኒ","tts":"ሲኒ","tr":"sini","ppt":"si-ni","pen":"see-nee","syl":"ሲ · ኒ","pt":"Sini (xícara tradicional de café etíope)","en":"Sini (traditional Ethiopian coffee cup)","tag":"coffee"},{"id":"v141","cat":"people","am":"ፈንዲሻ","tts":"ፈንዲሻ","tr":"fendisha","ppt":"fân-di-sha","pen":"fun-dee-shah","syl":"ፈን · ዲ · ሻ","pt":"Pipoca (servida na cerimônia do café)","en":"Popcorn (served at the coffee ceremony)","tag":"coffee"},{"id":"v142","cat":"people","am":"ዕጣን","tts":"ዕጣን","tr":"it'an","ppt":"i-t’an","pen":"ih-t’ahn","syl":"ዕ · ጣን","pt":"Incenso (queimado na cerimônia do café)","en":"Frankincense (burned during the coffee ceremony)","tag":"coffee"},{"id":"v143","cat":"people","am":"ቆሎ","tts":"ቆሎ","tr":"q'olo","ppt":"k’ô-lô","pen":"k’oh-loh","syl":"ቆ · ሎ","pt":"Kolo (grãos de cevada torrados para petiscar)","en":"Kolo (roasted barley snack)","tag":"coffee"},{"id":"v144","cat":"people","am":"ዳቦ እና ሻይ","tts":"ዳቦ እና ሻይ","tr":"dabo inna shay","ppt":"da-bô in-na shai","pen":"dah-boh in-nah shye","syl":"ዳ · ቦ  እ · ና  ሻይ","pt":"Pão e chá","en":"Bread and tea","tag":"hospitality"},{"id":"v145","cat":"people","am":"አሁን","tts":"አሁን","tr":"ahun","ppt":"a-hun","pen":"ah-hoon","syl":"አ · ሁን","pt":"Agora","en":"Now","tag":"time"},{"id":"v146","cat":"people","am":"በኋላ","tts":"በኋላ","tr":"behwala","ppt":"bâ-hua-la","pen":"buh-hwah-lah","syl":"በ · ኋ · ላ","pt":"Depois / Mais tarde","en":"Later / Afterwards","tag":"time"},{"id":"v147","cat":"people","am":"በፊት","tts":"በፊት","tr":"befit","ppt":"bâ-fit","pen":"buh-feet","syl":"በ · ፊት","pt":"Antes / Anteriormente","en":"Before / Earlier","tag":"time"},{"id":"v148","cat":"people","am":"ሁልጊዜ","tts":"ሁልጊዜ","tr":"hulgize","ppt":"hul-gui-zê","pen":"hool-gee-zay","syl":"ሁል · ጊ · ዜ","pt":"Sempre","en":"Always","tag":"time"},{"id":"v149","cat":"people","am":"አንዳንድ ጊዜ","tts":"አንዳንድ ጊዜ","tr":"andand gize","ppt":"an-dand gui-zê","pen":"ahn-dahnd gee-zay","syl":"አን · ዳንድ  ጊ · ዜ","pt":"Às vezes","en":"Sometimes","tag":"time"},{"id":"v150","cat":"people","am":"በቅርቡ","tts":"በቅርቡ","tr":"beq'irbu","ppt":"bâ-k’ir-bu","pen":"buh-k’ir-boo","syl":"በ · ቅር · ቡ","pt":"Em breve / Recentemente","en":"Soon / Recently","tag":"time"},{"id":"v151","cat":"people","am":"ሳምንት እና ወር","tts":"ሳምንት እና ወር","tr":"samint inna wer","ppt":"sa-mint in-na uâr","pen":"sah-mint in-nah wur","syl":"ሳ · ምንት  እ · ና  ወር","pt":"Semana e mês","en":"Week and month","tag":"time"},{"id":"v152","cat":"people","am":"ዓመት","tts":"ዓመት","tr":"amet","ppt":"a-mât","pen":"ah-mut","syl":"ዓ · መት","pt":"Ano","en":"Year","tag":"time"},{"id":"v153","cat":"people","am":"እሺ","tts":"እሺ","tr":"ishi","ppt":"i-shi","pen":"ih-shee","syl":"እ · ሺ","pt":"Certo / Tudo bem / Combinado","en":"Okay / Alright","tag":"filler"},{"id":"v154","cat":"people","am":"እውነት ነው","tts":"እውነት ነው","tr":"iwnet new","ppt":"i-unât nâu","pen":"ihw-nut now","syl":"እው · ነት  ነው","pt":"É verdade / Com certeza","en":"It is true / Really","tag":"filler"},{"id":"v155","cat":"people","am":"እናያለን","tts":"እናያለን","tr":"innayallen","ppt":"in-na-ya-lân","pen":"in-nah-yah-lun","syl":"እ · ና · ያ · ለን","pt":"Vamos ver (jeito educado de dizer 'talvez / não')","en":"We will see (polite Ethiopian 'soft no')","tag":"filler"},{"id":"v156","cat":"people","am":"ምንም አይደል","tts":"ምንም አይደል","tr":"minim aydel","ppt":"mi-nim ai-dâl","pen":"mih-nim eye-dul","syl":"ም · ንም  አይ · ደል","pt":"De nada / Não foi nada","en":"You're welcome / It's nothing","tag":"filler"},{"id":"v157","cat":"people","am":"በጣም ጥሩ","tts":"በጣም ጥሩ","tr":"bet'am t'iru","ppt":"bâ-t’am t’i-ru","pen":"buh-t’ahm t’ih-roo","syl":"በ · ጣም  ጥ · ሩ","pt":"Muito bom / Ótimo","en":"Very good / Great","tag":"filler"},{"id":"v158","cat":"people","am":"ደህና ሁን · ደህና ሁኚ","tts":"ደህና ሁን፣ ደህና ሁኚ","tr":"dehna hun · dehna hugni","ppt":"dêh-na hun · dêh-na hu-nhi","pen":"deh-nah hoon · deh-nah hoo-nyee","syl":"ደህ · ና  ሁን  ·  ደህ · ና  ሁ · ኚ","pt":"Fique bem / Tchau (m · f)","en":"Be well / Goodbye (m · f)","tag":"m/f"},{"id":"v159","cat":"people","am":"ደህና እደሩ","tts":"ደህና እደሩ","tr":"dehna ideru","ppt":"dêh-na i-dâ-ru","pen":"deh-nah ih-duh-roo","syl":"ደህ · ና  እ · ደ · ሩ","pt":"Boa noite (para vários ou formal)","en":"Good night (plural / formal)","tag":"filler"},{"id":"v160","cat":"people","am":"ታዲያስ","tts":"ታዲያስ","tr":"tadiyas","ppt":"ta-di-yas","pen":"tah-dee-yahs","syl":"ታ · ዲ · ያስ","pt":"E aí? / Como vão as coisas? (informal)","en":"So what's up? / How's it going? (casual)","tag":"filler"}];
  VOCAB500.forEach((x) => {
    if (!U.BY[x.id]) U.BY[x.id] = x;
  });

  U.VOCAB500 = VOCAB500;
  if (U.DATA) U.DATA.vocab500 = VOCAB500;

  const esc = U.esc;
  const pron = (x) => (U.lang() === "pt" ? x.ppt || x.tr || "" : x.pen || x.tr || "");
  const REG_TAGS = new Set(["m", "f", "r", "pl", "m/f"]);
  const tagCls = (tag) => String(tag || "").replace(/[^a-z0-9_-]/gi, "-").replace(/^-+|-+$/g, "") || "cat";
  const mean = (x) => (x[U.lang()] || x.en || x.pt || "") + (REG_TAGS.has(x.tag) ? " (" + U.t(x.tag) + ")" : "");

  // Build unified 503-item vault catalog (all unique items across Wave 1-5)
  function buildMasterCatalog() {
    const out = [];
    const seen = new Set();
    const push = (item, group) => {
      if (!item || !item.id || seen.has(item.id)) return;
      seen.add(item.id);
      out.push(Object.assign({ _grp: group }, item));
    };
    VOCAB500.forEach((x) => push(x, x.cat || "verbs"));
    (U.COURSE33_ITEMS || []).forEach((x) => push(x, "course33"));
    Object.values(U.BY || {}).forEach((x) => push(x, "core"));
    return out;
  }

  let curTab = "browse";
  let curCat = "all";
  let query = "";
  let limit = 36;

  function catMeta(pt) {
    return [
      { id: "all", label: pt ? "Todos" : "All" },
      { id: "verbs", label: pt ? "Verbos 80/20" : "80/20 Verbs" },
      { id: "street", label: pt ? "Rua & Adis" : "Addis Street" },
      { id: "church", label: pt ? "Igreja & Bíblia" : "Church & Bible" },
      { id: "people", label: pt ? "Pessoas & Café" : "People & Buna" },
      { id: "course33", label: pt ? "Curso 33" : "33 Lessons" },
      { id: "core", label: pt ? "Fidel, Ditados & Ícones" : "Fidel, Sayings & Icons" },
    ];
  }

  function catBadgeLabel(grp, pt) {
    const map = {
      verbs: pt ? "Verbos 80/20" : "80/20 Verbs",
      street: pt ? "Rua & Adis" : "Addis Street",
      church: pt ? "Igreja & Bíblia" : "Church & Bible",
      people: pt ? "Pessoas & Café" : "People & Buna",
      course33: pt ? "Curso 33" : "33 Lessons",
      core: pt ? "Base & Cultura" : "Core & Culture",
    };
    return map[grp] || grp;
  }

  function filterCatalog(catList) {
    const q = query.trim().toLowerCase();
    return catList.filter((x) => {
      if (curCat !== "all" && x._grp !== curCat) return false;
      if (!q) return true;
      const hay = `${x.am || ""} ${x.tr || ""} ${x.pt || ""} ${x.en || ""} ${x.ppt || ""} ${x.pen || ""}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (!document.getElementById("w5-v500-css")) {
    const st = document.createElement("style");
    st.id = "w5-v500-css";
    st.textContent = `
      .v500-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0 12px}
      .v500-search{flex:1;min-width:220px;padding:10px 14px;border-radius:14px;border:2px solid var(--line);background:var(--bg);font-size:15px;min-height:46px}
      .v500-search:focus{border-color:var(--gd);outline:none}
      .v500-count{font-size:13.5px;font-weight:700;color:var(--mut)}
    `;
    document.head.appendChild(st);
  }

  function render() {
    const pt = U.lang() === "pt";
    const total = buildMasterCatalog().length;
    const title = pt ? "Cofre 80/20 · 500+ Palavras em Amárico" : "80/20 Master Vault · 500+ Amharic Words";
    const sub = pt
      ? `Busque, filtre e domine todos os ${total} itens essenciais em amárico (${total * 2} áudios neurais): verbos 80/20, rua em Adis, igreja/Bíblia, hospitalidade e 33 lições.`
      : `Search, filter, and master all ${total} essential Amharic items (${total * 2} neural audio clips): 80/20 verbs, Addis street, church/Bible, hospitality & 33 lessons.`;
    const meta = pt ? `${total} itens · ${total * 2} áudios neurais` : `${total} items · ${total * 2} neural clips`;

    return (
      U.levelBanner("vocab500", meta, title, sub) +
      `<div class="ltabs" role="tablist">
        <button class="ltab" type="button" data-v5tab="browse" aria-pressed="${curTab === "browse"}">${pt ? `Explorar (${total})` : `Browse (${total})`}</button>
        <button class="ltab" type="button" data-v5tab="cards" aria-pressed="${curTab === "cards"}">${U.t("tabCards")}</button>
        <button class="ltab" type="button" data-v5tab="quiz" aria-pressed="${curTab === "quiz"}">${pt ? "Quiz Rápido (10)" : "Quick Quiz (10)"}</button>
      </div>
      <div id="v5body"></div>`
    );
  }

  function init(app) {
    const pt = U.lang() === "pt";
    const body = app.querySelector("#v5body");
    const master = buildMasterCatalog();

    app.querySelectorAll("[data-v5tab]").forEach((b) => {
      b.onclick = () => {
        curTab = b.dataset.v5tab;
        U.route();
      };
    });

    if (curTab === "browse") {
      const cats = catMeta(pt);
      const drawList = () => {
        const filtered = filterCatalog(master);
        const shown = filtered.slice(0, limit);
        const listEl = body.querySelector("#v5list");
        const cntEl = body.querySelector("#v5cnt");
        const moreEl = body.querySelector("#v5more");
        cntEl.textContent = pt
          ? `Mostrando ${shown.length} de ${filtered.length} itens`
          : `Showing ${shown.length} of ${filtered.length} items`;

        if (!shown.length) {
          listEl.innerHTML = `<div class="box"><p class="mut">${pt ? "Nenhum item encontrado para essa busca." : "No items matched your search."}</p></div>`;
        } else {
          listEl.innerHTML = shown
            .map(
              (x) => `<div class="it">
                <div class="badges"><span class="tag cat">${esc(catBadgeLabel(x._grp, pt))}</span>${x.tag ? `<span class="tag ${tagCls(x.tag)}">${esc(U.t(x.tag))}</span>` : ""}</div>
                <div class="am">${x.am}</div>
                ${x.tr ? `<div class="tr">${esc(x.tr)}</div>` : ""}
                ${pron(x) ? `<div class="pr">${U.t("pron")}: <b>${esc(pron(x))}</b></div>` : ""}
                ${x.syl ? `<div class="sy">${U.t("syl")}: <span>${x.syl}</span></div>` : ""}
                <div class="mn">${esc(pt ? x.pt || x.en || "" : x.en || x.pt || "")}</div>
                ${U.ctl(x)}
              </div>`
            )
            .join("");
        }
        if (filtered.length > shown.length) {
          moreEl.innerHTML = `<button class="btn o" type="button" id="v5load">${
            pt ? `Mostrar mais (+36) · restam ${filtered.length - shown.length}` : `Show more (+36) · ${filtered.length - shown.length} left`
          }</button>`;
          moreEl.querySelector("#v5load").onclick = () => {
            limit += 36;
            drawList();
          };
        } else {
          moreEl.innerHTML = "";
        }
      };

      body.innerHTML =
        U.coach(
          pt
            ? `Anbessa diz: <b>${master.length} palavras e frases com áudio neural!</b> Filtre por categoria (Verbos 80/20, Rua, Igreja, Pessoas) ou pesquise em português, inglês ou Fidel.`
            : `Anbessa says: <b>${master.length} words & phrases with neural audio!</b> Filter by category (80/20 Verbs, Street, Church, People) or search in English, Portuguese, or Fidel.`,
          "v001"
        ) +
        `<div class="v500-bar">
          <input class="v500-search" id="v5q" type="search" value="${esc(query)}" placeholder="${esc(
            pt ? "🔍 Buscar em amárico, português, inglês ou transliteração…" : "🔍 Search Amharic, English, Portuguese, or transliteration…"
          )}">
          <span class="v500-count" id="v5cnt"></span>
        </div>
        <div class="ftags" role="group">
          ${cats
            .map((c) => {
              const cnt = c.id === "all" ? master.length : master.filter((x) => x._grp === c.id).length;
              return `<button class="ftag" type="button" data-v5cat="${c.id}" aria-pressed="${curCat === c.id}">${esc(c.label)} (${cnt})</button>`;
            })
            .join("")}
        </div>
        <div class="grid wide" id="v5list"></div>
        <div style="text-align:center;margin-top:18px" id="v5more"></div>`;

      body.querySelector("#v5q").oninput = (e) => {
        query = e.target.value;
        limit = 36;
        drawList();
      };
      body.querySelectorAll("[data-v5cat]").forEach((b) => {
        b.onclick = () => {
          curCat = b.dataset.v5cat;
          limit = 36;
          body.querySelectorAll("[data-v5cat]").forEach((z) => z.setAttribute("aria-pressed", z === b));
          drawList();
        };
      });
      drawList();
    } else if (curTab === "cards") {
      const source = curCat === "all" ? VOCAB500 : filterCatalog(master);
      let deck = U.sh(source.length ? source : VOCAB500);
      let k = 0;
      let flipped = false;
      const draw = () => {
        const x = deck[k % deck.length];
        body.innerHTML = `
          <div class="ftags">
            ${catMeta(pt)
              .slice(0, 5)
              .map((c) => `<button class="ftag" type="button" data-v5fc="${c.id}" aria-pressed="${curCat === c.id}">${esc(c.label)}</button>`)
              .join("")}
          </div>
          <div class="lnav" style="margin:0 0 12px">
            <span class="mut small"><b>${(k % deck.length) + 1} / ${deck.length}</b> · ${esc(catBadgeLabel(x._grp || x.cat || "verbs", pt))}</span>
            <button class="ib" type="button" id="v5sh">${U.t("shuffle")}</button>
          </div>
          <div class="flash rich ${flipped ? "" : "front"}" id="v5card" role="button" tabindex="0">
            ${
              flipped
                ? `<div class="badges"><span class="tag cat">${esc(catBadgeLabel(x._grp || x.cat || "verbs", pt))}</span></div>
                   <div class="am" style="font-size:clamp(28px,4vw,38px)">${x.am}</div>
                   <div class="tr" style="font-weight:700;color:var(--gd);margin-top:4px">${esc(x.tr || "")}</div>
                   ${pron(x) ? `<div class="pr">${U.t("pron")}: <b>${esc(pron(x))}</b></div>` : ""}
                   <div class="mn" style="font-size:19px;font-weight:700;margin-top:8px">${esc(pt ? x.pt || x.en : x.en || x.pt)}</div>
                   ${U.ctl(x)}`
                : `<span class="tag cat">${esc(catBadgeLabel(x._grp || x.cat || "verbs", pt))}</span>
                   <div class="am">${x.am}</div>
                   ${U.ctl(x, false)}
                   <span class="flash-hint">↻ ${U.t("flip")}</span>`
            }
          </div>
          <div class="lnav" style="max-width:760px;margin:14px auto 0">
            <button class="btn o" type="button" id="v5p">← ${U.t("prev")}</button>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button class="btn o" type="button" id="v5no">${U.t("notyet")}</button>
              <button class="btn y" type="button" id="v5fl">${U.t("flipBtn")}</button>
              <button class="btn" type="button" id="v5ok">${U.t("know")}</button>
            </div>
            <button class="btn o" type="button" id="v5n">${U.t("next")} →</button>
          </div>`;
        body.querySelectorAll("[data-v5fc]").forEach((b) => {
          b.onclick = () => {
            curCat = b.dataset.v5fc;
            const nextSrc = curCat === "all" ? VOCAB500 : filterCatalog(master);
            deck = U.sh(nextSrc.length ? nextSrc : VOCAB500);
            k = 0;
            flipped = false;
            draw();
          };
        });
        const doFlip = () => {
          flipped = !flipped;
          draw();
          if (flipped) U.play(x.id, false, 1);
        };
        const fc = body.querySelector("#v5card");
        fc.onclick = (e) => {
          if (e.target.closest("[data-a],a,button,details,summary")) return;
          doFlip();
        };
        fc.onkeydown = (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            doFlip();
          }
        };
        body.querySelector("#v5fl").onclick = doFlip;
        body.querySelector("#v5sh").onclick = () => { deck = U.sh(deck); k = 0; flipped = false; draw(); };
        body.querySelector("#v5p").onclick = () => { k = (k - 1 + deck.length) % deck.length; flipped = false; draw(); };
        body.querySelector("#v5n").onclick = () => { k = (k + 1) % deck.length; flipped = false; draw(); };
        body.querySelector("#v5no").onclick = () => { U.miss(x.id); if (U.feedback) U.feedback(false, { id: x.id, silentVisual: true }); k = (k + 1) % deck.length; flipped = false; draw(); };
        body.querySelector("#v5ok").onclick = () => { U.hit(x.id); U.gain(2); if (U.feedback) U.feedback(true, { id: x.id, xp: 2, silentVisual: true }); k = (k + 1) % deck.length; flipped = false; draw(); };
      };
      draw();
    } else {
      const startQuiz = () => {
        const pool = curCat === "all" ? VOCAB500 : filterCatalog(master).length >= 10 ? filterCatalog(master) : VOCAB500;
        const makeOpts = (ans, field) => {
          const p = U.sh(pool.filter((y) => y.id !== ans.id && field(y) !== field(ans)));
          const seen = new Set([field(ans)]);
          const out = [];
          for (const y of p) {
            if (out.length >= 3) break;
            if (!seen.has(field(y))) { seen.add(field(y)); out.push(y); }
          }
          return U.sh([ans, ...out]);
        };
        const modes = ["au2mn", "am2mn", "au2am", "mn2am"];
        const qs = U.sh(pool).slice(0, 10).map((x, idx) => {
          const m = modes[idx % modes.length];
          if (m === "am2mn") return { id: x.id, p: `${U.t("meanQ")}<div class="am">${x.am}</div>`, o: makeOpts(x, mean).map((y) => ({ h: esc(mean(y)), ok: y.id === x.id })) };
          if (m === "mn2am") return { id: x.id, p: `${U.t("writeQ")}<div>“${esc(mean(x))}”</div>`, o: makeOpts(x, (y) => y.am).map((y) => ({ h: `<span class="am">${y.am}</span>`, ok: y.id === x.id })) };
          if (m === "au2am") return { id: x.id, audio: x.id, p: U.t("listenQ2"), o: makeOpts(x, (y) => y.am).map((y) => ({ h: `<span class="am">${y.am}</span>`, ok: y.id === x.id })) };
          return { id: x.id, audio: x.id, p: U.t("listenQ"), o: makeOpts(x, mean).map((y) => ({ h: esc(mean(y)), ok: y.id === x.id })) };
        });
        U.quiz(body, qs, (s, n) => {
          if (s >= 7) U.gain(15);
          body.innerHTML =
            U.coach(`<b>${U.t("score")} ${s}/${n}</b> — ${s >= 7 ? U.t("passL") : U.t("fail")}`, "v001") +
            `<div class="lnav"><button class="btn" type="button" id="v5retry">${U.t("again")}</button><a class="btn o" href="#curso">${pt ? "Ir para Curso 33 →" : "Go to 33 Lessons →"}</a></div>`;
          body.querySelector("#v5retry").onclick = startQuiz;
        });
      };
      startQuiz();
    }
  }

  window.UniLingoViews = window.UniLingoViews || {};
  window.UniLingoViews.vocab500 = { render, init };
})();
