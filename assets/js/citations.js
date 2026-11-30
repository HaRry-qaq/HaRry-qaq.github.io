for (const citation of document.querySelectorAll(".paper-citation")) {
  if (!navigator.clipboard?.writeText) break;

  const copy = citation.querySelector(".copy-citation");
  const status = citation.querySelector(".citation-status");
  const bibtex = citation.querySelector("code").textContent;

  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(bibtex);
      status.textContent = "Copied.";
    } catch {
      status.textContent = "Select the BibTeX text to copy it.";
    }
  });
}
