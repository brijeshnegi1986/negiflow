import { NavigationBar } from "./NavigationBar";
import { buildSolutionsMenu } from "@/lib/nav-menu";

/** The site header. A server component, so the Solutions menu is built
 * from the catalogue here and only the slim menu data reaches the browser. */
export function Navigation() {
  return <NavigationBar menu={buildSolutionsMenu()} />;
}
