// Changes one value deep inside an object WITHOUT modifying the original
// (React needs a new object to re-render).
// Example: setIn(config, ['style', 'title', 'size'], 20)
export function setIn(obj, path, value) {
  const [key, ...rest] = path;
  const copy = Array.isArray(obj) ? [...obj] : { ...obj };
  if (rest.length === 0) {
    copy[key] = value; // reached the last key, set the value
  } else {
    copy[key] = setIn(obj[key], rest, value); // go one level deeper
  }
  return copy;
}
