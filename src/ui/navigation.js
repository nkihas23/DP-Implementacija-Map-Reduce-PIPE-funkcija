import { groupBy } from "../functional/groupBy";

export function createNavigation(container, analyses, onSelect){
  const groups = [
    {
      title: "Temeljne funkcije",
      keys: ["map", "reduce", "pipe"]
    },
    {
      title: "Izvedene funkcije",
      keys: ["filter", "groupBy"]
    },
    {
      title: "NBA analize",
      keys: ["classification", "hidden", "defense"]
    }
  ];

  const buttons = new Map();

  container.replaceChildren();

  for(const group of groups){
    const section = document.createElement("section")
    section.className = "mb-6"

    const heading = document.createElement("h2")
    heading.className = "mb-2 px-4 text-xs uppercase tracking-widest text-zinc-500"
    heading.textContent = group.title

    section.append(heading)

    for(const key of group.keys){
      const button = document.createElement("button")

      button.type = "button"
      button.className = "nav-button"
      button.textContent = analyses[key].title

      button.addEventListener("click", () => onSelect(key))

      buttons.set(key, button)
      section.append(button)
    }

    container.append(section)
  }

  return{
    setActive(key){
      for(const [buttonKey, button] of buttons){
        if(buttonKey === key){
          button.setAttribute("aria-current", "page")
        }else{
          button.removeAttribute("aria-current")
        }
      }
    }
  }
}