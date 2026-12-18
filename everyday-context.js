(function(w){
"use strict";
const scenes={
 1:{name:["Keep the greeting going","Dê continuidade ao cumprimento"],note:["With someone you know, a greeting can go back and forth before either of you gets to the reason for the visit. It depends on the person and the setting.","Com alguém que você conhece, o cumprimento pode ir e voltar antes de vocês entrarem no assunto. Depende da pessoa e da situação."],lines:[
 ["ሰላም፣ እንዴት ነህ?","Hey, how are you?","Oi, como você está?"],
 ["ደህና ነኝ፣ አንተስ?","I’m doing well. How about you?","Estou bem. E você?"],
 ["ደህና ነኝ። ቤተሰብህ ደህና ነው?","I’m good. How’s your family?","Estou bem. Como está sua família?"]],prompt:["A friend asks how you’re doing. You’d like to keep the greeting going. What do you do?","Um amigo pergunta como você está. Você quer continuar o cumprimento. O que faz?"],choices:[["Answer and ask how they’re doing.","Responda e pergunte como ele está."],["Answer briefly and go straight to your request.","Responda brevemente e vá direto ao seu pedido."]],why:["Returning the question makes room for a real exchange. The sample uses familiar forms addressed to a man.","Devolver a pergunta abre espaço para a conversa. O exemplo usa formas familiares dirigidas a um homem."]},
 9:{name:["When you didn’t catch it","Quando você não entendeu"],note:["In a pastoral conversation, checking what you heard matters more than sounding fluent. Say you didn’t catch it and give the speaker room to repeat it.","Numa conversa pastoral, confirmar o que você ouviu importa mais do que parecer fluente. Diga que não entendeu e dê tempo à pessoa para repetir."],lines:[["ይቅርታ፣ አልገባኝም።","Sorry, I didn’t catch that.","Desculpe, não entendi bem."]],prompt:["A visitor says something important, but you missed the last part. What do you do?","Uma pessoa diz algo importante, mas você não entendeu a última parte. O que faz?"],choices:[["Say you didn’t catch it, then listen again.","Diga que não entendeu e escute de novo."],["Guess what they meant and start offering advice.","Tente adivinhar o que ela quis dizer e comece a aconselhar."]],why:["A short, honest pause respects the person and prevents you from advising on something they didn’t say.","Uma pausa honesta respeita a pessoa e evita dar um conselho com base no que ela não disse."]},
 21:{name:["End the conversation warmly","Encerre a conversa com carinho"],note:["A good wish can be a warmer ending than a sudden goodbye. Match it to the moment and the relationship; don’t force slang or a fixed closing on everyone.","Um bom desejo pode encerrar a conversa com mais carinho do que uma despedida brusca. Adapte à ocasião e à relação; não force gírias nem uma despedida pronta."],lines:[["አመሰግናለሁ። መልካም ቀን!","Thanks. Have a good day!","Obrigado. Tenha um bom dia!"]],prompt:["You’ve just helped a visitor find the bus stop. What’s a natural way to finish?","Você acabou de ajudar uma pessoa a encontrar o ponto de ônibus. Como encerra a conversa naturalmente?"],choices:[["Wish them a good day and give them space to leave.","Deseje um bom dia e deixe a pessoa seguir."],["Repeat your directions even though they understood.","Repita as instruções mesmo depois de a pessoa entender."]],why:["The goal is a warm ending, not more words. A friendly tone matters as much as the phrase.","A ideia é despedir-se com carinho, não falar mais. O tom amigável importa tanto quanto a frase."]},
 17:{name:["Order coffee and listen to the reply","Peça um café e ouça a resposta"],note:["The point is to order, then respond to a real follow-up. Don’t translate every word or treat a familiar expression as a script for every café.","A ideia é fazer o pedido e responder a uma pergunta real. Não traduza palavra por palavra nem trate uma expressão familiar como regra para todo café."],lines:[
 ["አንድ ቡና እፈልጋለሁ።","I’d like a coffee.","Queria um café."],
 ["በስኳር?","With sugar?","Com açúcar?"],
 ["ያለ ስኳር። አመሰግናለሁ።","No sugar, thanks.","Sem açúcar, obrigado."]],prompt:["You want your coffee unsweetened. Which reply fits?","Você quer seu café sem açúcar. Qual resposta combina?"],choices:[["ያለ ስኳር","ያለ ስኳር"],["በስኳር","በስኳር"]],why:["The server only needs the choice. A short answer is enough.","O atendente só precisa saber sua preferência. Uma resposta curta basta."]},
 31:{name:["Translate the intention","Traduza a intenção"],note:["The same words can do different jobs in different situations. In a greeting, “አንተስ?” returns the question. Translate that job, not each piece of the word.","As mesmas palavras podem ter funções diferentes conforme a situação. Num cumprimento, “አንተስ?” devolve a pergunta. Traduza essa função, não cada parte da palavra."],lines:[["ደህና ነኝ፣ አንተስ?","I’m good. How about you?","Estou bem. E você?"]],prompt:["Which meaning fits this exchange?","Qual sentido combina com essa conversa?"],choices:[["I’m good. How about you?","Estou bem. E você?"],["I’m good. It’s your turn to leave.","Estou bem. É sua vez de sair."]],why:["Give learners a line they would actually say in English or Portuguese, then use the Amharic to notice how it works.","Dê ao aluno uma frase que ele realmente diria em português ou inglês. Depois, use o amárico para mostrar como ela funciona."]},
 32:{name:["Welcome before you explain","Acolha antes de explicar"],note:["When someone arrives at church, give them room to answer and choose what they need. You can offer a seat or directions without assuming why they came or what they believe.","Quando alguém chega à igreja, dê espaço para responder e escolher o que precisa. Você pode oferecer um lugar para sentar ou orientar a pessoa, sem presumir por que ela veio ou no que acredita."],lines:[["ሰላም!","Hello!","Olá!"],["ለመጀመሪያ ጊዜ ነው የመጣሁት።","It’s my first time here.","É a primeira vez que venho aqui."]],prompt:["A visitor says it’s their first time. What’s a good next step?","Uma visitante diz que é a primeira vez dela. Qual é um bom próximo passo?"],choices:[["Pause, listen, and offer practical help.","Faça uma pausa, escute e ofereça ajuda prática."],["Launch straight into the full service explanation.","Comece logo a explicar todo o culto."]],why:["A welcome is a conversation, not a speech. The opener leaves room to follow the visitor’s lead.","Acolher é conversar, não discursar. O cumprimento deixa espaço para seguir o ritmo de quem chega."]}
};
const memo=new WeakMap();
function mount(app,id,lang,section){
 const s=scenes[id],pt=lang==="pt",l=a=>a[pt?1:0];
 if(!s||(id===1&&section!==0&&section!==4&&section!==5)||!app?.firstElementChild||app.querySelector(".uni-level-gate")||app.querySelector("[data-everyday-context]"))return;
 const doc=app.ownerDocument;
 const wrap=doc.createElement("details");wrap.className="box";wrap.dataset.everydayContext=String(id);
 const el=(tag,text,parent=wrap)=>{const a=doc.createElement(tag);a.textContent=text;parent.append(a);return a;};
 el("summary",l(s.name));el("p",l(s.note));
 for(const line of s.lines){
   const p=el("p",""),a=el("strong",line[0],p);a.lang="am";a.className="am";
   el("br","",p);el("span",line[pt?2:1],p);
 }
 if(id===1||id===17){
   const grammar=el("details","");el("summary",l(["Where does the verb go?","Em que lugar fica o verbo?"]),grammar);
   el("p",l(["A common Amharic order is subject → object → verb. English and Portuguese often put the verb before the object. That’s a useful pattern, not a rule for reversing every sentence.","Uma ordem comum no amárico é sujeito → objeto → verbo. O português e o inglês costumam pôr o verbo antes do objeto. É um padrão útil, não uma regra para inverter toda frase."]),grammar);
   const example=el("p","እኔ → ቡና → እጠጣለሁ።",grammar);example.lang="am";
   el("p",l(["Natural English: “I drink coffee.”","Em português natural: “Eu bebo café.”"]),grammar);
 }
 el("p",l(s.prompt));
 const feedback=doc.createElement("p");feedback.role="status";
 for(const idx of (id%2?[1,0]:[0,1])){const b=el("button",l(s.choices[idx]));b.className="btn o";b.type="button";b.style.margin=".2rem";b.onclick=()=>{feedback.textContent=(idx===0?l(["That fits. ","Faz sentido. "]):l(["Try the other option. ","Tente a outra opção. "]))+(idx===0?l(s.why):"");};}
 wrap.append(feedback);app.firstElementChild.after(wrap);
 memo.set(app,wrap);
}
w.UniLingoEverydayContext=Object.freeze({mount});
})(window);
