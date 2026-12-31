// The result line both layouts share.

const resultEl = document.querySelector("[data-result]");
const wrapperEl = document.querySelector(".screen-result-wrapper");
const tooltipEl = document.querySelector("[data-result-tooltip]");

// Smaller than this is hard to read: the line is cut at its end, with an
// ellipsis, and the tooltip holds the whole number.
const SMALLEST_PX = 16;

const fit = () => {
  resultEl.style.fontSize = "";
  const room = resultEl.clientWidth;
  const needed = resultEl.scrollWidth;
  if (needed > room) {
    const normal = parseFloat(getComputedStyle(resultEl).fontSize);
    const size = Math.floor((normal * room) / needed);
    resultEl.style.fontSize = `${Math.max(size, SMALLEST_PX)}px`;
  }
  wrapperEl.classList.toggle(
    "screen-result-wrapper--tooltip",
    resultEl.scrollWidth > resultEl.clientWidth,
  );
};

/** Show `text`, in smaller digits when it is wider than the screen. */
export const showResult = (text) => {
  resultEl.textContent = text;
  tooltipEl.textContent = text;
  fit();
};

// The text size of Preferences changes the height of the line, and a line that
// was hidden behind Preferences has no width to fit to until it is back.
new ResizeObserver(fit).observe(resultEl);
document.fonts.addEventListener("loadingdone", fit);
