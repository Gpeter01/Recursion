export { mergeSort };

// This function right below this comment isn't to be exported, it has no error checks on it's own so it can't guarantee a safe sort/correct sort if unauthorised values are among the array input
// i.e the sort function right here
function sort(array = [], start, end) {
  if (end < start) throw new Error('The end is less than the start, an error has occurred');
  if (array[end] === array[start]) return [array[start]];

  const mid = Math.floor((start + end) / 2);
  const right = sort(array, start, mid);
  const left = sort(array, mid + 1, end);

  const sorted = [];
  let rightIndex = 0;
  let leftIndex = 0;

 for (let i = start; i <= end; i++) {
  if (!right[rightIndex] || !left[leftIndex]) {
    sorted.push(right[rightIndex++] ?? left[leftIndex++]);
    continue;
  }
  if (right[rightIndex] <= left[leftIndex]) {
    sorted.push(right[rightIndex++]);
  } else sorted.push(left[leftIndex++]);
 }

 return sorted;
}

function checkArrayValidity(array = []) {
  for (let i = 0; i < array.length; i++) {
    if (!Number.isFinite(array[i])) return false;
  }
  return true;
}

function mergeSort(array = []) {
  // This checks if the array is empty
  if (array.length === 0) return [];
  // This checks if the array is populated with only numbers
  if (!checkArrayValidity(array)) throw new Error('Enter an array of numbers');
  
  const end = array.length - 1;
  const start = 0;
  return sort(array, start, end);
}