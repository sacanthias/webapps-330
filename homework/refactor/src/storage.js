const loadLocal = (ref) => {
  const string = localStorage.getItem(ref);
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

const writeLocal = (key, value, ref) => {
  console.log(`wrote (${key},${value}) to local storage`);
  const json = loadLocal(ref);
  json[key] = value;
  localStorage.setItem(ref, JSON.stringify(json));
};

const readLocal = (key) => {
  const json = loadLocal(ref);
  console.log(`read (${key}) with value=${json[key]}`);
  return json[key];
}

export {writeLocal, readLocal}