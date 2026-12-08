/* Unit 4: Primaries, Caucuses, Electoral College, Polls (AP Unit 5 topics 5.1–5.4, 5.10–5.11; AP Unit 4 polling) */
CIV.unit({n:4,title:'Road to 270',neon:'#ff9f1c',ap:'AP Unit 5 · Political Participation: Elections',
 lede:'From the first caucus in January to the electors in December, run the whole race for the White House. Pick the nominating contest, crunch Electoral College math, read the polls, and follow the money after Citizens United.',
 hint:'Nomination: primaries and caucuses choose delegates, then the national convention. General election: winner-take-all states, 538 electors, 270 to win.',
 decks:[
 {name:'Picking a nominee',ask:'Which nominating contest or term is this?',intro:'How do parties choose their candidates?',
  hint:'Closed primary: party members only. Open primary: any voter, either ballot. Caucus: meetings where members show support. Convention: delegates nominate. Superdelegates: Democratic party leaders.',
  bins:['Closed primary','Open primary','Caucus','National convention','Superdelegates'],cards:[
  ['Only voters registered as Republicans may vote in the Republican primary.',0,'Limiting the vote to party members makes it a closed primary.'],
  ['Any registered voter can pick either party\'s ballot on primary day.',1,'Letting voters choose a ballot regardless of registration makes it an open primary.'],
  ['Party members meet in a school gym, give speeches, and group up to show support for candidates.',2,'Public meetings instead of secret ballots are caucuses.'],
  ['Delegates gather to officially nominate the party\'s candidate and approve the platform.',3,'The national convention makes the nomination official.'],
  ['Party leaders and elected officials who can back any candidate at the Democratic convention.',4,'Superdelegates are unpledged Democratic delegates.'],
  ['Critics say this contest is unrepresentative because few people can spend a whole evening there.',2,'Caucuses take hours and draw low, unrepresentative turnout.'],
  ['Democrats and independents cross over to vote in the other party\'s contest.',1,'Crossover voting is possible in open primaries.']]},
 {name:'Campaign calendar',ask:'Which stage of the campaign is this?',intro:'Put each event in the right stage of the race.',
  hint:'Invisible primary (raising money, before voting) → primaries and caucuses (January–June) → conventions (summer) → general election (November) → electors vote (December).',
  bins:['Invisible primary','Primaries & caucuses','Conventions','General election','Electors vote'],layout:'pipe',cards:[
  ['Candidates raise money and court donors before any votes are cast.',0,'The invisible primary happens before the first contests.'],
  ['Super Tuesday: over a dozen states vote on the same day.',1,'Super Tuesday is a big day of primaries and caucuses.'],
  ['The nominee announces a running mate and gives an acceptance speech.',2,'Acceptance speeches happen at the national conventions.'],
  ['On the Tuesday after the first Monday in November, voters choose between the nominees.',3,'That date is the general election.'],
  ['Electors meet in their state capitals in December to cast their ballots.',4,'The Electoral College votes in mid-December.'],
  ['States move their contests earlier and earlier to have more influence.',1,'Front-loading crowds the primary calendar.'],
  ['The two nominees debate on national TV in the fall.',3,'Fall debates are part of the general election campaign.']]},
 {name:'Electoral College math',mc:true,intro:'Run the numbers on the Electoral College.',
  hint:'Each state\'s electors = House seats + 2 senators. D.C. has 3. 538 total, 270 to win. 48 states are winner-take-all; Maine and Nebraska split by district.',
  cards:[
  {q:'How many electoral votes does a candidate need to win the presidency?',c:'270',w:['269','218','538'],x:'A majority of 538 is 270.'},
  {q:'How many electors are there in total?',c:'538',w:['535','435','100'],x:'435 House + 100 Senate + 3 for D.C. = 538.'},
  {q:'A state has 8 members in the House. How many electoral votes does it have?',c:'10',w:['8','9','16'],x:'Electors = House seats + 2 senators = 8 + 2 = 10.'},
  {q:'How many electoral votes does Washington, D.C. get?',c:'3',w:['0','1','2'],x:'The 23rd Amendment gives D.C. as many electors as the smallest state: 3.'},
  {q:'If no candidate wins 270 electoral votes, who chooses the president?',c:'The House, with one vote per state delegation',w:['The Senate, by majority vote','The Supreme Court','A national runoff election'],x:'The 12th Amendment sends the choice to the House.'},
  {q:'In 48 states, the candidate who wins the state\'s popular vote gets all its electors. This is called:',c:'Winner-take-all',w:['Proportional allocation','Faithless voting','Ranked-choice voting'],x:'Winner-take-all is used everywhere except Maine and Nebraska.'},
  {q:'Which two states can split their electoral votes by congressional district?',c:'Maine and Nebraska',w:['California and Texas','Iowa and New Hampshire','Ohio and Florida'],x:'Maine and Nebraska give 2 votes to the statewide winner and 1 per district.'},
  {q:'Why do candidates spend most of their time in states like Pennsylvania and Arizona?',c:'They are swing states that either party could win',w:['They have the most electoral votes','They vote first in the primaries','Federal law requires it'],x:'Winner-take-all makes close battleground states the prize.'},
  {q:'A candidate wins the national popular vote but loses the Electoral College. When did this last happen?',c:'2016',w:['It has never happened','1824 only','2020'],x:'It happened in 2000 and 2016, and in the 1800s.'}]},
 {name:'Voting behavior',ask:'Which model of voting behavior is this?',intro:'AP Gov names four models of how people decide whom to vote for.',
  hint:'Rational choice: votes based on own interest. Retrospective: judges past performance. Prospective: predicts future performance. Party-line: votes for one party for every office.',
  bins:['Rational choice','Retrospective','Prospective','Party-line'],cards:[
  ['The economy got worse over the last four years, so he votes against the president.',1,'Judging the past record is retrospective voting.'],
  ['She votes for the candidate she thinks will handle the economy best over the next four years.',2,'Predicting future performance is prospective voting.'],
  ['A small business owner votes for the candidate who promises to cut her taxes.',0,'Voting for what benefits you personally is rational choice voting.'],
  ['He fills in every Democratic candidate on the ballot, from president to county sheriff.',3,'Supporting one party for every office is party-line voting.'],
  ['A student votes for the candidate promising to cancel student loan debt.',0,'Choosing based on personal benefit is rational choice.'],
  ['"Are you better off than you were four years ago?"',1,'Asking voters to judge the past is a retrospective appeal.']]},
 {name:'Money in elections',ask:'Which campaign finance term is this?',intro:'Follow the money in modern campaigns.',
  hint:'Hard money: limited, direct to candidates. Soft money: to parties, banned by BCRA in 2002. PAC: limited direct donations. Super PAC: unlimited independent spending, no coordination.',
  bins:['Hard money','Soft money','PAC','Super PAC','FEC'],cards:[
  ['A donation given directly to a candidate\'s campaign, within legal limits.',0,'Regulated, limited contributions to candidates are hard money.'],
  ['Unlimited money given to parties for "party-building," banned by McCain-Feingold in 2002.',1,'The Bipartisan Campaign Reform Act banned soft money to national parties.'],
  ['A group formed by a union or business that can give limited amounts directly to candidates.',2,'Traditional PACs give capped contributions.'],
  ['Can raise and spend unlimited amounts, but can\'t give to or coordinate with a candidate.',3,'Super PACs make independent expenditures only.'],
  ['The agency that enforces federal campaign finance laws.',4,'The Federal Election Commission was created in 1974.'],
  ['This kind of group grew rapidly after Citizens United v. FEC (2010).',3,'AP required case. Citizens United and a follow-up case cleared the way for Super PACs.']]}],
 bosses:[
 {m:'Citizens United v. FEC',h:'In 2008, a nonprofit corporation called Citizens United wants to air a film criticizing a presidential candidate close to a primary. Federal law (the BCRA) bans corporations from paying for such "electioneering communications" in the weeks before an election.',s:[
  ['Which part of the Constitution did Citizens United say the law violated?','The First Amendment\'s free speech protection',['The Commerce Clause','The 14th Amendment\'s Equal Protection Clause','The Necessary and Proper Clause'],'AP required case (2010). Political spending was treated as protected speech.'],
  ['What did the Court rule?','Corporations and unions may spend unlimited amounts on independent political ads',['Corporations may give unlimited money directly to candidates','All campaign spending limits are illegal','Only individuals may run political ads'],'Direct contributions to candidates are still limited and still banned for corporations.'],
  ['What was a major result?','The rise of Super PACs and more outside spending',['The end of political parties','Public funding of all campaigns','A ban on TV ads'],'Outside spending in federal elections rose sharply after 2010.']]},
 {m:'The 2000 election',h:'On election night in 2000, Florida is too close to call. Its 25 electoral votes will decide the presidency. Al Gore leads the national popular vote, but George W. Bush leads in Florida by a few hundred votes as recounts begin.',s:[
  ['Why did Florida alone decide the election?','Winner-take-all meant all 25 electors went to whoever won the state',['Florida voted first','Florida has the most electoral votes','The House picked Florida'],'Under winner-take-all, a tiny statewide margin delivers every elector.'],
  ['How did the dispute end?','The Supreme Court stopped the recount in Bush v. Gore',['Congress held a new election','The Florida legislature picked Gore','The House chose the president'],'The ruling left Bush\'s narrow lead in place.'],
  ['Which criticism of the Electoral College does 2000 illustrate?','A candidate can win the popular vote but lose the election',['Small states get too few electors','Electors always ignore voters','Third parties win too often'],'Gore won the national popular vote but lost the Electoral College 271–266. (One elector from D.C. abstained.)']]},
 {m:'Iowa and New Hampshire',h:'For decades, Iowa held the first caucuses and New Hampshire the first primary. Candidates spend months there. A surprise win brings floods of news coverage and donations.',s:[
  ['What do candidates hope to gain from an early win?','Momentum: media attention and donations',['More electoral votes','Automatic nomination','Federal campaign money'],'Early wins create the impression of a winner.'],
  ['What is the main criticism of these states going first?','They are small and less diverse than the country as a whole',['They have too many voters','They always pick the winner','They use open primaries'],'In 2024, Democrats moved South Carolina\'s primary first partly for this reason.'],
  ['States moving their contests earlier to gain influence is called:','Front-loading',['Gerrymandering','Logrolling','Reapportionment'],'Front-loading crowds contests early in the calendar.']]},
 {m:'Reading a poll',h:'A poll of 1,000 randomly selected likely voters shows Candidate Smith at 48% and Candidate Jones at 45%. The margin of error is ±3 points.',s:[
  ['Who is ahead?','It\'s too close to call: a statistical tie',['Smith, by 3 points','Jones, by 3 points','Smith, by 6 points'],'Smith could be as low as 45% and Jones as high as 48%. The ranges overlap.'],
  ['Why does the poll use a random sample?','So every voter has an equal chance of being chosen',['To include only supporters','To save money by calling fewer people','So people can choose to take part'],'Random sampling makes the poll representative.'],
  ['What would most likely shrink the margin of error?','Surveying a larger random sample',['Asking leading questions','Polling only one city','Letting people call in to vote'],'Larger random samples produce smaller margins of error.']]}]
});
