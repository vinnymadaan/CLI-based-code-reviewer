
import readline from "readline";
import fs from "fs";
import path from "path";

// STEP-1
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});


rl.question("Which file do you want to review? ", (filePath) => {

    console.log("You entered:", filePath);
    listFiles(filePath)

    rl.close();

});

// STEP-2
function listFiles(pathToCheck){
    try {
    const stats = fs.statSync(pathToCheck);
    if (stats.isFile()) {
      console.log(`${pathToCheck} is a file.`);

    } else if (stats.isDirectory()) {
      console.log(`${pathToCheck} is a directory.`);
        const fileArray = findFilesInFolder(pathToCheck);
        console.log("Valid files:", fileArray)
        readFileContents(fileArray)

    } else {
      console.log(`${pathToCheck} is something else (e.g., a socket, FIFO, or block device).`);
    }

  } catch (error) {
    if (error.code === 'ENOENT') {
      console.error(`${pathToCheck} does not exist.`);
    } else {
      console.error(`An error occurred: ${error.message}`);
    }
  }
}



function findFilesInFolder(pathToCheck) {
            try{
                const files =fs.readdirSync(pathToCheck)

                let validFiles = [];

                for(const file of files){
                    if(file === "node_modules" ||
                        file === ".env" ||
                        file === ".git"){
                        continue
                    }else{
                        const fullPath = path.join(pathToCheck, file)
                        validFiles.push(fullPath)
                    }
                }
                return validFiles;
                
            }
            catch(error){
                console.log(error);
                
            }
        }


// STEP-3

function readFileContents(filesArray){
    for(const file of filesArray){
        const content = fs.readFileSync(file, "utf-8")
        console.log(content);
        
    }
}


 