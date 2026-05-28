let maxAbs = null;

while (true) {
    let input = prompt("Введите число. Если хотите завершить, введите stop:");
    
    if (input === "stop") {
        break;
    }
    
    let number = Number(input);
    
    if (isNaN(number)) {
        continue;
    }
    
    if (maxAbs === null || Math.abs(number) > Math.abs(maxAbs)) {
        maxAbs = number;
    }
}

if (maxAbs !== null) {
    alert(maxAbs);
}