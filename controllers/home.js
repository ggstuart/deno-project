import { render } from "../tools/render.js";
import { homeView } from "../views/home.js";
import { getLists } from "../models/lists.js";

export function homeController() {
    const lists = getLists();
    return render(homeView, lists);
}