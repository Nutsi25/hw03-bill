//ეს პროგრამა ანაწილებს რესტორნის ანგარიშს და შედეგს ბეჭდავ
//ანგარიში ტექსტად
const billText = "100";
const friends = 3;
const wallet = 150;
//ტექსტის რიცხვად გადაქცევა
const bill = Number(billText);
console.log(`Bill as number: ${bill}`);
console.log(`typeof bill: ${typeof bill}`);
//განაწილება
const remainder = bill % friends;
const share = (bill - remainder) / friends;
console.log(`Remainder: ${remainder}`);
console.log(`each  share: ${share}`);
//მეგობრების რაოდენობა ლუწია თუ კენტი
const isEven = friends % 2 === 0;
console.log (`Even number of friends: ${isEven}`);
//საფულეში საკმარისი თანხა არის თუ არა
const canPay = wallet <= bill && bill >0 ;
console.log(`Can pay: ${canPay}`);
console.log(Number("ten"));