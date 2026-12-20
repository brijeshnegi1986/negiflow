import { createRef } from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TurnstileWidget, type TurnstileHandle } from "./TurnstileWidget";

type RenderOptions = {
  sitekey: string;
  action?: string;
  callback?: (t: string) => void;
  "error-callback"?: () => void;
};

function installTurnstile() {
  let options: RenderOptions | undefined;
  const api = {
    render: vi.fn((_el: HTMLElement, o: RenderOptions) => {
      options = o;
      return "widget-1";
    }),
    reset: vi.fn(),
    remove: vi.fn(),
  };
  window.turnstile = api;
  return { api, options: () => options! };
}

afterEach(() => {
  delete window.turnstile;
});

describe("TurnstileWidget", () => {
  it("renders with the site key and the shared action, and reports the token", async () => {
    const { api, options } = installTurnstile();
    const onToken = vi.fn();
    render(<TurnstileWidget siteKey="site-key" onToken={onToken} />);

    await waitFor(() => expect(api.render).toHaveBeenCalled());
    expect(options()).toMatchObject({ sitekey: "site-key", action: "contact" });
    act(() => options().callback!("abc"));
    expect(onToken).toHaveBeenCalledWith("abc");
  });

  it("clears the token and resets the challenge on reset()", async () => {
    const { api } = installTurnstile();
    const onToken = vi.fn();
    const ref = createRef<TurnstileHandle>();
    render(<TurnstileWidget ref={ref} siteKey="site-key" onToken={onToken} />);
    await waitFor(() => expect(api.render).toHaveBeenCalled());

    act(() => ref.current!.reset());
    expect(onToken).toHaveBeenLastCalledWith(null);
    expect(api.reset).toHaveBeenCalledWith("widget-1");
  });

  it("says verification is unavailable when there is no site key", () => {
    render(<TurnstileWidget siteKey="" onToken={vi.fn()} />);
    expect(screen.getByText(/Verification is unavailable/)).toBeInTheDocument();
  });

  it("says verification is unavailable when the challenge errors", async () => {
    const { api, options } = installTurnstile();
    const onToken = vi.fn();
    render(<TurnstileWidget siteKey="site-key" onToken={onToken} />);
    await waitFor(() => expect(api.render).toHaveBeenCalled());

    act(() => options()["error-callback"]!());
    expect(onToken).toHaveBeenLastCalledWith(null);
    expect(screen.getByText(/Verification is unavailable/)).toBeInTheDocument();
  });
});
