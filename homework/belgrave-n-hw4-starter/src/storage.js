const storeName = "nob6010-park-storage";

const loadJSONFromLocalStorage = () => {
  const string = localStorage.getItem(storeName);
  let json;
  try{
    json = JSON.parse(string);
    if(!json) throw new Error("json is null!");
  }catch(error){
    console.log(`ERROR: ${error} with string: ${string}`);
    json = {};
  }
  return json;
};

// key:value will be added to the JSON and saved to localStorage
const write = (key, value) => {
  const json = loadJSONFromLocalStorage();
  json[key] = value;
  localStorage.setItem(storeName, JSON.stringify(json));
  console.log(`wrote ${value} to array ${key}`);
};

// the value of `key` will be returned from localStorage
const read = (key) => {
  const json = loadJSONFromLocalStorage();
  console.log(`Calling readFromLocalStorage(${key}) with value=${json[key]}`);
  return json[key];
}

const remove = (key, value) =>{
    const json = loadJSONFromLocalStorage();
    json[key].pop(value);

}

const clear = () =>{
    localStorage.clear(key);
}

export { read, write, clear }