import { useState, useMemo } from "react";

const mockDeals = [
  { id: 1, name: "Deal Alpha", status: "in-progress", value: 5000, owner: "Vivek", stage: "Prospecting" },
  { id: 2, name: "Deal Beta", status: "won", value: 12000, owner: "Rohit", stage: "Negotiation" },
  { id: 3, name: "Deal Gamma", status: "lost", value: 3000, owner: "Ravi", stage: "Proposal" },
  { id: 4, name: "Deal Delta", status: "in-progress", value: 7000, owner: "Vivek", stage: "Negotiation" },
];

const useDealsState = () => {
  const [view, setView] = useState("pipeline");
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return mockDeals;
    return mockDeals.filter((d) => d.status === filter);
  }, [filter]);

  const grouped = useMemo(() => {
    const groups = {};
    filtered.forEach((deal) => {
      if (!groups[deal.stage]) groups[deal.stage] = [];
      groups[deal.stage].push(deal);
    });
    return groups;
  }, [filtered]);

  const totals = useMemo(() => ({
    count: filtered.length,
    revenue: filtered.reduce((sum, d) => sum + d.value, 0)
  }), [filtered]);

  return { view, setView, filter, setFilter, grouped, filtered, totals };
};

export default useDealsState;
