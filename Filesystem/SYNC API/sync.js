let fs = require('fs');

fs.writeFileSync('hey.txt','whatever')   // isme callbacks nahi hota kyunki ye sync hai and blocking natured hai...

console.log('mai 3 line ke baad hi chalega');
