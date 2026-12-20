import { afterEach, describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";
import { HashScroll } from "./HashScroll";

vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

afterEach(() => {
  document.body.innerHTML = "";
});

describe("HashScroll", () => {
  it("ignores a link with a malformed hash instead of throwing", () => {
    render(<HashScroll />);
    const link = document.createElement("a");
    link.href = "#%E0";
    document.body.appendChild(link);

    const errors: unknown[] = [];
    const onError = (e: ErrorEvent) => errors.push(e.error);
    window.addEventListener("error", onError);
    link.click();
    window.removeEventListener("error", onError);

    expect(errors).toEqual([]);
  });
});
