import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Client } from "./types";
import { clients, plans } from "../mock";

interface ClientsStore {
  clients: Client[];
  checkVisit: (id: number) => void;
  sellMembership: (id: number, plan: string) => void;
}

const useClients = create<ClientsStore>()(persist((set) => ({
  clients,
  sellMembership: (id: number, plan: string) => set((state) => {
    const planId = Number(plan);
    const selectedPlan = plans.find((item) => item.id === planId);

    if (!selectedPlan) return state;

    return {clients: state.clients.map((client) => {
      if (client.id !== id) return client;
      return {
        ...client,
        membership: {
          endDate: new Date(Date.now() + selectedPlan.days * 24 * 60 * 60 * 1000).toLocaleDateString('en-CA'),
          planId,
          visitsLeft: selectedPlan.visits,
        },
      }
    })};
  }),
  checkVisit: (id: number) =>
    set((state) => {
      const client = state.clients.find((item) => item.id === id);
      const today = new Date().toLocaleDateString("en-CA");

      // наличие абонимента
      if (!client?.membership) return state;

      const visitsLeft = client.membership.visitsLeft;

      // посещал ли сегодня
      if (client?.visits.find((item) => item === today)) return state;

      // если пропуск безлимитный
      if (visitsLeft === null)
        return {
          clients: state.clients.map((client) => {
            if (client.id !== id) return client;

            return {
              ...client,
              visits: [...client.visits, String(today)],
            };
          }),
        };

      // если посещений не осталось
      if (visitsLeft <= 0) return state;

      return {
        clients: state.clients.map((client) => {
          if (client.id !== id) return client;

          return {
            ...client,
            membership: {
              ...client.membership!,
              visitsLeft: visitsLeft - 1,
            },
            visits: [...client.visits, String(today)],
          };
        }),
      };
    }),
}), { name: "clients-storage" }));

export default useClients;
