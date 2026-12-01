//Звадання 1
{
    const input = prompt("Введіть ціле число:");
    if (!input) {
        console.log("Ви скасували введення.");
    } else if (input.trim() === "") {
        console.log("Ви не ввели число.");
    } else {
        const num = Number(input);

        if (Number.isNaN(num) || !Number.isInteger(num)) {
            console.log("Введене значення не є цілим числом.");
        } else if (num % 2 === 0) {
            console.log(`Число ${num} парне`);
        } else {
            console.log(`Число ${num} непарне`);
        }
    }
}

//Завдання 2
{
    const input = prompt("Введіть число:");
    if (input === null) {
        console.log("Ви скасували введення.");
    } else if (input.trim() === "") {
        console.log("Ви не ввели число.");
    } else {
        const num = Number(input);

        if (num === 0) {
            console.log("Це нуль");
        } else if (num > 0) {
            console.log(`Число ${num} дотатнє`);
        } else {
            console.log(`Число ${num} від'ємне`);
        }
    }
}

//Завдання 3
{
    const input1 = prompt("Введіть число:");
    const input2 = prompt("Введіть число:");
    if (input1 === null || input2 === null) {
        console.log("Ви скасували введення.");
    } else if (input1.trim() === "" || input2.trim() === "") {
        console.log("Ви не ввели число.");
    } else {
        const num1 = Number(input1);
        const num2 = Number(input2);

        if (num1 > num2) {
            console.log(`Більше число: ${num1}`);
        } else if (num1 < num2) {
            console.log(`Більше число: ${num2}`);
        } else {
            console.log("Числа рівні");
        }
    }
}

//Завдання 4
{
    const input = prompt("Введіть число:");
    if (input === null) {
        console.log("Ви скасували введення.");
    } else {
        const num = Number(input);

        if (num === 1 && num < 4) {
            console.log("Початковий рівень");
        } else if (num > 3 && num < 7) {
            console.log("Середній рівень");
        } else if (num > 6 && num < 10) {
            console.log("Достатній рівень");
        }else if (num > 9 && num < 13) {
            console.log("Високий рівень");
        }else {
            console.log("Оцінка має бути цілим числом від 1 до 12");
        }
    }
}