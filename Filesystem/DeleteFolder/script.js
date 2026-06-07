let fs = require("fs");

fs.rmdir("jojo",{ recursive : true}, function (err) { // recursive se filled(inside other folders/files) folders delete hoga.
  if (err) return console.log(err);
  console.log(deleted);
});
