let BTNs = [
  document.getElementById("shedule-btn"),
  document.getElementById("setup-btn"),
  document.getElementById("interNet-btn"),
];

let ListWindows = [
  document.getElementById("list-subjects"),
  document.getElementById("setup"),
  document.getElementById("internet"),
];

// let a = document.getElementById();
// a.addEventListener("click", () => {});

for (let i = 0; i < BTNs.length; i++) {
  BTNs[i].addEventListener("click", () => {
    for (let j = 0; j < ListWindows.length; j++) {
      ListWindows[j].classList.add("hidden");
    }
    ListWindows[i].classList.remove("hidden");
  });
}
