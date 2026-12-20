#!/usr/bin/env bash
# The Vercel Firewall rule that rate limits the lead forms. The in-app limiter
# (src/lib/rate-limit.ts) only counts per function instance; this rule counts
# at Vercel's edge, per client IP, before a function runs.
#
# Vercel can't declare rate-limit rules in vercel.json, so the rule lives here
# and is applied with the Vercel CLI. Run from the repo root after
# `vercel link`:
#
#   scripts/firewall-rate-limit.sh          # stage the rule in log mode
#   scripts/firewall-rate-limit.sh enforce  # stage it answering 429s
#
# Both only stage a draft. Review it with `vercel firewall diff`, then publish
# with `vercel firewall publish`. Start in log mode, check the Firewall
# traffic page for a few days, then run it again with `enforce`.
#
# If you change the numbers, change them in README.md ("Deploying") too.

set -euo pipefail

RULE_NAME="Lead form rate limit"
ACTION="log"
[[ "${1:-}" == "enforce" ]] && ACTION="rate_limit"

# 10 POSTs a minute per IP across both form endpoints: far above what a person
# filling in a form needs, low enough to stop a script.
CONDITIONS=(
  --condition '{"type":"method","op":"eq","value":"POST"}'
  --condition '{"type":"path","op":"pre","value":"/api/"}'
)

if vercel firewall rules inspect "$RULE_NAME" >/dev/null 2>&1; then
  vercel firewall rules update "$RULE_NAME" "${CONDITIONS[@]}" \
    --action rate_limit --rate-limit-window 60 --rate-limit-requests 10 \
    --rate-limit-keys ip --rate-limit-action "$ACTION" --yes
else
  vercel firewall rules add "$RULE_NAME" "${CONDITIONS[@]}" \
    --action rate_limit --rate-limit-window 60 --rate-limit-requests 10 \
    --rate-limit-keys ip --rate-limit-action "$ACTION" --yes
fi

vercel firewall diff
echo "Staged \"$RULE_NAME\" ($ACTION). Publish with: vercel firewall publish"
