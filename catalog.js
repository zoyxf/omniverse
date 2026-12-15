// Rounded educational seed values: NASA planetary fact sheets, not a live ephemeris.
export const AU=149597870.7;
export const bodies=[
['Sun',696340,0,0,0,'#ffbd54',0],['Mercury',2439.7,.387,87.969,.206,'#9b9289',.2],['Venus',6051.8,.723,224.701,.007,'#d5a96a',1],['Earth',6371,1,365.256,.017,'#428acb',2],['Mars',3389.5,1.524,686.98,.093,'#c05b37',3],['Jupiter',69911,5.203,4332.59,.049,'#c5a589',4],['Saturn',58232,9.537,10759,.057,'#d9c18c',5],['Uranus',25362,19.19,30688,.046,'#8cd4df',1.8],['Neptune',24622,30.07,60182,.011,'#456cdd',2.8],['Ceres',470,2.77,1680,.076,'#aaa49c',.8],['Pluto',1188.3,39.48,90560,.249,'#b6a18b',4.4],['Haumea',780,43.1,103774,.19,'#ddd5c8',3.2],['Makemake',715,45.7,112897,.16,'#ad7760',1.4],['Eris',1163,67.8,203830,.44,'#e0d8ce',5.2]
].map(([name,radius,a,period,e,color,phase])=>({name,radius,a,period,e,color,phase,id:name.toLowerCase(),parent:name==='Sun'?null:'sun'}));
export function orbit(b,days){if(!b.period)return [0,0,0];let M=(days/b.period*2*Math.PI+b.phase)%(2*Math.PI),E=M;for(let i=0;i<12;i++)E-=(E-b.e*Math.sin(E)-M)/(1-b.e*Math.cos(E));return [b.a*(Math.cos(E)-b.e),0,b.a*Math.sqrt(1-b.e*b.e)*Math.sin(E)];}
