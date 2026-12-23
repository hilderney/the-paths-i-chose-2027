const chapters=[
{id:'voice',name:'A Voice for Change',place:'The auditorium',date:'January — December',icon:'✦',theme:'Writing · Speaking · Public impact',actor:0,steps:[
{who:'Hil',text:'The page is blank. I have ideas about AI, public institutions and the people they serve. But a private draft cannot change a public problem. The first step is to be heard.',choices:[['Publish one practical essay in English.','The first essay is imperfect, but it starts a conversation. A reader asks how your idea could help their institution.','Write one article about a real public-service problem.'],['Begin with a listening session.','The questions are harder than expected. You leave with a real problem and the beginnings of a better argument.','Speak with someone who works in public service.']]},
{who:'Hil',text:'A colleague forwards an invitation to present your ideas. The subject is familiar; the audience is not. You have a choice about what your work will actually promise.',choices:[['Build a small demonstration around a real need.','You can show evidence, limitations and a tangible result rather than promising magic.','Prototype one small, responsible AI workflow.'],['Turn the findings into a careful talk.','The story becomes accessible even to people who have never written a line of code.','Prepare a short talk with practical examples.']]},
{who:'Audience member',text:'“How could we use this to make our service better?” The question stays with you after the presentation. Your answer could become more than an isolated talk.',choices:[['Share the method so others can adapt it.','The presentation becomes a resource. Another team can build on your work.','Publish a reusable guide with clear limitations.'],['Invite practitioners to co-design the next step.','A new collaboration starts with listening, not with a pitch.','Invite feedback from public-sector practitioners.']]}
],ending:'The applause fades. A practitioner approaches with a notebook full of questions. Your words and technology have opened a door to better public service. You have become a voice for change, not because you spoke the loudest, but because you had something worth sharing.'},
{id:'english',name:'Beyond Borders',place:'The international office',date:'February — December',icon:'◎',theme:'English-first professional life',actor:0,steps:[
{who:'Hil',text:'An international discussion is about to begin. I know how to solve the technical problem. Saying it aloud in English feels harder. I could postpone this until the words feel perfect.',choices:[['Join the discussion anyway.','You hesitate, rephrase and are understood. Fluency starts with participation.','Join one English-speaking professional conversation.'],['Rehearse a real work explanation aloud.','Practice turns unfamiliar phrases into tools you can actually use.','Record a two-minute explanation of your work in English.']]},
{who:'Hil',text:'The next morning, your inbox, notes and code are waiting. What if English stopped being a separate subject and became the environment in which you worked?',choices:[['Switch professional notes and documentation to English.','Every task becomes a little practice session with real meaning.','Write the next technical document in English.'],['Make English the default for research and technical reading.','Your vocabulary grows around ideas you already care about.','Summarize an English-language technical article.']]},
{who:'Colleague',text:'“Could you walk us through your proposal?” They are not evaluating your accent. They need your ideas.',choices:[['Lead the meeting in English.','The questions come naturally. By the end, the language is no longer the main event.','Volunteer to explain a project in English.'],['Lead a short section, then ask for feedback.','You practice being clear instead of trying to sound flawless.','Plan a short English presentation and request feedback.']]}
],ending:'The meeting ends. You have been discussing architecture, trade-offs and human impact in English for forty minutes. You close your laptop and realize that you were thinking about the problem, not translating every sentence.'},
{id:'research',name:'The Research Frontier',place:'The research laboratory',date:'March — December',icon:'◇',theme:'Master’s · Public-private collaboration',actor:4,steps:[
{who:'Hil',actor:0,text:'I do not want to wait for a ready-made opportunity. Somewhere there is a research problem where a public need, real data, academic rigor and industry technology meet. I can help bring those pieces together.',choices:[['Map a concrete public-sector problem and the relevant data.','A precise research question emerges. You identify permissions, privacy and evidence gaps early.','Draft a problem statement and data feasibility map.'],['Identify a company whose technology fits the public need.','A potential partner appears, but you must ground the collaboration in a genuine research question.','List relevant companies and their research fit.']]},
{who:'Mentor',text:'“Show me why this is a research question, not simply a product proposal. What is the contribution? Who benefits? And who controls the data?”',choices:[['Prepare a one-page research proposal with ethics and methodology.','The prospective supervisor can evaluate a coherent question, rather than just an exciting idea.','Draft a one-page master’s proposal.'],['Bring evidence from initial stakeholder interviews.','The conversation shifts from ambition to real-world feasibility.','Interview potential research stakeholders.']]},
{who:'Mentor',text:'There is interest on both sides. The company asks about outcomes; the public institution asks about safeguards. The supervisor looks for rigorous evidence. No partnership should be built on vague promises.',choices:[['Propose a scoped pilot and clarify governance.','A viable collaboration takes shape through responsibilities, access permissions and measurable questions.','Outline a pilot and data-governance agreement for review.'],['Arrange a meeting around a shared research agenda.','The partners discuss feasibility openly; the academic question remains central.','Request a meeting with potential supervisor and partners.']]}
],ending:'Around the research table, your proposed supervisor and potential partners examine the research plan you assembled. The question, the data, the technology and the public purpose finally belong to one coherent project. The envisioned next step is a formal master’s pathway, with approvals still respected.'},
{id:'health',name:'A Stronger Self',place:'The morning trail',date:'January — December',icon:'☀',theme:'Health · 128 kg toward 90 kg',actor:0,steps:[
{who:'Hil',text:'The morning feels heavy. I remember the number on the scale, 128 kg, and the 90 kg I hope to work toward. But I want a life I can actually enjoy, not a year governed by a number.',choices:[['Start with a health professional and a sustainable plan.','You establish a safe, personalized starting point. Progress becomes support, not punishment.','Arrange a health assessment and discuss your goals.'],['Build a gentle movement routine suited to your ability.','You make a beginning without demanding that everything change overnight.','Choose a manageable movement routine and seek guidance if needed.']]},
{who:'Vanessa',text:'“You do not have to prove anything in one day. What would make this easier to keep doing?”',actor:2,choices:[['Create routines with time for rest and regular nourishment.','Consistency feels less like a battle. Your routines can survive difficult weeks.','Plan supportive routines, including rest and regular meals.'],['Ask for practical support on busy days.','A setback becomes an adjustment rather than the end of the story.','Discuss one way your family can support your well-being.']]},
{who:'Adrian',text:'“Dad, can we go outside together?” The invitation is small. The reason you started has never been clearer.',actor:3,choices:[['Make family movement part of the week.','You look forward to time together rather than treating activity as punishment.','Plan an enjoyable family outing.'],['Celebrate improvements beyond the scale.','You notice energy, mobility and the moments you can share.','Record a non-weight measure of well-being.']]}
],ending:'Morning sunlight reaches the trail. You move with more ease than you did in January. You are working toward the 90 kg goal with a safer, healthier approach, and the most precious reward is being present for the people and life you love.',endActor:1},
{id:'family',name:'Love Renewed',place:'The ocean shore',date:'April — December',icon:'♡',theme:'Vanessa · Adrian · Shared memories',actor:2,steps:[
{who:'Vanessa',text:'“What kind of memories do you want us to make this year?” You think of renewing your marriage vows, not as a grand performance, but as a new promise to one another.',choices:[['Plan the vow renewal together.','The ceremony starts to reflect what both of you value.','Have a conversation about what renewing your vows means to each of you.'],['Write down the promise you want to live every day.','You realize that the celebration is only one expression of the commitment.','Write a short personal reflection to share with Vanessa.']]},
{who:'Adrian',text:'“Dad, what does the ocean sound like?” He asks with a curiosity you recognize. You imagine his first footsteps on the sand.',actor:3,choices:[['Plan a beach trip that fits the family budget and schedule.','The trip becomes a real possibility, with room for rest and discovery.','Choose a possible beach and discuss dates together.'],['Make it a family project and let Adrian help choose.','Even the planning becomes part of the memory.','Invite Adrian and Vanessa to plan a beach day together.']]},
{who:'Vanessa',text:'The date draws nearer. Life is busy, and a perfect event is impossible. But there is one thing you can choose: presence.',choices:[['Keep the celebration simple and meaningful.','The details serve the promise rather than overshadowing it.','Choose a simple way to celebrate your renewed commitment.'],['Protect time for the three of you.','You place shared memories above the pressure to impress.','Reserve time for family without work distractions.']]}
],ending:'The waves roll onto the sand. Adrian races toward the water, delighted. Vanessa takes your hand. Later, you renew your vows in a way that belongs to the two of you. Two long-held dreams become memories you carry together.',endActor:2},
{id:'faith',name:'Rooted in Faith',place:'The little church',date:'January — December',icon:'✚',theme:'Devotion · Family · Fellowship',actor:0,steps:[
{who:'Hil',text:'I built a devotional app to help me remain grounded. But an app, no matter how useful, is not the destination. I long for a more steadfast walk with God, together with Vanessa and Adrian.',choices:[['Set aside a simple regular devotional moment.','The tool supports a rhythm of Scripture, prayer and reflection.','Choose a realistic time for Scripture and prayer.'],['Invite Vanessa to discuss a shared rhythm of faith.','The conversation starts with grace and mutual willingness.','Discuss a simple devotional rhythm together.']]},
{who:'Vanessa',text:'“What matters to us in a church?” You picture a humble place where Scripture is taught faithfully, people know one another and children feel welcome.',actor:2,choices:[['Visit a small church together.','You meet real people rather than searching for a perfect ideal.','Visit a local church together when it suits the family.'],['Talk about what you are seeking in Christian fellowship.','You articulate priorities rather than merely reacting to appearances.','Discuss the qualities you value in a church community.']]},
{who:'Hil',text:'There are ordinary Sundays and difficult weeks. Faith is not a streak to protect. It is a life of dependence on grace. What will help you stay connected?',choices:[['Make room for fellowship and serving others.','You begin to know people by name. Ordinary acts of care become meaningful.','Look for one practical way to serve in community.'],['Keep returning to Scripture and prayer without perfectionism.','Faith becomes less about performance and more about faithful dependence on God.','Reflect on grace and consistency with your devotional app.']]}
],ending:'You sit with Vanessa and Adrian on a humble wooden pew. The congregation sings. You are not celebrating a perfect year. You are grateful for the gospel, for the family beside you, and for a community where you can keep growing in faith.',endActor:2}
];
const callbacks={
voice:[['A reader has replied to your essay with a question about implementation.','A practitioner from your listening session has offered a concrete example.'],['Your demo has attracted attention from a public-service team.','Someone in the audience has requested your slides.']],
english:[['The discussion showed exactly which words you needed to practice.','Your recorded rehearsal gave you a clearer way to explain your work.'],['Your English documentation is now being read by colleagues abroad.','Your reading notes have become the basis of a conversation with a colleague.']],
research:[['Your problem map suggests a specific question about data quality and access.','A company is interested in exploring how its technology could support the public need.'],['The prospective supervisor sends thoughtful questions about your proposal.','The stakeholder interviews reveal a gap the research could investigate.']],
health:[['Your consultation gave you a clearer starting point and realistic expectations.','Gentle movement is becoming a familiar part of your week.'],['The new routines have helped you navigate a difficult week.','Your family has helped you protect some time for your well-being.']],
family:[['You and Vanessa have agreed on what a meaningful renewal could look like.','The letter sparks a quiet conversation about your marriage.'],['A potential travel date is on the calendar.','Adrian has already started talking about what he wants to see at the beach.']],
faith:[['A quiet devotional rhythm is beginning to feel familiar.','Vanessa shares what a shared spiritual rhythm could mean to her.'],['You recognize a few familiar faces on the next visit.','The conversation has clarified what you seek in a local church.']]
};

// Each route has four decisions. The last challenge tests follow-through;
// both choices remain valid approaches to the same imagined destination.
const fourthSteps={
voice:{who:'Hil',text:'It is December. A new invitation arrives, but this time the talk is about what you have learned from actual public-service work. How will you make the experience useful beyond the stage?',choices:[['Tell an honest story of what worked and what did not.','Your willingness to acknowledge uncertainty earns trust. The audience leaves with a realistic understanding of responsible AI.','Write a talk outline that includes evidence, failures and lessons.'],['End with a practical idea the audience can act on.','The audience has a starting point, not just a memorable speech. Several people want to keep the conversation going.','Create one actionable resource to accompany your talk.']]},
english:{who:'Hil',text:'The year is almost over, and an English-language meeting has landed on your calendar. There is one final obstacle: a difficult question you cannot anticipate. How do you handle it?',choices:[['Ask for clarification and respond thoughtfully.','You discover that confident communication includes asking good questions. You remain engaged even without perfect words.','Practice useful clarification phrases before your next meeting.'],['Explain your reasoning with a sketch and simple words.','Clear ideas matter more than sophisticated vocabulary. The conversation continues naturally.','Prepare a simple diagram to explain a technical idea in English.']]},
research:{who:'Mentor',actor:4,text:'The proposal is taking shape. Before the next meeting, the supervisor asks you to identify one risk that might prevent the partnership from becoming a formal master’s research project.',choices:[['Clarify the data-access and institutional approval requirements.','Rather than assuming access, you prepare questions and a responsible alternative if permissions are unavailable.','Document the required permissions and a fallback research design.'],['Clarify what the university and company each expect from the collaboration.','You bring academic rigor and practical relevance together without confusing commercial goals with independent research.','Write down the academic contribution, partner expectations and boundaries.']]},
health:{who:'Hil',text:'The year is not a straight line. Some weeks went as planned, others did not. Standing here in December, I have to decide how I will continue caring for myself long after the calendar turns.',choices:[['Review my progress with appropriate professional support.','You celebrate progress, recognize what needs adjusting and keep the focus on sustainable health.','Reflect on well-being and discuss next steps with a healthcare professional.'],['Keep the routines that genuinely improve my daily life.','You choose realistic habits over an all-or-nothing finish line. The journey continues with compassion and purpose.','Identify two sustainable routines that have supported your well-being.']]},
family:{who:'Adrian',actor:3,text:'“Are we really going to the ocean?” The bags are nearly packed, and the vow renewal is planned. There is still time to decide what the family will remember most.',choices:[['Put the phone away and be fully present.','The laughter, the sea and the shared promise become memories rather than just photographs.','Set aside distraction-free time for the family trip.'],['Let each family member choose one special moment.','Adrian chooses a small adventure, Vanessa chooses a quiet moment and you choose to cherish both.','Ask Vanessa and Adrian what would make the celebration meaningful to them.']]},
faith:{who:'Vanessa',actor:2,text:'“What will our next year look like together?” You are not evaluating your faith by how many tasks you checked off. You are thinking about a life rooted in grace and shared fellowship.',choices:[['Keep making room for Scripture and prayer together.','Your spiritual rhythm supports the family through ordinary days as well as joyful ones.','Choose a simple shared time for Scripture and prayer.'],['Find a meaningful way to participate in church life as a family.','Fellowship becomes more than attendance. You begin to see a place for each of you in the community.','Discuss one meaningful way to participate in church together.']]}
};
const fourthCallbacks={
voice:['The shared guide has reached someone who is experimenting with a similar idea.','The co-design conversation has given you a more precise question to address.'],
english:['The meetings you have led are making professional English feel more familiar.','The feedback from your short presentation has helped you communicate more clearly.'],
research:['Your proposed pilot has raised important questions about governance and feasibility.','Your meeting has revealed the expectations of each possible partner.'],
health:['Your family outings have become a welcome part of everyday life.','You have learned to notice meaningful improvements beyond the scale.'],
family:['The simplicity of the ceremony has made its purpose clearer.','The time you protected has already brought the three of you closer.'],
faith:['You have begun to feel connected through the ordinary work of community.','The habit of returning to Scripture and prayer has helped you keep perspective.']
};
for(const c of chapters){c.steps.push(fourthSteps[c.id]);callbacks[c.id].push(fourthCallbacks[c.id]);}

// Story direction: each route is a continuous scene sequence. The second and
// third decisions determine tone (S/S, S/D or D/S, D/D). All paths converge
// on the same destination, and every ending has its own personal reflection.
const dialogues={
voice:[
[["Vanessa","You've been working on that idea for weeks. Are you going to keep it to yourself?"],["Hil","No. I want to help people who actually use public services. I'm just trying to find the right way to start."]],
[["Colleague","People need to understand the problem before they'll care about the technology. How do you want to introduce it?"],["Hil","I could put something tangible in front of them now, or give the idea more time to develop."]],
[["Colleague","The invitation is real. What do you want the audience to leave with?"],["Hil","Something more than an impressive presentation. I want this work to matter after the room empties."]],
[["Vanessa","You look nervous. You've done the work, Hil."],["Hil","I know. Now I have to decide how to tell its story."]]
],
english:[
[["Hil","I can explain this architecture in Portuguese without thinking. As soon as the call starts in English, I start correcting every word in my head."],["Colleague","Then let's talk about the architecture, not the grammar."]],
[["Colleague","Would you like to present the next part yourself?"],["Hil","Yes. I could step into the meeting now, or build a stronger English-first routine alongside it."]],
[["Hil","I understand the questions. I just need to stop waiting for the perfect sentence."],["Colleague","We can give you the whole discussion or start with a focused section. Either works."]],
[["Colleague","We have an international meeting tomorrow. Can you walk everyone through your proposal?"],["Hil","Absolutely. If I get stuck, I'll find a way to make myself understood."]]
],
research:[
[["Hil","I don't want to look for a master's project and hope it happens to fit. What if I build the connection myself?"],["Mentor","Start with the problem, then find out who would actually benefit from investigating it."]],
[["Mentor","A company could be interested, but an academic project needs a defensible research contribution."],["Hil","Right. I want to make progress without mistaking a promising partnership for a formal agreement."]],
[["Hil","The company and the public-side stakeholders are interested. Now they need to agree on what we're trying to learn."],["Mentor","Good. There's a difference between moving quickly and moving without a clear question."]],
[["Mentor","Before we take this further, what might stop the project from becoming a real research collaboration?"],["Hil","Let me address that before I ask everyone to invest their time."]]
],
health:[
[["Hil","I've been thinking about the change I want to make this year. I want to feel stronger and have energy for our family."],["Vanessa","Then let's make the beginning something you can live with, not something you have to suffer through."]],
[["Vanessa","It's been a busy week. What's your plan for the days that don't go smoothly?"],["Hil","I could give my new routine a more visible commitment, or focus on making it fit our everyday life."]],
[["Adrian","Dad, could we go outside this weekend?"],["Hil","I'd really like that."],["Vanessa","Perhaps the changes you're making can give us more time together, too."]],
[["Hil","I used to think the finish line was a number. Now I notice how much my days have changed."],["Vanessa","Keep taking care of yourself. That's what matters to us."]]
],
family:[
[["Vanessa","Another wedding? What are you imagining?"],["Hil","Not starting over. Choosing you again, with everything we've lived through. And I want Adrian to be part of it." ]],
[["Adrian","Is the sea really that big?"],["Vanessa","Much bigger than it looks in pictures."],["Hil","What if this is the year we finally see it together?"]],
[["Vanessa","We don't need to impress anyone. I want the day to feel like us."],["Hil","Me too. Let's make a celebration we'll actually remember." ]],
[["Adrian","Can I run on the sand when we get there?"],["Hil","Of course."],["Vanessa","Let's enjoy the moment without rushing it."]]
],
faith:[
[["Hil","I built an app for devotions, but I don't want the app to become the point of it."],["Vanessa","Then let's use it to help us make room for what matters."]],
[["Hil","I've been thinking about finding a simple church where we can grow together."],["Vanessa","I'd like that. Somewhere we can hear Scripture, know people and feel welcome."]],
[["Adrian","Are we going together again on Sunday?"],["Vanessa","We can."],["Hil","I want our faith to be part of our ordinary life, not just something we talk about."]],
[["Vanessa","It's almost the end of the year. What do you hope we carry into the next one?"],["Hil","A steadier walk with God, and grace for the days when we're not as steady as we'd like."]]
]
};
// Each pair keeps the previous real-world quest and changes how the fictional
// protagonist approaches it. Direct choices are index 0; durable choices 1.
const approachChoices={
voice:[
["Publish a practical essay now.","Begin with a small listening session."],
["Put a working demonstration in front of people.","Build a carefully researched argument before presenting."],
["Share the approach openly at the conference.","Invite practitioners to shape the next step together."],
["Tell the audience honestly what worked and what didn't.","Give them one practical takeaway they can keep using."]
],
english:[
["Join today's conversation even if I make mistakes.","Rehearse a real work explanation first."],
["Use English for the next document and share it publicly.","Build an English-first reading and study routine."],
["Lead the whole meeting in English.","Lead one focused section and ask for feedback."],
["Ask for clarification and answer directly.","Explain the idea with simple words and a clear example."]
],
research:[
["Map the public problem and relevant data.","Research companies that could fit the problem."],
["Bring a concrete one-page proposal to the supervisor.","Take time to gather evidence from stakeholders."],
["Propose a scoped pilot with clear governance.","Build a shared research agenda before proposing a pilot."],
["Clarify data-access approvals and plan a fallback.","Align the academic contribution and partner expectations."]
],
health:[
["Book an appointment and discuss a personalized plan.","Begin a gentle, manageable movement routine."],
["Make a clear commitment to a supportive daily routine.","Ask Vanessa for support so the changes can last."],
["Plan an active family outing.","Celebrate the changes in my well-being beyond weight."],
["Review my progress and next steps with a professional.","Keep the sustainable routines that have supported me."]
],
family:[
["Set a date with Vanessa and begin planning together.","Write the promise I want our renewal to represent."],
["Choose a beach and make a practical trip plan.","Let Adrian and Vanessa help shape the experience."],
["Make the ceremony a joyful celebration of our marriage.","Protect quiet, meaningful time for just the three of us."],
["Put the phone away and be fully present.","Let each of us choose a special moment to remember."]
],
faith:[
["Set aside a regular moment for prayer and Scripture.","Talk with Vanessa about a shared rhythm of faith."],
["Visit a small church together this Sunday.","Discuss what faithful Christian fellowship means to us."],
["Offer to serve in the church community.","Build a steady rhythm of Scripture, prayer and grace."],
["Make a regular time for Scripture and prayer together.","Find a sustainable way to participate in church life."]
]
};
for(const c of chapters){for(let n=0;n<4;n++){c.steps[n].lines=dialogues[c.id][n];for(let j=0;j<2;j++)c.steps[n].choices[j][0]=approachChoices[c.id][n][j]}}

const endings={
voice:{
impact:["The last slide fades. From the stage, I see hands rise across the auditorium. People from different institutions want to know what they can do with the methods I presented. Months of writing, experiments and conversations have turned into a public voice.","I never wanted the microphone for its own sake. I'm thankful I had the courage to use it for something bigger than myself."],
balanced:["The applause gives way to smaller conversations near the stage. One team asks for the guide; another suggests a pilot. The ideas are reaching beyond the room, and the people carrying them forward have a reason to stay connected.","This is what I hoped for: work that reaches people and keeps helping when I am no longer in the room. I'm grateful for every person who helped me get here."],
meaningful:["After most of the audience has left, a public servant stays behind. They explain how the ideas could ease a problem their team faces every day. The conversation is quiet and specific, and I can see where our next piece of work begins.","That one conversation is worth the effort. Thank God for the chance to help someone in a real, lasting way."]
},
english:{
impact:["On the call, I finish presenting the architecture in English. Questions arrive from several time zones, and I answer them without apologizing for my accent. When the group asks me to lead the next discussion, I accept.","I feel proud. I stopped waiting for permission to belong in these conversations. I'm grateful I kept showing up."],
balanced:["I finish a meeting in English, then send the notes to colleagues abroad. The language has become a natural part of my work, sustained by reading, writing and the conversations that challenged me along the way.","There was no single magical day when everything clicked. I'm thankful for the ordinary practice that made this possible."],
meaningful:["A colleague from another country sends a thoughtful reply to my English notes. We spend half an hour working through a problem, listening and asking questions. I realize I am no longer translating every sentence.","I used to measure progress in perfect words. Now I measure it in understanding. I'm grateful for the connections I can finally make."]
},
research:{
impact:["I present the research proposal at a table surrounded by the prospective supervisor and the public- and private-sector collaborators. The question is clear, the responsibilities are visible, and the group agrees to pursue the formal steps toward a master's project.","I went looking for the opportunity instead of waiting for it. I'm grateful that initiative, rigor and the right people brought us to this table."],
balanced:["The supervisor reviews our research agenda. The potential partners have agreed on a question and a preliminary plan for data governance and feasibility. The work still requires formal approvals, but it has a coherent academic path.","I'm proud of what we have built together. It took both initiative and patience, and I'm thankful for everyone who helped turn an idea into a serious proposal."],
meaningful:["My prospective supervisor and I sit in the lab with the proposal on the desk. We return to the public problem that started everything. The possible collaboration is taking shape around careful methods, responsible data access and a genuine contribution.","This is the kind of research I want to devote myself to. I'm grateful I didn't rush past the important questions just to say I had arrived."]
},
health:{
impact:["The morning light catches the trail. In this imagined future, I feel stronger, more mobile and more comfortable in the tailored suit I am wearing today. There's a new confidence in the way I step into the rest of my year.","I am grateful for the strength to make changes and the support that made them possible. The best part is knowing I can show up more fully for the people I love."],
balanced:["The trail feels familiar now. The routines that once seemed difficult have become part of my life. In this imagined December, I feel stronger, rested and ready to enjoy time with my family.","I'm thankful I learned how to keep going without making my worth depend on a number. This life feels more like the one I hoped for."],
meaningful:["The morning is quiet. I notice how much more easily I move and how different the ordinary parts of the day feel. The journey has given me a chance to care for myself with patience and to be more present.","I thank God for my life and the people beside me. I'm grateful I learned to treat myself with kindness and take care of what I've been given."]
},
family:{
impact:["Vanessa and I renew our vows beneath the sunlit arch. Adrian is nearby, and the joy on her face reminds me why I wanted to mark this day. We hold hands while the world around us seems to shine." ,"Later, Adrian races across the sand, laughing as the water splashes over his feet. Vanessa and I watch him together." ,"Thank God for this moment. This is the kind of beautiful memory I wanted to give my family, and I'm so grateful we're here."],
balanced:["We renew our vows in a simple, beautiful ceremony that feels like us. The promise is public, but the meaning belongs to the ordinary days we've shared and the ones still ahead.","Adrian runs along the shoreline. Vanessa slips her hand into mine. We laugh as the waves chase his feet.","I wouldn't trade this for any grand achievement. I'm thankful for the vows, the laughter, and the life we get to build together."],
meaningful:["There are no elaborate speeches. Vanessa looks at me, and we renew the promises that belong to our marriage. The quiet feels more precious than any spectacle.","We sit together by the sea and watch Adrian's footprints disappear under the next small wave. He runs on, delighted, not knowing how long I've imagined this.","God, thank you for my wife, for my son, and for the gift of being here. I want to remember the feeling of being present."]
},
faith:{
impact:["Sunlight fills the little church. Vanessa and Adrian sit beside me as the congregation sings. We have found a place where we can listen, worship and serve alongside people who have learned our names.","I'm thankful the Lord brought us into fellowship. May our family keep serving with humility, remembering that grace is a gift, not something we earn."],
balanced:["It's an ordinary Sunday in a humble church. We sing, listen to the Word and greet familiar faces. The devotional rhythm at home and our life in fellowship have begun to support one another.","Thank you, Lord, for your patience with us. I'm grateful for a steadier walk and a family with whom I can share it."],
meaningful:["The church is quiet before the service starts. Vanessa and Adrian are beside me. I think about the prayers that felt small at the time, the difficult weeks and the grace that kept us returning.","Father, thank you for holding us through the ordinary days. I don't need a perfect year; I need your grace. I'm grateful to be here with my family."]
}
};
