function totalFine( fare ){
if(typeof fare !== 'number' || fare <=0 ){
return 'Invalid'
}
    const serviceCharge = 30 ;
const payAmount =fare *20/100 ;
const fine = fare + payAmount + serviceCharge;
return  fine;
}