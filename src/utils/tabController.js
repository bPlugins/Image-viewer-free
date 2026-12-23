// Keeps one settings panel of this block open at a time. bpl-tools has the same
// helper, but it also takes over the panels of other blocks.
export const tabController = () => {
  setTimeout(() => {
    const buttons = document.querySelectorAll(".bpivbTabPanel .bPlPanelBody:not(.itemPanelBody) > h2 > button");

    function closeOthers() {
      this.removeEventListener("click", closeOthers);
      buttons.forEach((button) => {
        if (button !== this && "true" === button.getAttribute("aria-expanded")) {
          button.click();
        }
      });
      setTimeout(() => this.addEventListener("click", closeOthers), 500);
    }

    buttons.forEach((button) => button.addEventListener("click", closeOthers));
  }, 500);
};
