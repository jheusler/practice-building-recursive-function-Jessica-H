function reverseString(str) {
  // base case: empty string or single character, nothing to reverse
  if (str.length <= 1) {
    return str;
  }

  // recursive case: last character + reverse of the rest
  return str[str.length - 1] + reverseString(str.slice(0, -1));
}

// required test cases
console.log(reverseString("hello"));      // "olleh"
console.log(reverseString("recursion"));  // "noisrucer"
console.log(reverseString("a"));          // "a"
console.log(reverseString(""));           // ""

// extra test cases
console.log(reverseString("racecar"));    // "racecar"
console.log(reverseString("JavaScript")); // "tpircSavaJ"