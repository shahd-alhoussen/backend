const fs = require('fs');

const FILE_NAME = "data.json";

const addPerson = (id, fname, lname, city, age) => {
    const allData = loadInfo();


  
       const duplicatedData = allData.filter((obj) =>{
          return  obj.id === id 
       })
     if (duplicatedData.length == 0  ){

    allData.push({
        id: id,
        fname: fname,
        lname: lname,
        city: city,
        age: age
    })
       savealldata(allData)
      } else {
        console.log("ERROR DUPLICATED DATA")
      }
  }




const loadInfo = () => {
    try {
        const dataJson = fs.readFileSync(FILE_NAME).toString();
        return JSON.parse(dataJson);
    } catch (e) {
        return [];
    }
}



const savealldata = (allData) => {
    const saveallDataJson = JSON.stringify(allData, null, 2); 
    fs.writeFileSync("data.json", saveallDataJson);
}






const deleteData = (id) => {
    const allData = loadInfo();
      const dataTokeep = allData.filter((obj) => {
          return obj.id !== id
       })


        savealldata(dataTokeep);
       
    }





const deleteAll = () => {
    savealldata([]);
  
};





const readData = (id) => {
    const allData = loadInfo();
    const itemNeeded = allData.find((obj) => {
           return  obj.id == id 
        })

    if (itemNeeded) {
        console.log(itemNeeded);
        
    } else {
        console.log("ID NEEDED NOT FOUND");
    }
}




 const fullName = () => {
             const  allData = loadInfo()

              allData.forEach((obj) => {
                console.log( obj.fname, obj.lname , obj.city)
              })

          }


           const listData = () => {
             const  allData = loadInfo()

              allData.forEach((obj) => {
                console.log(obj.id, obj.fname, obj.lname , obj.city , obj.age)
              })

          }
module.exports = {
    addPerson,
    deleteData,
    deleteAll,
    readData,
    listData,
    fullName
};