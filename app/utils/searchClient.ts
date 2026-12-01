import { Client } from "../store/types";

export default function matchClient(client: Client, query: string) {
  const normalizePhone = (value: string) => value.trim().slice(1).replace(/[^\d+]/g, "");
  const normalizeText = (value: string) => value.toLowerCase().trim();

  // Здесь я делаю поиск по телефону

  const queryNumber = normalizePhone(query);
  if (queryNumber && /^\d+$/.test(queryNumber)) {
    const phone = normalizePhone(client.phone);
    return phone.includes(queryNumber);
  }

  // Здесь идет поиск по имени

  const queryName = normalizeText(query).split(/\s+/)
  const clientName = normalizeText(client.name).split(/\s+/)

  return queryName.every(queryWord => 
    clientName.some(clientWord => clientWord.includes(queryWord))
  )
}