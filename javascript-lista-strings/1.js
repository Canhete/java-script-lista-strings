/* 10 Basic String Method Exercises (no functions)

    Given const s = "  Hello World  ", remove leading/trailing spaces and print the result.
    From const s = "JavaScript", print the first 4 characters.
    From const s = "JavaScript", print "Script".
    Check if "email" includes "@" on const email = "user@example.com".
    Check if "https://example.com" starts with "https".
    Check if "report.pdf" ends with ".pdf".
    Find the index of "a" in "banana" using indexOf(); also find the last "a".
    Convert "hello" to uppercase and "WORLD" to lowercase.
    Replace "cats" with "dogs" in "I like cats".
    Split "a,b,c,d" by comma and print the resulting array.
*/

console.log("\tAlgoritmos com strings");

const s = " Hello World ";
console.log(s.trim()); // Remover espaços do início e fim

const js = "JavaScript";
console.log(js.slice(0, 4)); // Imprimir 4 primeiros caracteres

console.log(js.substring(6, 10)); // Imprimir "Script"

const email = "user@example.com";
if (email.includes("@")) {
  // Condicional, verifica se a string inclui @
  console.log(email + " includes @");
} else console.log(email + " doesn't includes @");

const link = "https://example.com";
if (link.startsWith("https")) {
  // Verifica se a string começa exatamente com https
  console.log(link + " starts with https");
} else console.log(link + " doesn't starts with https");

const pdf = "report.pdf";
if (pdf.endsWith(".pdf")) {
  // Verifica se a string termina exatamente com .pdf
  console.log(pdf + " ends with .pdf");
} else console.log(pdf + " doesn't ends with .pdf");

const banana = "banana";
console.log("First a[index]: " + banana.indexOf("a")); // Index da primeira ocorrência de a
console.log("Last a[index]: " + banana.lastIndexOf("a")); // Index da última ocorrência de a

const hello = "hello",
  WORLD = "WORLD";
console.log(hello.toUpperCase()); // Converte para maiúsculas
console.log(WORLD.toLowerCase()); // Converte para minúsculas

let cats = "I like cats";
console.log(cats.replace("cats", "dogs")); // Muda cats para dogs

let abcd = "a,b,c,d";
console.log(abcd.split(",")); // Separa a string de acordo com o separador, no caso o separador é ,

/*
10 Basic Function Exercises (use string methods inside your functions)

    firstChar(str) → return the first character.
    lastChar(str) → return the last character using at(-1).
    isEmail(str) → return true/false if str includes "@" and ".".
    startsWithHttp(url) → return true/false if url starts with "http".
    maskEmail(email) → return the email with everything before the first 3 chars replaced by "*".
    toTitle(word) → return the word with the first letter uppercase and the rest lowercase (toUpperCase(), toLowerCase(), slice()).
    trimAndCount(str) → trim spaces and return the character count.
    repeatWord(word, n) → return the word repeated n times.
    swapWords(a, b) → return a single string "b a" using concatenation.
    replaceAllSpaces(str) → replace all spaces with "-".
*/

console.log("\tFunções com strings");

function firstChar(str) {
  return console.log(str.charAt(0)); // Retorna o caractere de index 0 (começo da string)
}

function lastChar(str) {
  var size = str.length; // Obtenção do tamanho da string
  return console.log(str.charAt(size - 1)); // Como o último index da string é usado para marcar o fim da string, pegamos um index antes dele ou seja -1
}

function isEmail(str) {
  if (str.includes("@") && str.includes(".")) {
  }
}

firstChar("banana");
lastChar("banana");

/*
10 Basic Function Exercises (using 2 string methods inside each)

    normalizeName(str) → trim spaces and convert the result to lowercase (trim(), toLowerCase()).
    yellName(str) → trim spaces and convert the result to uppercase (trim(), toUpperCase()).
    isSecureUrl(url) → check if the string starts with "https" and ends with ".com" (startsWith(), endsWith()).
    maskedPhone(phone) → take the last 4 digits using slice() and concatenate with "****" (slice(), +).
    shortPreview(text) → trim spaces, then return only the first 10 characters (trim(), slice()).
    formatSentence(sentence) → convert the first letter to uppercase and the rest to lowercase (toUpperCase(), toLowerCase(), slice()).
    hasDomain(email) → check if the string includes "@" and ends with ".com" (includes(), endsWith()).
    repeatTrimmed(word, n) → trim spaces from the word and then repeat it n times (trim(), repeat()).
    findWord(sentence, word) → check if the sentence includes the word and return the index where it starts (includes(), indexOf()).
    replaceAndUppercase(str) → replace all spaces with "-" and then convert the result to uppercase (replaceAll(), toUpperCase()).
 */
