export function createViewSwitcher(container){
  const buttons = container.querySelectorAll("button[data-view]");
  const viewNames = ["results", "code", "steps"];

  function show(view){
    for(const name of viewNames){
      const panel = document.getElementById(`${name}-panel`);
      panel.hidden = name !== view;
    }

    for(const button of buttons){
      button.setAttribute("aria-pressed", String(button.dataset.view === view))
    }
  }

  for(const button of buttons){
    button.addEventListener("click", () => {
      show(button.dataset.view)
    })
  }

  return {show}
}