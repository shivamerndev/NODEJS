let fs = require("fs");

fs.readdir("jojo", { withFileTypes: true }, function (err, files) { // file type 1 = file, type 2 = folder.
  if (err) return console.log(err);
  console.log(files);
});
