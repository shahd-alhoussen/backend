const yargs = require("yargs/yargs")(process.argv.slice(2));
const DATA = require("./DATA"); 
const { type } = require("os")

yargs.command({
    command: "add",
    describe: "add info of person",
    builder: {
        id: {
            describe: "id ",
            demandOption: true,
            type: "number"
        },
        fname: {
            describe: " first name",
            demandOption: true,
            type: "string"
        },
        lname: {
            describe: " last name",
            demandOption: true,
            type: "string"
        },
        city: {
            describe: "city ",
            demandOption: true,
            type: "string"
        },
        age: {
            describe: "age of person",
            demandOption: true,
            type: "number"
        }
    },
    handler: (x) => {
        DATA.addPerson(x.id, x.fname, x.lname, x.city, x.age);
    }
});










yargs.command({
    command: "delete",
    describe: "delete person",
    builder: {
        id: {
            describe: "id",
            demandOption: true,
            type: "number"
        }
    },
    handler: (x) => {
        DATA.deleteData(x.id);
    }
});




  yargs.command ({
      command : "read",
      describe : "to read an item",
      builder : {
         id : {
            describe : "this is id desc in read command ",
            demandOption : true,
            type: "string"
         }
      },
      handler: (x) => {
        DATA.readData(x.id)
      }

   })


    yargs.command ({
      command : "fullName",
      describe : "fullName",
      builder : {
         id : {
            describe : "fullName",
            demandOption : false,
            type: "string"
         }
      },
      handler: (x) => {
        DATA.fullName();
      }

   })


 yargs.command ({
      command : "deleteAll",
      describe : "deleteAll",
      builder : {
         id : {
            describe : "deleteAll ",
            demandOption : false,
            type: "boolean"
         }
      },
      handler: (x) => {
        DATA.deleteAll();
      }

   })  

yargs.command({
    command: "list",
    describe: "list",
    handler: () => {
        DATA.listData();
    }
})

yargs.parse();