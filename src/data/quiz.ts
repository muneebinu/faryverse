export type Q={q:string;options:string[];answer:number};
export const knowsBetter:Q[]=[
{q:'What name did Fary first give Muny?',options:['Hania','Maham','Chargori'],answer:0},
{q:'Where is Fary from?',options:['Peshawar','Swabi','Swat'],answer:1},
{q:'What does Fary study?',options:['Law','Medicine','Design'],answer:0},
{q:'Who is Moon?',options:['Hania','Maham','Faryal'],answer:1}
];
export const faryOrMuny:Q[]=[
{q:'Who has the bad boyfriend?',options:['Fary','Muny'],answer:0},
{q:'Who has the bad girlfriend?',options:['Fary','Muny'],answer:1},
{q:'Who is the mother in this friendship sometimes?',options:['Fary','Muny'],answer:0},
{q:'Who is the father sometimes?',options:['Fary','Muny'],answer:1}
];
export const guessMemory:Q[]=[
{q:'We pretended to be neighbours in the Instagram group. Which memory?',options:['The imaginary neighbours','The Hania files'],answer:0},
{q:'Who confirmed Fary was fine?',options:['Moon','The Instagram group'],answer:0}
];
export const matchPairs=['Hania','Moon','Chai','Rooftop','Chargori','Long call'];
export const verdict=(s:number,n:number)=>s===n?'Perfect. Suspiciously perfect.':s>=n/2?'Respectable. Friendship still intact.':'Interesting. Have you two met? (Do not answer that.)';