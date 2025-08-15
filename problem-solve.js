//Problem-01 : Train TT's Fine Calculator 

function totalFine( fare ){
if(typeof fare !== 'number' || fare <=0 ){
return 'Invalid'
}
    const serviceCharge = 30 ;
const payAmount =fare *20/100 ;
const fine = fare + payAmount + serviceCharge;
return  fine;
}

// Problem-02 : Clean & Capitalize Characters
function  onlyCharacter(str) {
   if(typeof str !== 'string'){
    return 'Invalid'
   }
    const noSpees = str.split(' ').join('');
   const character =noSpees.toUpperCase();
   return character ;
}

// Problem-03 : FIFA Best Team Award 
function  bestTeam( player1, player2 ) {
if(typeof player1 !== "object" || typeof player2 !== "object"){
    return  "Invalid" 
}
    num1=player1.foul + player1.cardY + player1.cardR;
    num2=player2.foul + player2.cardY + player2.cardR; 
    if(num1 < num2){
        return player1.name;
    }
    else if (num1 === num2){
        return 'tie'
    }
    else{return player2.name}
}


// Problem-04: Same Same But Different  
function  isSame(arr1 , arr2 ) {
 if( Array.isArray(arr1)===false || Array.isArray(arr2)=== false){
  return 'invalid'
 }

 if(arr1.length === arr2.length &&
       arr1.every(value => arr2.includes(value))){
        return true;
    }
    else{return false}
}

// Problem-05: Exam Result Report Generator

function  resultReport( marks ) {
    if(Array.isArray(marks)===false ){
        return 'invalid'
    }
    let total = 0;
    let pass = 0;
    let fail = 0 ;
    for( let mark of marks){
    total = total + mark;
        
        if(mark >= 40){
            pass++;
        }
        else{fail++}
    }
    let avrScore = total/marks.length;
    let  finalScore = Math.round(avrScore);
    return{
        finalScore:finalScore,
        pass : pass ,
        fail :fail 
    };
}

