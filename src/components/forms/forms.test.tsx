import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { forwardRef, useEffect, useImperativeHandle } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryForm } from "../EnquiryForm";
import { DiscoveryForm } from "../DiscoveryForm";

// The real widget loads Cloudflare's script. Here it solves at once, and
// counts resets so the tests can check a failed attempt asks for a new token.
const resets = vi.fn();
vi.mock("../TurnstileWidget", () => ({
  TurnstileWidget: forwardRef<{ reset: () => void }, { onToken: (t: string | null) => void }>(function MockTurnstile(
    { onToken },
    ref,
  ) {
    useImperativeHandle(ref, () => ({
      reset() {
        resets();
        onToken(null);
        // A fresh challenge solves again on the next tick.
        setTimeout(() => onToken("token-2"), 0);
      },
    }));
    useEffect(() => onToken("token-1"), [onToken]);
    return null;
  }),
}));

const fetchMock = vi.fn();

function respond(status: number, body: unknown) {
  fetchMock.mockResolvedValueOnce({ ok: status < 400, status, json: async () => body });
}

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

async function fillEnquiry() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText("Name"), "Alex");
  await user.type(screen.getByLabelText("Business name"), "Harbour Physio");
  await user.type(screen.getByLabelText("Email"), "alex@example.com");
  await user.type(screen.getByLabelText("What would you like it to do?"), "Reply to booking emails");
  return user;
}

function renderEnquiry() {
  render(
    <EnquiryForm intent="enquiry" automation="Lead Follow-up" options={["Lead Follow-up", "Missed Call Text-Back"]} />,
  );
}

describe("EnquiryForm", () => {
  it("posts the answers with the Turnstile token and shows the confirmation", async () => {
    respond(200, { ok: true });
    renderEnquiry();
    const user = await fillEnquiry();
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    expect(await screen.findByRole("status")).toHaveTextContent("We’ve got your enquiry about Lead Follow-up");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/enquiry");
    expect(JSON.parse(init.body)).toMatchObject({
      name: "Alex",
      email: "alex@example.com",
      automation: "Lead Follow-up",
      intent: "enquiry",
      turnstileToken: "token-1",
    });
  });

  it("shows a server field error beside that field, focuses it, and resets Turnstile", async () => {
    respond(400, { ok: false, error: "Please check this field and try again.", field: "email" });
    renderEnquiry();
    const user = await fillEnquiry();
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    const email = screen.getByLabelText("Email");
    await waitFor(() => expect(email).toHaveFocus());
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAccessibleDescription(/valid email address/);
    expect(resets).toHaveBeenCalledTimes(1);
    // The message is beside the field, without the generic email fallback.
    expect(screen.getByRole("alert")).not.toHaveTextContent("You can also email");
  });

  it("explains a server error and offers the email address instead", async () => {
    respond(502, { ok: false, error: "Failed to send message." });
    renderEnquiry();
    const user = await fillEnquiry();
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Our form isn’t working right now");
    expect(alert).toHaveTextContent("hello@negiflow.com");
    expect(resets).toHaveBeenCalled();
  });

  it("passes on the rate-limit message", async () => {
    respond(429, { ok: false, error: "Too many attempts. Please wait a few minutes and try again." });
    renderEnquiry();
    const user = await fillEnquiry();
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Too many attempts");
  });

  it("handles a network failure and lets the visitor try again with a new token", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("Failed to fetch"));
    respond(200, { ok: true });
    renderEnquiry();
    const user = await fillEnquiry();
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("couldn’t reach our server");

    await act(() => new Promise((r) => setTimeout(r, 0)));
    await user.click(screen.getByRole("button", { name: "Send enquiry" }));
    expect(await screen.findByRole("status")).toBeInTheDocument();
    expect(JSON.parse(fetchMock.mock.calls[1][1].body).turnstileToken).toBe("token-2");
  });
});

describe("DiscoveryForm", () => {
  function renderDiscovery() {
    render(<DiscoveryForm interestOptions={["Lead Follow-up"]} />);
    const set = (label: string | RegExp, value: string) =>
      fireEvent.change(screen.getByLabelText(label), { target: { value } });
    set("Name", "Alex");
    set("Business name", "Harbour Physio");
    set("Work email", "alex@example.com");
    set("What does your business do?", "Physio clinic");
    set("What process would you like to automate?", "Booking emails");
    set(/How is it handled today/, "By hand");
    set("How often does it happen?", "Daily");
    set(/People involved/, "Just me");
    set(/Interested in/, "Lead Follow-up");
  }

  it("sends the workflow and shows the confirmation", async () => {
    respond(200, { ok: true });
    renderDiscovery();
    fireEvent.submit(screen.getByRole("button", { name: "Show Me What Could Be Automated" }).closest("form")!);

    expect(await screen.findByRole("status")).toHaveTextContent("We’ve got your workflow");
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("/api/discovery");
    expect(JSON.parse(init.body)).toMatchObject({
      interest: "Lead Follow-up",
      frequency: "Daily",
      turnstileToken: "token-1",
    });
  });

  it("points at the interest field when the server rejects it", async () => {
    respond(400, { ok: false, error: "Please check this field and try again.", field: "interest" });
    renderDiscovery();
    fireEvent.submit(screen.getByRole("button", { name: "Show Me What Could Be Automated" }).closest("form")!);

    const select = screen.getByLabelText(/Interested in/);
    await waitFor(() => expect(select).toHaveFocus());
    expect(select).toHaveAttribute("aria-invalid", "true");
  });
});
