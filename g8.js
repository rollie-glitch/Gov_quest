/* Unit 8: The First Amendment (AP Unit 3 topics 3.3–3.5) */
CIV.unit({n:8,title:'Free Speech Zone',neon:'#a3ff3c',ap:'AP Unit 3 · Civil Liberties: The First Amendment',
 lede:'Religion, speech, press, assembly, petition. Sort the five freedoms, decide what\'s protected, and match each landmark ruling, from armbands at school to the Pentagon Papers to the Amish in Wisconsin.',
 hint:'Establishment Clause: government can\'t sponsor religion. Free Exercise: government can\'t block religious practice. Speech is broadly protected, except for categories like true threats, incitement, defamation, and obscenity.',
 decks:[
 {name:'The five freedoms',ask:'Which First Amendment freedom is this?',intro:'Match each card to one of the five freedoms.',
  hint:'Religion: worship and belief. Speech: expressing views, including symbolic speech. Press: publishing and reporting. Assembly: gathering peacefully. Petition: asking the government to fix a problem.',
  bins:['Religion','Speech','Press','Assembly','Petition'],cards:[
  ['A newspaper publishes leaked government documents.',2,'Publishing information is freedom of the press.'],
  ['Students wear black armbands to protest a war.',1,'Armbands are symbolic speech (Tinker v. Des Moines).'],
  ['Citizens collect 10,000 signatures asking the governor to veto a bill.',4,'Asking the government for change is the right to petition.'],
  ['A group holds a peaceful rally in a public park.',3,'Gathering peacefully is freedom of assembly.'],
  ['A family worships at its mosque without government interference.',0,'Practicing a faith freely is freedom of religion.'],
  ['Protesters burn an American flag outside a political convention.',1,'Flag burning is protected symbolic speech (Texas v. Johnson).'],
  ['A TV station airs an investigation into a senator\'s corruption.',2,'Reporting on officials is freedom of the press.'],
  ['Neighbors pack a city council meeting to demand a new traffic light.',4,'Asking officials to fix a grievance is the right to petition.']]},
 {name:'The religion clauses',ask:'Which religion clause applies?',intro:'Is the issue about government sponsoring religion or limiting it?',
  hint:'Establishment Clause: the government can\'t set up, sponsor, or favor a religion (Engel v. Vitale). Free Exercise Clause: the government can\'t unreasonably interfere with religious practice (Wisconsin v. Yoder).',
  bins:['Establishment Clause','Free Exercise Clause'],layout:'scale',cards:[
  ['A public school leads students in a daily prayer written by the state.',0,'AP required case (Engel v. Vitale). State-sponsored prayer violates the Establishment Clause.'],
  ['Amish parents take their children out of school after 8th grade for religious reasons.',1,'AP required case (Wisconsin v. Yoder). Their practice was protected by the Free Exercise Clause.'],
  ['A state pays for Bible lessons in public schools.',0,'Government funding of religious teaching raises Establishment concerns.'],
  ['A prisoner asks to grow a short beard for religious reasons.',1,'Free Exercise (and a federal law) protected his request in Holt v. Hobbs (2015).'],
  ['Congress declares an official national church.',0,'This is exactly what the Establishment Clause forbids.'],
  ['A state denies unemployment benefits to workers fired for using peyote in a Native American religious ceremony.',1,'In Employment Division v. Smith (1990), the Court said generally applicable laws don\'t violate Free Exercise.'],
  ['A school district starts each football game with a prayer over the loudspeaker led by a student chosen by the school.',0,'Santa Fe ISD v. Doe (2000) ruled this school-sponsored prayer unconstitutional.'],
  ['A city bans animal sacrifice specifically to target one religion\'s rituals.',1,'Church of Lukumi Babalu Aye v. Hialeah (1993): laws targeting a religion violate Free Exercise.']]},
 {name:'Protected or not?',ask:'Is this speech protected?',intro:'Free speech is broad but not unlimited. Decide.',
  hint:'Protected: political speech, symbolic speech, offensive speech. Not protected: true threats, incitement to imminent lawless action, defamation (libel and slander), obscenity, and some school speech that disrupts or promotes drug use.',
  bins:['Protected','Not protected'],layout:'scale',cards:[
  ['Burning the U.S. flag as a political protest',0,'Texas v. Johnson (1989) protected flag burning as symbolic speech.'],
  ['Falsely shouting "Fire!" in a crowded theater to cause a panic',1,'Schenck\'s famous example of speech that creates a clear and present danger.'],
  ['Publishing a story you know is false to ruin someone\'s reputation',1,'Knowingly false, damaging statements are libel.'],
  ['Wearing a T-shirt with a political slogan',0,'Political expression gets the strongest protection.'],
  ['Threatening to hurt a specific person',1,'True threats aren\'t protected.'],
  ['A student\'s "BONG HiTS 4 JESUS" banner at a school event',1,'Morse v. Frederick (2007): schools can restrict speech promoting drug use.'],
  ['Harshly criticizing the president',0,'Criticizing officials is at the core of the First Amendment.'],
  ['Urging a crowd to attack a building right now',1,'Brandenburg v. Ohio (1969): incitement to imminent lawless action isn\'t protected.'],
  ['Hateful but non-threatening protest signs near a military funeral',0,'Snyder v. Phelps (2011) protected offensive speech on public issues.']]},
 {name:'Landmark cases',ask:'Which Supreme Court case is this?',intro:'Match each ruling to the case that decided it.',
  hint:'Tinker: armbands, students keep rights. Schenck: clear and present danger. NYT v. U.S.: no prior restraint (Pentagon Papers). Engel: no school prayer. Yoder: Amish. Citizens United: corporate political spending is speech.',
  bins:['Tinker v. Des Moines','Schenck v. United States','New York Times v. United States','Engel v. Vitale','Wisconsin v. Yoder','Citizens United v. FEC'],cards:[
  ['Students can\'t be punished for wearing armbands unless it substantially disrupts school.',0,'AP required case (1969). Students don\'t "shed their constitutional rights... at the schoolhouse gate."'],
  ['Speech that creates a "clear and present danger" can be limited.',1,'AP required case (1919). Schenck was convicted for anti-draft flyers in WWI.'],
  ['The government can\'t block newspapers from publishing the Pentagon Papers.',2,'AP required case (1971). A heavy presumption against prior restraint.'],
  ['A state-written prayer recited in public schools is unconstitutional.',3,'AP required case (1962). It violated the Establishment Clause.'],
  ['Amish families don\'t have to send children to school past 8th grade.',4,'AP required case (1972). Free Exercise outweighed the state\'s interest.'],
  ['Corporations and unions can spend unlimited money on independent political ads.',5,'AP required case (2010). Political spending is protected speech.'],
  ['A man is convicted for handing out flyers urging men to resist the WWI draft.',1,'AP required case. The conviction was upheld.'],
  ['Symbolic speech by students is protected.',0,'AP required case. Tinker protected silent, symbolic protest.']]}],
 bosses:[
 {m:'Tinker v. Des Moines',h:'In 1965, Mary Beth Tinker, her brother John, and a friend wear black armbands to school to protest the Vietnam War. The principals had banned the armbands days earlier, and the students are suspended.',s:[
  ['What kind of speech is wearing an armband?','Symbolic speech',['Commercial speech','Obscenity','A true threat'],'AP required case (1969). Conduct that sends a message can be speech.'],
  ['How did the Court rule?','The students\' speech was protected because it didn\'t substantially disrupt school',['Schools can ban any political speech','Only adults have free speech rights','Armbands are always disruptive'],'Schools need more than fear of disruption.'],
  ['Which later case allowed a school to limit student speech?','Morse v. Frederick, about a banner promoting drug use',['Engel v. Vitale','Gideon v. Wainwright','Baker v. Carr'],'The Court has carved out limits on student speech since Tinker.']]},
 {m:'The Pentagon Papers',h:'In 1971, The New York Times begins publishing a secret Defense Department history of the Vietnam War. The Nixon administration asks courts to stop further publication, citing national security.',s:[
  ['What is the government trying to do?','Impose a prior restraint: stop publication in advance',['Punish the paper after publication','Shut down the paper permanently','Tax the newspaper'],'AP required case (NYT v. U.S.). Blocking publication before it happens is prior restraint.'],
  ['How did the Court rule?','The papers could keep publishing; the government hadn\'t met its heavy burden',['Publication was stopped','Only the Senate could decide','Reporters were jailed'],'The ruling strongly favored freedom of the press.'],
  ['Why does this case matter?','It set a strong presumption against prior restraint, even on national security',['It ended freedom of the press in wartime','It allowed censorship of all military news','It incorporated the press clause'],'The government must show a very high level of harm.']]},
 {m:'Engel v. Vitale',h:'New York\'s Board of Regents writes a short, nondenominational prayer and recommends that public schools start each day with it. Students can be excused. Parents sue.',s:[
  ['Which clause did the parents say the prayer violated?','The Establishment Clause',['The Free Exercise Clause','The Free Speech Clause','The Supremacy Clause'],'AP required case (1962). Government-sponsored prayer establishes religion.'],
  ['Did it matter that students could be excused?','No, the state still sponsored the prayer',['Yes, so the prayer was allowed','Yes, so only the excused students could sue','No, because prayer is speech'],'Voluntary participation didn\'t make state sponsorship acceptable.'],
  ['How is Wisconsin v. Yoder different?','Yoder protected a religious practice under the Free Exercise Clause',['Yoder banned prayer in schools','Yoder was about the press','Yoder allowed school prayer'],'Engel limits government endorsement; Yoder protects individual practice.']]},
 {m:'Schenck v. United States',h:'During World War I, Charles Schenck mails flyers urging men to resist the draft. He is convicted under the Espionage Act and claims the First Amendment protects him.',s:[
  ['What test did the Court create?','"Clear and present danger"',['"Separate but equal"','"One person, one vote"','"Imminent lawless action"'],'AP required case (1919). Justice Holmes wrote the opinion.'],
  ['How did the Court rule?','His conviction was upheld because his speech endangered the war effort',['His speech was fully protected','The Espionage Act was struck down','The case was dismissed'],'Wartime gave the government more room to limit speech.'],
  ['Which later case replaced the test with a stricter one that protects more speech?','Brandenburg v. Ohio (1969)',['Tinker v. Des Moines','Engel v. Vitale','McDonald v. Chicago'],'Now speech can be punished only if it incites imminent lawless action.']]}]
});
