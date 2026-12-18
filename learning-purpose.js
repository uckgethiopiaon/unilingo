(function(w){
"use strict";
const goals={
1:["Return a greeting and make room for the other person to answer.","Devolva o cumprimento e dê espaço para a outra pessoa responder."],
2:["Read a familiar word without confusing similar Fidel letters.","Leia uma palavra conhecida sem confundir letras parecidas do fidel."],
3:["Say similar-sounding words clearly enough that the listener can tell them apart.","Diga palavras de som parecido com clareza suficiente para que a outra pessoa as diferencie."],
4:["Introduce yourself briefly, then give the other person a turn.","Apresente-se em poucas palavras e dê a vez à outra pessoa."],
5:["Tell a visitor what a place is and whether something is available there.","Diga a quem visita que lugar é esse e o que está disponível ali."],
6:["Say what you have on hand and what you still need.","Diga o que você tem à disposição e o que ainda precisa."],
7:["Agree on who is coming and where you’ll meet.","Combine quem vem e onde vocês vão se encontrar."],
8:["Ask what kind of help someone wants before offering your own plan.","Pergunte que tipo de ajuda a pessoa quer antes de propor um plano."],
9:["Say what happened, and check anything you didn’t catch.","Conte o que aconteceu e confirme o que você não entendeu."],
10:["Choose the form that fits the person or group you’re speaking to.","Escolha a forma que combina com a pessoa ou o grupo com quem você fala."],
11:["Ask one short follow-up that helps you understand the person’s situation.","Faça uma pergunta curta para entender melhor a situação da pessoa."],
12:["Explain where you’re coming from and who something is for.","Explique de onde você vem e para quem é algo."],
13:["Confirm the price in birr before you hand over money.","Confirme o preço em birr antes de entregar o dinheiro."],
14:["Check the date and acknowledge the occasion without assuming how someone observes it.","Confirme a data e reconheça a ocasião sem presumir como a pessoa a celebra."],
15:["Repeat the meeting time back so both people mean the same hour.","Repita o horário combinado para que os dois entendam a mesma hora."],
16:["Ask how someone prefers to be addressed and listen when family comes up.","Pergunte como a pessoa prefere ser chamada e escute quando ela falar da família."],
17:["Order food or coffee and answer the follow-up without assuming what others eat.","Peça comida ou café, responda à pergunta do atendente e não presuma o que os outros comem."],
18:["Describe an item of clothing or explain where there’s discomfort.","Descreva uma peça de roupa ou explique onde sente desconforto."],
19:["Use a landmark to give clear directions, then check that they make sense.","Use um ponto de referência para dar orientações claras e confirme se a pessoa entendeu."],
20:["Ask how someone feels and give them time to answer in their own words.","Pergunte como a pessoa se sente e dê tempo para ela responder com as próprias palavras."],
21:["Welcome a visitor, offer practical help, then close warmly.","Receba quem chega, ofereça ajuda prática e despeça-se com carinho."],
22:["Ask permission before a home visit or a prayer and respect the answer.","Peça permissão antes de fazer uma visita ou orar e respeite a resposta."],
23:["Give one clear invitation from the pulpit and pause for the room to respond.","Faça um convite claro do púlpito e dê tempo para a congregação responder."],
24:["Reflect what you heard before offering encouragement.","Confirme o que você ouviu antes de oferecer uma palavra de incentivo."],
25:["Speak with an Orthodox neighbor without assuming how they worship or what they believe.","Converse com um vizinho ortodoxo sem presumir como ele pratica a fé ou no que acredita."],
26:["Read a passage aloud and say its point in natural Amharic.","Leia uma passagem em voz alta e explique a ideia principal em amárico natural."],
27:["Explain the point of the passage in a way the congregation can relate to.","Explique a mensagem da passagem de um jeito que faça sentido para a congregação."],
28:["Explain the passage’s family image without treating a local custom as universal.","Explique a imagem de família usada na passagem sem tratar um costume local como universal."],
29:["Offer a clear, optional response to the message and allow silence.","Proponha uma resposta clara e voluntária à mensagem e dê espaço para o silêncio."],
30:["Deliver a short message in Amharic and check what listeners actually understood.","Apresente uma mensagem curta em amárico e confirme o que os ouvintes entenderam."],
31:["Hear an everyday saying and respond to what it means in that situation.","Ouça um ditado do dia a dia e responda ao que ele quer dizer naquela situação."],
32:["Welcome a first-time visitor, listen to what they need, and offer a next step.","Acolha quem chega pela primeira vez, escute o que a pessoa precisa e ofereça um próximo passo."],
33:["Use a familiar public figure to open a conversation, then follow the other person’s interest.","Use uma figura pública conhecida para puxar conversa e siga o interesse da outra pessoa."]
};
function mount(app,id,lang,visible){
 if(!app?.firstElementChild||app.querySelector("[data-learning-purpose]")||app.querySelector(".uni-level-gate")) return;
 const doc=app.ownerDocument, pt=lang==="pt", choose=(en,br)=>pt?br:en;
 if(id&&!goals[id])return;
 const card=doc.createElement("aside");card.className="box";card.dataset.learningPurpose=String(id);card.style.borderInlineStart="4px solid #658845";
 const heading=doc.createElement(id?"h3":"h2");
 const p=doc.createElement("p");p.className="mut";
 if(id){
  heading.textContent=choose("Level "+visible+" · Try it in real life","Nível "+visible+" · Use na vida real");p.textContent=goals[id][pt?1:0];
 }else{
  heading.textContent=choose("Amharic that helps you connect in Addis","Amárico para criar vínculos em Adis Abeba");
  p.textContent=choose("Practice how to listen, welcome people, and share a message they can connect with. The games reinforce what you’ve learned. English and Portuguese explain the meaning and tone, not the Amharic word order.","Pratique como escutar, acolher e transmitir uma mensagem que faça sentido para quem ouve. Os jogos reforçam o que você aprendeu. O inglês e o português transmitem o sentido e o tom, não a ordem das palavras em amárico.");
 }
 card.append(heading,p);app.firstElementChild.after(card);
}
w.UniLingoLearningPurpose=Object.freeze({mount,has:id=>Object.hasOwn(goals,id)});
})(window);
