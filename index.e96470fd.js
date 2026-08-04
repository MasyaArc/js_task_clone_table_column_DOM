for(var e=document.querySelector("table").rows,t=0;t<e.length;t++){var n=e[t].cells[1].textContent,l=e[t].cells[e[t].cells.length-1];if(0===t||t===e.length-1){var o=document.createElement("th");o.textContent=n,l.before(o);continue}var r=document.createElement("td");r.textContent=n,l.before(r)}
//# sourceMappingURL=index.e96470fd.js.map
