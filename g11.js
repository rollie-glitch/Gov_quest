/* Unit 11: Political Socialization and Public Opinion (AP Unit 4 topics 4.1–4.11) */
CIV.unit({n:11,title:'Opinion Machine',neon:'#ffe08a',ap:'AP Unit 4 · American Political Ideologies and Beliefs',
 lede:'Where do political beliefs come from, and how do we measure them? Trace the agents of socialization, sort the core American values, place ideas on the ideological spectrum, and judge whether a poll can be trusted.',
 hint:'Core values: individualism, equality of opportunity, free enterprise, rule of law, limited government. Agents of socialization: family, school, peers, media, religion, and major events. Good polls use random samples and neutral wording.',
 decks:[
 {name:'Agents of socialization',ask:'Which agent of socialization is at work?',intro:'Who or what shaped this person\'s political views?',
  hint:'Family: parents\' views. School: civics, the Pledge. Peers: friends. Media: news and social media. Religion: faith community. Events: major shared experiences (generational effects).',
  bins:['Family','School','Peers','Media','Religion','Major events'],cards:[
  ['A teen calls himself a Republican because both his parents always vote Republican.',0,'Family is usually the strongest early influence.'],
  ['Students say the Pledge every morning and study the Constitution in civics class.',1,'Schools teach civic values and patriotism.'],
  ['A student starts caring about climate change after her friends join a climate club.',2,'Friends and classmates are peer influences.'],
  ['A man forms his views on immigration from the cable news shows he watches nightly.',3,'News outlets are a media influence.'],
  ['A woman\'s views on abortion are shaped by her church\'s teachings.',4,'Religious communities shape values.'],
  ['Living through 9/11 made a generation more supportive of national security spending.',5,'Shared historic events create generational effects.'],
  ['The Great Depression turned many young voters into lifelong supporters of the New Deal.',5,'A defining event shaped a whole generation.'],
  ['A teen gets most of her political information from influencers on TikTok.',3,'Social media is part of the media\'s influence.']]},
 {name:'Core American values',ask:'Which core value does this show?',intro:'AP Gov lists core values that shape Americans\' attitudes about government.',
  hint:'Individualism: personal responsibility and self-reliance. Equality of opportunity: everyone gets a fair chance. Free enterprise: markets and private ownership (Adam Smith). Rule of law: no one is above the law. Limited government: restrained power.',
  bins:['Individualism','Equality of opportunity','Free enterprise','Rule of law','Limited government'],cards:[
  ['"If you work hard, you can succeed on your own."',0,'Self-reliance and personal responsibility reflect individualism.'],
  ['Public schools are free and open to every child so everyone can get a fair start.',1,'Giving everyone a fair chance reflects equality of opportunity.'],
  ['Adam Smith argues that people pursuing their own interests in free markets benefit society, as if guided by an "invisible hand."',2,'AP required document (added for 2026-27). The Wealth of Nations is the classic case for free enterprise.'],
  ['A governor is prosecuted for taking bribes, just like any other citizen would be.',3,'No one is above the law: rule of law.'],
  ['The Bill of Rights lists things government may not do.',4,'Written limits on power reflect limited government.'],
  ['Businesses compete, set their own prices, and keep their profits.',2,'Private ownership and competition reflect free enterprise.'],
  ['A college offers need-based scholarships so students from any background can attend.',1,'Removing barriers to opportunity reflects equality of opportunity.'],
  ['A rancher says he doesn\'t want government help; he\'ll get through the drought himself.',0,'Self-reliance is individualism.']]},
 {name:'Ideology',ask:'Which ideology does this view most closely match?',intro:'Place each position on the ideological map, using the AP course\'s general definitions.',
  hint:'In general: liberals favor more government action on the economy and less on personal behavior. Conservatives favor less government in the economy and more emphasis on order and traditional values. Libertarians want less government in both.',
  bins:['Liberal','Conservative','Libertarian'],layout:'scale',cards:[
  ['Supports a larger government role in health care and stronger environmental rules.',0,'More government action on economic issues is generally a liberal position.'],
  ['Supports lower taxes, fewer business regulations, and traditional social values.',1,'Free markets plus traditional values is generally a conservative position.'],
  ['Wants government out of both the economy and people\'s personal choices.',2,'Minimal government on all fronts is libertarian.'],
  ['Favors raising the minimum wage and expanding social programs.',0,'Government action to reduce inequality is generally a liberal position.'],
  ['Favors a strong military and tougher criminal penalties.',1,'Emphasis on order and security is generally a conservative position.'],
  ['Opposes both drug laws and most taxes.',2,'Freedom from government in both personal and economic life is libertarian.']]},
 {name:'Economic policy views',ask:'Which economic theory is this?',intro:'AP Gov asks how ideology shapes economic policy. Match each view.',
  hint:'Keynesian: government spending boosts demand in a downturn (often liberal). Supply-side: tax cuts and deregulation spur growth (often conservative). Monetarism: the Fed should control the money supply steadily. Laissez-faire: government stays out of the economy.',
  bins:['Keynesian','Supply-side','Monetarism','Laissez-faire'],cards:[
  ['During a recession, the government should spend more to boost demand and create jobs.',0,'Government spending to boost demand is Keynesian.'],
  ['Cutting taxes on businesses and investors will spur production and growth.',1,'Lower taxes to boost supply is supply-side economics.'],
  ['The Federal Reserve should grow the money supply at a steady, predictable rate.',2,'A focus on steady money growth is monetarism.'],
  ['The government should leave markets almost entirely alone.',3,'"Let it be": laissez-faire.'],
  ['President Reagan cut income tax rates in 1981, promising faster growth.',1,'"Reaganomics" is the classic supply-side example.'],
  ['Congress passes a large stimulus package of infrastructure spending during a downturn.',0,'Stimulus spending is Keynesian.']]},
 {name:'Measuring opinion',mc:true,intro:'Can this poll be trusted?',
  hint:'Good polls: random samples, enough people, neutral wording, a reported margin of error. Types: opinion polls, benchmark polls, tracking polls, entrance and exit polls. Watch out for push polls and self-selected samples.',
  cards:[
  {q:'A TV show asks viewers to text in their votes. Why is this poll unreliable?',c:'People choose themselves, so the sample isn\'t random',w:['Texting is illegal in polls','The sample is too large','It has no questions'],x:'Self-selected samples aren\'t representative.'},
  {q:'A poll asks, "Do you support the unfair new tax?" What\'s the problem?',c:'The question wording is biased',w:['The sample is too small','It\'s an exit poll','It has no margin of error'],x:'Loaded words push people toward an answer.'},
  {q:'A poll taken as voters leave the polling place is called a(n):',c:'Exit poll',w:['Benchmark poll','Tracking poll','Push poll'],x:'Exit polls help predict results on election night.'},
  {q:'A campaign\'s first poll, used to measure where a candidate stands at the start, is a:',c:'Benchmark poll',w:['Tracking poll','Exit poll','Straw poll'],x:'Benchmark polls set a baseline.'},
  {q:'Polling the same question day after day to see changes over time is a:',c:'Tracking poll',w:['Benchmark poll','Push poll','Exit poll'],x:'Tracking polls follow trends.'},
  {q:'"Would you still vote for Jones if you knew he skipped jury duty?" This fake survey is really a:',c:'Push poll',w:['Exit poll','Benchmark poll','Random sample'],x:'Push polls spread negative information disguised as a survey.'},
  {q:'Which change makes a poll more accurate?',c:'Surveying a larger random sample',w:['Polling only people at a rally','Asking leading questions','Letting people opt in online'],x:'Bigger random samples shrink the margin of error.'},
  {q:'The gap between how men and women tend to vote is called the:',c:'Gender gap',w:['Generation gap','Margin of error','Bandwagon effect'],x:'Since the 1980s, women have been more likely than men to vote Democratic.'}]}],
 bosses:[
 {m:'A family\'s politics',h:'Maria grew up in a family that talked politics at dinner. Her parents are both union members who vote for the same party. In college, her roommates are politically active on the other side, and she starts to question some of her views. She turns 18 in 2020, during a pandemic.',s:[
  ['What was likely the strongest early influence on Maria\'s views?','Her family',['Her roommates','Social media','Her church'],'Family is usually the first and strongest agent of socialization.'],
  ['Her roommates are an example of which agent of socialization?','Peers',['Family','Media','Major events'],'Peers become more important in young adulthood.'],
  ['Growing up during the pandemic could shape her generation\'s views. This is called a:','Generational (cohort) effect',['Lifecycle effect','Gender gap','Push poll'],'Shared events shape a whole age group.']]},
 {m:'The Wealth of Nations',h:'In 1776, Adam Smith argues that a butcher or baker serves customers not out of kindness but out of self-interest, and that competition in free markets leads to the public good, as if guided by an "invisible hand."',s:[
  ['Which core American value does Smith\'s argument support?','Free enterprise',['Rule of law','Popular sovereignty','Federalism'],'AP required document (added for 2026-27).'],
  ['Which ideology today most strongly emphasizes Smith\'s free-market ideas?','Conservatism and libertarianism',['Only liberalism','Socialism','Authoritarianism'],'Both favor less government involvement in the economy.'],
  ['Which economic policy view leans hardest on letting markets work on their own?','Laissez-faire',['Keynesian economics','Price controls','Nationalization of industry'],'Smith is often linked to laissez-faire economics.']]},
 {m:'Judging a poll',h:'A website poll asks, "Do you agree that the mayor\'s reckless spending is ruining our city?" It gets 5,000 responses from site visitors: 82% say yes. The site reports, "Most residents oppose the mayor."',s:[
  ['What is the first problem with the sample?','It\'s self-selected, not random',['It\'s too large','It includes only experts','It\'s an exit poll'],'Only people who chose to visit and respond were counted.'],
  ['What is wrong with the question?','The words "reckless" and "ruining" bias the answer',['It\'s too short','It asks about the mayor','It has two answer choices'],'Neutral wording is essential for accurate polls.'],
  ['Is the site\'s conclusion valid?','No, the poll can\'t represent all residents',['Yes, because 5,000 is a big sample','Yes, because 82% is a large majority','No, because polls are always wrong'],'A big biased sample is still biased.']]},
 {m:'Lifecycle vs. generation',h:'Survey data show that young adults are more likely than older adults to support changes like legalizing marijuana. Some researchers say people become more cautious as they age; others say this generation will keep its views for life.',s:[
  ['The idea that people\'s views shift as they age, marry, and buy homes is the:','Lifecycle effect',['Generational effect','Gender gap','Bandwagon effect'],'Life stages can change political priorities.'],
  ['The idea that this age group will keep its views because of shared experiences is the:','Generational effect',['Lifecycle effect','Margin of error','Party-line voting'],'Cohorts shaped by the same events tend to keep similar views.'],
  ['What kind of data would best show which effect is happening?','Surveying the same people over many years',['A single poll today','An exit poll','A push poll'],'Tracking the same group over time separates aging from generation.']]}]
});
