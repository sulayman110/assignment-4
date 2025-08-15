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
