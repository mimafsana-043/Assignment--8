const getStoreApp = () =>{
    const storeAppSTR = localStorage.getItem("readList");

    if(storeAppSTR){
        const storeAppData = JSON.parse(storeAppSTR);
        return storeAppData;
    }else{
        return [];
    }

}




const addStoreDB = (id) =>{
const storeAppData = getStoreApp();
if(storeAppData.includes(id)){
    alert("Already Exists");
}else{
    storeAppData.push(id);
   
    const data = JSON.stringify(storeAppData);
    localStorage.setItem("readList", data);
}
}
export { addStoreDB };
