var text = prompt("matn yoz:").trim()

text = text.split(",")

var result = 0

for(var i = 0; i < text.length; i++){
    text[i] = text[i].trim()
if(text[i] !== ""){
    console.log(text[i]);
    result++
}
}

console.log(result + "ta so'z bor");