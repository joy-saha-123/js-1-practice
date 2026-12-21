let examDays = Number(prompt("Exam er ar koto din baki?"));
let relationship = prompt("Tumi ki relationship e acho? (yes/no)");
let studyDone = prompt("Tomar pora ki shesh? (yes/no)");



if (examDays <= 3 && relationship == "yes" && studyDone == "no") {
    console.log("Samne exam faizlami na koira chup chap porte boy");
}
else if (examDays <= 3 && relationship == "yes" && studyDone == "yes") {
    console.log("Bujhllam tui sob paros result diley bujha jaibo");
}
else if (examDays <= 3 && relationship == "no" && studyDone == "yes") {
    console.log("Pora lekha kore je thela gari thele se");
}



else if (examDays > 3 && relationship == "yes" && studyDone == "no") {
    console.log("Tui khali pirit y kor tor porasona kora lagbo na");
}
else if (examDays > 3 && relationship == "no" && studyDone == "yes") {
    console.log("Alamin sir er prio student");
}
else if (examDays > 3 && relationship == "yes" && studyDone == "yes") {
    console.log("Porte boi somoy dekhte dekhte jaibo ga");
}



else {
    console.log("Tor poralekha o hoilo na prem o hoilo na");
}




