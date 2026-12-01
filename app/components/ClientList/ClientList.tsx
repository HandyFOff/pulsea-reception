"use client";

import useClients from "@/app/store/store";
import matchClient from "@/app/utils/searchClient";
import { useState } from "react";
import ClientCard from "../ClientCard/ClientCard";

export default function ClientList() {
  const {clients} = useClients((state) => state);
  const [value, setValue] = useState("");
  const [active, setActive] = useState<number | undefined>();

  return (
    <div>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        type="text"
        placeholder="Введите имя или номер телефона клиента"
      />
      {clients
        .filter((item) => matchClient(item, value))
        .map((item) => (
          <ClientCard
            key={item.id}
            {...item}
            active={active}
            setActive={setActive}
          />
        ))}
    </div>
  );
}
