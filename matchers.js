export function matchOne(pattern, text) {
    if(!pattern) return true; //mengecek bila text sama dengan pattern, jika pattern kosong berarti tidak ada pengecekan
    if(!text) return false; //tidak berguna jika tidak ada text, tidak ada yang bisa dicek, pasti tidak sama dengan pattern
    if(pattern === ".") return true; //jika . maka semua char bisa match
    return pattern === text;
}


/*
function match akan bekerja secara reqursive, matchOne akan dipanggil untuk mengecek char index pertama satu persatu, lalu match dipanggil lagi untuk memotong char sekarang untuk berikut nya mengecek char ke 2 yang sudah menjadi char index ke 1, contoh nya:
match("a.c", "abc") -> akan dicek pada matchOne("a", "a") = true, lalu match(".c", "bc") akan slice index pertama
match(".c", "bc") -> akan dicek pada matchOne(".", "b") = true karena "." bisa cocok dengan char apa saja, lalu match("c", "c");
match("c", "c") -> akan dicek pada matchOne("c", "c") = true, lalu match akan splice lagi
jika pattern kosong maka semua char sama return true
*/
export function match(pattern, text) {
    if (pattern === "") {
        return true;
    } else if (pattern === "?" && text === "") {
        return true
    } else if (pattern[1] === "?") {
        return matchQuestion(pattern, text);
    } else if (pattern[1] === "*") {
        return matchStar(pattern, text);
    } else {
        return (
            matchOne(pattern[0], text[0]) && match(pattern.slice(1), text.slice(1))
        );
    }
}


export function search(pattern, text) {
    if (pattern[0] === "^") {
        return match(pattern.slice(1), text);
    } else {
        return match(".*" + pattern, text);
    }
}

export function matchQuestion(pattern, text) {
    return (
        (matchOne(pattern[0], text[0]) && match(pattern.slice(2), text.slice(1))) || match(pattern.slice(2), text)
    );
}

export function matchStar(pattern, text) {
    return (
        (matchOne(pattern[0], text[0]) && match(pattern, text.slice(1))) || match(pattern.slice(2), text)
    );
}