/*
Daily Tarot Widget
version 1.0
Based on Fortune Widget by luetage → https://github.com/luetage/vivaldi_modding/tree/master/fortune-widget
———————— *** ————————
*/

"use strict";

function typ(x) {
    const bold = /(?<!\*)\*\*(\w)([^*]*?\w)?\*\*(?!\*)/g;
    const italic = /(?<!\*)\*(\w)([^*]*?\w)?\*(?!\*)/g;
    x = x.replace(bold, "<strong>$1$2</strong>");
    x = x.replace(italic, "<em>$1$2</em>");
    x = x.replace(/---/g, "\u2014");
    x = x.replace(/--/g, "\u2013");
    x = x.replace(/(\d)-(\d)/g, "$1\u2013$2");
    x = x.replace(/(\w)-(\w)/g, "$1\u2010$2");
    x = x.replace(/ - /g, " \u2013 ");
    x = x.replace(/\n\n/g, "<br>");
    return x;
}

function draw_tarot(el) {
    const today = new Date().toDateString();

    const savedDate = localStorage.getItem("tarot_date");
    let savedIndex = localStorage.getItem("tarot_index");

    let index;

    if (savedDate === today && savedIndex !== null) {
        index = parseInt(savedIndex, 10);
    } else {
        index = Math.floor(Math.random() * data.length);
        localStorage.setItem("tarot_date", today);
        localStorage.setItem("tarot_index", index);
    }

    const rnd = data[index];
    const tarot = rnd.author
        ? `${typ(rnd.quote)}<br>\u2015\u202f${typ(rnd.author)}`
        : typ(rnd.quote);

    el.innerHTML = tarot;
}

draw_tarot(document.getElementById("text"));
