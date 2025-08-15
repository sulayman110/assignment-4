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

const array = isSame([1, 2, 3] , [1 , 2 , 3]
);
console.log(array)