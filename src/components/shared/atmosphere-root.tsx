"use client";

import { useEffect } from "react";

const SELECTOR = "[data-defer-atmosphere]";

export function AtmosphereRoot() {
  useEffect(() => {
    const observed = new WeakSet<Element>();

    const intersection = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }

          entry.target.setAttribute("data-atmosphere", "on");
          intersection.unobserve(entry.target);
        }
      },
      { rootMargin: "480px 0px" },
    );

    const observeNode = (node: Element) => {
      if (!(node instanceof HTMLElement) || observed.has(node)) {
        return;
      }
      if (!node.matches(SELECTOR) || node.dataset.atmosphere === "on") {
        return;
      }
      observed.add(node);
      intersection.observe(node);
    };

    const scan = (root: ParentNode) => {
      if (root instanceof Element) {
        observeNode(root);
      }
      root.querySelectorAll(SELECTOR).forEach(observeNode);
    };

    scan(document);

    const mutation = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof Element) {
            scan(node);
          }
        });
      }
    });

    mutation.observe(document.body, { childList: true, subtree: true });

    return () => {
      intersection.disconnect();
      mutation.disconnect();
    };
  }, []);

  return null;
}
