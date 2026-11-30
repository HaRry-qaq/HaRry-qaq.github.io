for (const paper of document.querySelectorAll(".paper-box")) {
  if (!navigator.clipboard?.writeText) break;

  const citation = paper.querySelector(".paper-citation");
  const copy = paper.querySelector(".copy-citation");
  const status = paper.querySelector(".citation-status");
  const bibtex = citation.querySelector("code").textContent;
  let resetLabel;

  citation.hidden = true;
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      clearTimeout(resetLabel);
      copy.textContent = "Copied";
      status.textContent = "BibTeX copied.";
      resetLabel = setTimeout(() => {
        copy.textContent = "Copy BibTeX";
        status.textContent = "";
      }, 2000);
    } catch {
      citation.hidden = false;
      citation.open = true;
      status.textContent = "Select the BibTeX text to copy it.";
    }
  });
}
