// Lets any "Get Started" CTA on the page pre-select what the visitor was
// looking at in the discovery form, without routing state or query strings:
// the CTA fires this event, then its normal #discovery anchor jump happens.
export const INTEREST_EVENT = "negiflow:interest";

export function announceInterest(interest: string) {
  window.dispatchEvent(new CustomEvent<string>(INTEREST_EVENT, { detail: interest }));
}
