function  onlyCharacter(str) {
   if(typeof str !== 'string'){
    return 'Invalid'
   }
    const noSpees = str.split(' ').join('');
   const character =noSpees.toUpperCase();
   return character ;
}



const stringSiz = onlyCharacter();
console.log(stringSiz)



