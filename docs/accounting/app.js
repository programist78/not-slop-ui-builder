const documentList = document.querySelector("#documents");
const exceptions = Array.from(documentList.querySelectorAll("[data-exception]"));
const progress = document.querySelector("#demo-progress");
const result = document.querySelector("#demo-result");

for (let number = 101; number <= 110; number += 1) {
  const match = document.createElement("div");
  match.className = "document document-matched";
  match.hidden = true;

  const reference = document.createElement("span");
  reference.className = "document-ref";
  reference.textContent = `Invoice #${number}`;

  const state = document.createElement("span");
  state.className = "document-category";
  state.textContent = "Fields match";

  match.append(reference, state);
  documentList.append(match);
}

for (const filter of document.querySelectorAll("input[name=document-filter]")) {
  filter.addEventListener("change", () => {
    const showAll = filter.value === "all";
    for (const match of documentList.querySelectorAll(".document-matched")) {
      match.hidden = !showAll;
    }
  });
}

function updateProgress() {
  let reviewed = 0;
  for (const exception of exceptions) {
    const choice = exception.querySelector("select").value;
    const label = exception.querySelector(".document-category");
    if (!label.dataset.issue) label.dataset.issue = label.textContent;
    label.textContent = choice ? `Reviewed · ${label.dataset.issue}` : label.dataset.issue;
    exception.classList.toggle("reviewed", Boolean(choice));
    if (choice) reviewed += 1;
  }
  progress.textContent = `${reviewed} of ${exceptions.length} reviewed`;
  result.hidden = reviewed !== exceptions.length;
}

for (const exception of exceptions) {
  exception.querySelector("select").addEventListener("change", updateProgress);
}

const form = document.querySelector("#brief-form");
const downloadStatus = document.querySelector("#download-status");

form.addEventListener("input", (event) => {
  event.target.setCustomValidity("");
  downloadStatus.textContent = "";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const inputs = [
    ["operation", "Workflow"],
    ["volume", "Approximate monthly volume"],
    ["registry", "Where the register is kept"],
  ];
  const answers = [];
  for (const [name, label] of inputs) {
    const input = form.elements.namedItem(name);
    const value = input.value.trim();
    if (!value) {
      input.setCustomValidity("Fill in this field.");
      input.reportValidity();
      return;
    }
    answers.push(`${label}: ${value}`);
  }
  const contents = ["Accounting workflow brief", "", ...answers, ""].join("\r\n");
  const file = new Blob(["\uFEFF", contents], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = "svereno-brief.txt";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  downloadStatus.textContent = "Brief ready. Check your downloads folder.";
});
